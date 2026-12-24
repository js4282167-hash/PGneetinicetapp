/* opening screen. The first open of a day shows the season, later opens show whatever was played last */
const played=(m='')=>{S.lp={t:S.topic,m}};
function bootTheme(){
  const L=live(),ev=E=>({c:E.e.c,g:E.e.g,n:`${E.e.n} ${E.y}`}),lp=S.lp,first=S.bd!==today();S.bd=today();save();
  if(lp&&!first||lp&&!L.length){
    if(lp.m==='red')return{c:['#16010a','#d3122f','#ffd0c8','#ff5a36'],g:'pulse',n:'Code Red'};
    if(lp.m==='duel')return{c:['#0a0d2e','#1c4fe0','#ffe08a','#d3122f'],g:'crown',n:'1v1 duel'};
    const k=[S.eq.card,S.eq.hit].find(i=>S.own.includes(i)&&IT.get(i)?.ev),E=k&&EB.get(IT.get(k).ev);if(E)return{...ev(E),n:IT.get(k).n};
    return{c:['#160c28','#e0427f','#ffd3e3','#8d5bff'],sc:artOf(lp.t,S.tot?.rounds||0),n:deckName(lp.t)};
  }
  return L.length?ev((L.find(x=>x.E.e.id!=='rush')||L[0]).E):{c:['#160c28','#e0427f','#ffd3e3','#8d5bff'],sc:artOf('All'),n:''};
}
/* A heartbeat runs across the screen, bends into the logo, and the real 3D medal lands on it. The same medal then flies to its place on the Play tab */
function boot(skip,then){
  const b=$('boot'),own3=()=>lib3.then(k=>k?mint($('gl3')):plain3()),bye=()=>{b?.remove();if(!M3)own3();then()};
  if(!b||skip){bye();return}
  let t;try{t=bootTheme()}catch(e){bye();return}
  b.style.setProperty('--ka',t.c[0]);b.style.setProperty('--kb',t.c[1]);b.style.setProperty('--kc',t.c[2]);
  $('bootA').style.backgroundImage=t.sc?`linear-gradient(${t.c[0]}cc,${t.c[0]}f2 62%),${pic(t.sc)}`:`linear-gradient(${t.c[0]},${t.c[0]})`;$('bootN').textContent=t.n;
  const plain=()=>{b.classList.add('still');$('bmd').innerHTML=LOGO;let d=0;const end=()=>{if(d)return;d=1;if(!still.matches&&b.animate)b.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=bye;else bye()};b.onclick=end;setTimeout(end,1200)};
  if(still.matches){plain();return}
  const late=new Promise(r=>setTimeout(r,2800)),gs=new Promise(r=>{const e=$('gsapS');if(window.gsap||!e)r();else{e.addEventListener('load',r);e.addEventListener('error',r)}});
  Promise.race([late,Promise.all([lib3,gs])]).then(()=>{if(window.gsap&&window.THREE&&mint($('bmd')))try{bootRun(b,t,then)}catch(e){console.warn(e);M3?.home();if(M3)M3.boot=null;bye()}else plain()});
}
function bootRun(b,t,then){
  const m=M3,g=window.gsap,cv=$('bootK'),x=cv.getContext('2d'),W=b.clientWidth,H=b.clientHeight,d=Math.min(2,devicePixelRatio),cx=W/2,cy=$('bmd').getBoundingClientRect().top,k=m.size()[1]/4.604/42*.95,T3=THREE,eu=new T3.Euler(0,0,0,'YXZ');cv.width=W*d;cv.height=H*d;
  const X=v=>cx+(v-60)*k,Y=v=>cy+(v-60)*k,base=Y(58),lead=X(24),amp=Math.min(H*.13,110),pts=[[-20,base]];
  const beat=(c,s)=>[[-.17,0],[-.13,-.12],[-.09,0],[-.05,0],[-.03,.16],[.005,-1],[.04,.55],[.065,0],[.12,0],[.17,-.2],[.22,0]].forEach(([a,h])=>pts.push([c+a*Math.max(170,lead*1.1)*s,base+h*amp*s]));
  if(lead>70)beat(lead*.46,Math.min(1,lead/110));
  const n0=pts.length;for(const p of[[24,58],[32,58],[44,88],[57,52],[70,88],[99,20]])pts.push([X(p[0]),Y(p[1])]);
  const L=[0];pts.forEach((p,i)=>{if(i)L.push(L[i-1]+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]))});const all=L[L.length-1],l0=L[n0];
  const st={a:0,b:0,ring:0,o:1},ro={x:.9,y:-10.5,z:.5},R=v=>v*Math.PI/180;
  const line=(a,z)=>{x.beginPath();let on=0;for(let i=1;i<pts.length;i++){const s=L[i-1],e=L[i];if(e<=a||s>=z)continue;const q=v=>{const u=(v-s)/(e-s||1);return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u]};if(!on){x.moveTo(...q(Math.max(a,s)));on=1}x.lineTo(...q(Math.min(z,e)))}x.stroke()};
  const paint=()=>{x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);if(st.o<=0)return;x.globalAlpha=st.o;x.lineJoin=x.lineCap='round';x.globalCompositeOperation='lighter';const head=st.b,mix=Math.min(1,Math.max(0,(head-l0)/(all-l0||1)));
    if(st.ring>0)for(const[c,q]of[['#ffc84a38',2.4],['#ffc84a',1]]){x.strokeStyle=c;x.lineWidth=9*k*q;x.beginPath();x.arc(X(56),Y(66),44*k,-63.7*Math.PI/180,-63.7*Math.PI/180-R(316)*st.ring,true);x.stroke()}
    for(const[c,q]of[['#ff5c9826',5],['#ff5c9859',2.4],['#fff',1]]){x.strokeStyle=c;x.lineWidth=3.5*q;line(st.a,Math.min(head,l0));if(head>l0){x.lineWidth=(3.5+Math.min(1,mix*3)*(9*k-3.5))*(q>1?1+(q-1)*.4:1);line(Math.max(l0,st.a),head)}}
    if(head>0&&head<all){let i=L.findIndex(v=>v>=head);const s=L[i-1],u=(head-s)/(L[i]-s||1),px=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,py=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u,r=38,q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'#fff');q.addColorStop(.2,'#ff9ec4');q.addColorStop(1,'#ff5c9800');x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,7);x.fill()}};
  m.pp=0;m.boot=()=>{m.o.vz=m.o.vx=m.o.vy=0;m.M.quaternion.setFromEuler(eu.set(ro.x,ro.y,ro.z))};m.o.z=2.3;g.set(m.cv,{opacity:0});
  const lt=b.querySelectorAll('.bootT i'),HIT=1.42;g.set(b.querySelector('.bootC'),{visibility:'visible',perspective:700});
  const hit=()=>{burst('boot',cx,cy,1,1);KIND.boot.t=t;if(NAT){buzz('slam');sound('slam')}};
  let done=0;const tl=g.timeline({onUpdate:paint,onComplete:()=>exit()});
  tl.to('.bidle',{opacity:0,duration:.25},0)
    .to(st,{b:all,duration:1.05,ease:'power1.inOut'},0).to(st,{a:l0,duration:.55,ease:'power2.in'},.45).to(st,{ring:1,duration:.5,ease:'power2.inOut'},.72)
    .to(m.cv,{opacity:1,duration:.14,ease:'none'},HIT-.3).to(m.o,{z:1,duration:.34,ease:'power4.in'},HIT-.34).to(ro,{y:-.32,x:.12,z:0,duration:1.75,ease:'expo.out'},HIT-.34)
    .call(hit,null,HIT).to(st,{o:0,duration:.12},HIT-.04)
    .to('#bootA',{opacity:1,duration:.5},HIT).to('#boot .b0',{opacity:1,duration:.4},HIT).fromTo('.bray',{opacity:0,scale:.5,rotation:-30},{opacity:1,scale:1,rotation:18,duration:2.4,ease:'expo.out'},HIT)
    .fromTo('.bshk',{y:14},{y:0,duration:.7,ease:'elastic.out(1.4,.22)'},HIT).fromTo('.bwav',{scale:.45,opacity:.95},{scale:3.1,opacity:0,duration:1.1,stagger:.13,ease:'expo.out',immediateRender:false},HIT)
    .to(m,{pp:1,duration:.95,ease:'back.out(1.9)'},HIT+.02)
    .fromTo(lt,{opacity:0,yPercent:90,rotationX:-95,scale:.6,transformOrigin:'50% 100%'},{opacity:1,yPercent:0,rotationX:0,scale:1,duration:.75,stagger:.04,ease:'back.out(2)'},HIT+.1)
    .to(lt,{keyframes:[{color:'#ffc84a',y:-7,duration:.16,ease:'power2.out'},{color:'#fff',y:0,duration:.34,ease:'power2.inOut'}],stagger:.035},HIT+.95)
    .fromTo('#bootN,#boot>small',{opacity:0,filter:'blur(8px)',y:10},{opacity:1,filter:'blur(0px)',y:0,duration:.5,stagger:.08},HIT+.6)
    .to({},{duration:.1},HIT+1.75);
  const exit=()=>{if(done)return;done=1;b.style.pointerEvents='none';const gl=$('gl3'),r=!$('play').hidden&&!$('ses').offsetParent&&gl.getBoundingClientRect(),e=g.timeline({onComplete(){m.home();b.remove();then()}});paint();
    const v=$(['play','cards','news','store','me','setup'].find(i=>!$(i).hidden)||'play');[...(v.querySelector('.col')?.children||[])].filter(q=>q.id!=='hero'&&q.getBoundingClientRect().top<innerHeight).forEach((q,i)=>q.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:640,delay:180+i*45,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
    $('hero').querySelector('.glass').animate([{opacity:0,transform:'translateY(44px) scale(.96)'},{opacity:1,transform:'none'}],{duration:700,delay:200,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});if(!$('tabs').hidden)$('tabs').animate([{opacity:0,transform:'translateY(90px)'},{opacity:1,transform:'none'}],{duration:760,delay:260,easing:'cubic-bezier(.2,1.25,.35,1)',fill:'backwards'});
    e.to(lt,{opacity:0,y:-26,duration:.26,stagger:.012,ease:'power2.in'},0).to('#bootN,#boot>small',{opacity:0,duration:.2},0).to('.bray',{opacity:0,scale:1.5,duration:.5},0).to('#bootA,#boot .b0,.bbk,#bootK',{opacity:0,duration:.5,ease:'power1.inOut'},.08).call(()=>{m.boot=null;m.o.wy=.05},null,.1);
    if(r&&r.height)e.to(m.cv,{x:r.left+r.width/2-cx,y:r.top+r.height/2-cy,duration:.72,ease:'power3.inOut'},0);else e.to(m.cv,{opacity:0,scale:1.4,duration:.4},0).set(m.cv,{opacity:1,scale:1})};
  b.addEventListener('click',()=>{if(done)return;tl.kill();tl.progress(1,true);st.o=0;exit()});
}
