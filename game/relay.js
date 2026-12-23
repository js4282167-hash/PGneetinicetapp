/* Live 1v1 for the phone apps. The Claude link has its own room; the apps meet on public MQTT relays instead, through the same small
   interface: peers(), presence(), onPeers(), onConnection(). Every player repeats their whole state, so a lost message heals itself,
   and everything goes through all relays, so one being down does not matter. Relays are public: send nothing private. */
const RELAYS=window.WR_RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],RT='wardrush/7c41e0b2/v1/',BEAT=1500,GONE=8000;
function relay(){
  const id=[...crypto.getRandomValues(new Uint8Array(9))].map(b=>b.toString(16).padStart(2,'0')).join(''),P=new Map(),socks=RELAYS.map(u=>({u,ws:null,up:false,wait:1000,t:0})),pf=[],cf=[];
  let mine={},n=Date.now(),open=false,hb=0,was=null,soon=0;
  const te=new TextEncoder(),td=new TextDecoder(),str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
  const pack=(type,body)=>{const l=[];let x=body.length;do{let d=x%128;x=x>>7;l.push(x?d|128:d)}while(x);return new Uint8Array([type,...l,...body])};
  const fire=()=>pf.forEach(f=>f()),stat=()=>{const u=open&&socks.some(s=>s.up);if(u!==was){was=u;cf.forEach(f=>f(u));fire()}};
  const send=(bye,only)=>{const m=pack(0x30,[...str(RT+id),...te.encode(JSON.stringify(bye?{n:++n,bye:1}:{n:++n,p:mine}))]);for(const s of only?[only]:socks)if(s.up)try{s.ws.send(m)}catch(e){}};
  function got(topic,body){
    const peer=topic.slice(RT.length);if(!topic.startsWith(RT)||peer===id||!/^[0-9a-f]{18}$/.test(peer)||body.length>4096)return;
    let m;try{m=JSON.parse(td.decode(body))}catch(e){return}
    const o=P.get(peer);if(!m||!Number.isFinite(m.n)||o&&m.n<=o.n)return; // the same message arrives once from each relay
    if(m.bye){if(o){o.n=m.n;o.at=0}fire();return}
    if(!m.p||typeof m.p!=='object'||Array.isArray(m.p)||!o&&P.size>300)return;
    const j=JSON.stringify(m.p),same=o&&o.at&&o.j===j;P.set(peer,{n:m.n,j,p:m.p,at:Date.now()});if(!same)fire();
  }
  function dial(s){
    if(!open||s.ws)return;let ws;try{ws=new WebSocket(s.u,'mqtt')}catch(e){return}
    s.ws=ws;ws.binaryType='arraybuffer';let buf=new Uint8Array(0);const slow=setTimeout(()=>{if(!s.up)ws.close()},9000);s.seen=Date.now();
    ws.onopen=()=>ws.send(pack(0x10,[...str('MQTT'),4,2,0,30,...str('wr'+id)]));
    ws.onmessage=e=>{
      if(s.ws!==ws)return;s.seen=Date.now();const a=new Uint8Array(e.data),b=new Uint8Array(buf.length+a.length);b.set(buf);b.set(a,buf.length);buf=b;
      for(;;){let len=0,k=1,sh=0,d;do{if(k>=buf.length)return;d=buf[k++];len|=(d&127)<<sh;sh+=7}while(d&128&&sh<28);if(buf.length<k+len)return;
        const h=buf[0],x=buf.slice(k,k+len);buf=buf.slice(k+len);
        if(h>>4===2){if(x[1]){ws.close();return}ws.send(pack(0x82,[0,1,...str(RT+'+'),0]))}
        else if(h>>4===9){if(x[2]===128){ws.close();return}s.up=true;s.wait=1000;clearTimeout(slow);send(0,s);stat()}
        else if(h>>4===3){const tl=x[0]<<8|x[1],q=h>>1&3;got(td.decode(x.slice(2,2+tl)),x.slice(2+tl+(q?2:0)))}}
    };
    ws.onclose=()=>{clearTimeout(slow);if(s.ws!==ws)return;s.ws=null;s.up=false;stat();if(open){clearTimeout(s.t);s.t=setTimeout(()=>dial(s),s.wait);s.wait=Math.min(15e3,s.wait*2)}};
  }
  const tick=()=>{send();const t=Date.now();let c=0;for(const[k,o]of P){if(o.at&&t-o.at>GONE){o.at=0;c=1}if(t-o.at>6e4&&!o.at&&t-o.n>36e5)P.delete(k)}if(c)fire();
    for(const s of socks)if(s.up){if(t-s.seen>45e3)s.ws.close();else if(!s.pt||t-s.pt>15e3){s.pt=t;s.ws.send(pack(0xC0,[]))}}};
  return{
    peers:()=>[...(was?[{peer:id,sameTab:true,kind:'viewer',presence:mine}]:[]),...[...P].filter(([,o])=>o.at).map(([peer,o])=>({peer,sameTab:false,kind:'viewer',presence:o.p}))],
    presence:async o=>{mine={...mine,...o};for(const k in mine)if(mine[k]===null)delete mine[k];clearTimeout(soon);soon=setTimeout(()=>open&&send(),30);fire()},
    onPeers:f=>pf.push(f),onConnection:f=>cf.push(f),
    start(){if(open)return;open=true;was=null;stat();clearInterval(hb);hb=setInterval(tick,BEAT);for(const s of socks){s.wait=1000;dial(s)}},
    stop(){if(!open)return;clearTimeout(soon);send(1);open=false;clearInterval(hb);for(const s of socks){clearTimeout(s.t);const w=s.ws;s.ws=null;s.up=false;setTimeout(()=>w?.close(),150)}P.clear();stat()},
    wake(){for(const s of socks)if(open&&!s.ws){clearTimeout(s.t);s.wait=1000;dial(s)}}
  };
}
