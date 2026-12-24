/* Effects shared by every screen. No library except Three.js for the medal, which loads after the page and is optional ---- */
const LOGO='<svg viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" aria-hidden="true"><path stroke="#ffc84a" d="M75.500 26.500A44 44 0 1 0 97.500 51"/><path stroke="#fff" d="M24 58h8l12 30 13-36 13 36L99 20"/></svg>',SPR='cubic-bezier(.2,1.5,.4,1)',moves=()=>!still.matches&&!!document.body.animate;
const beam=e=>{if(e&&!e.querySelector('.bm'))e.insertAdjacentHTML('beforeend','<span class="bm" aria-hidden="true"><i></i></span>')};
/* numbers that count up */
const countUp=e=>{const n=[...(e?.childNodes||[])].find(x=>x.nodeType===3&&/\d/.test(x.data));if(!n||!moves())return;const full=n.data,m=full.match(/\d[\d,]*/),v=+m[0].replace(/,/g,''),t0=performance.now();if(v<2)return;
  const f=t=>{const u=Math.min(1,Math.max(0,t-t0)/900);if(!n.isConnected)return;n.data=u<1?full.replace(m[0],nf(Math.round(v*(1-(1-u)**4)))):full;if(u<1)requestAnimationFrame(f)};f(t0)};
/* a card thrown off the table */
const fxPlain=h=>{const d=new DOMParser().parseFromString(h.replace(/<br\s*\/?>|<\/(div|p|li)>/g,' '),'text/html'),t=(d.body.textContent||'').replace(/\s+/g,' ').trim()||'Picture card';return t.length>44?t.slice(0,44).replace(/\s\S*$/,'')+'…':t};
const rate0=rate;rate=function(g){
  const c=$('fc'),can=G&&at()[0]==='c'&&at()[1]&&G.shown&&c&&moves();
  if(can){const tr=c.style.transform||'none',r=(c.style.transform='',c.getBoundingClientRect()),k=c.cloneNode(true),s=g<2?-1:1;k.removeAttribute('id');k.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
    k.style.cssText=`position:fixed;z-index:6;margin:0;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;max-height:none;pointer-events:none`;document.body.append(k);k.animate([{transform:tr},{transform:`translate(${s*innerWidth*1.15}px,-30px) rotate(${s*26}deg)`}],{duration:340,easing:'cubic-bezier(.4,.1,.8,.7)',fill:'forwards'});setTimeout(()=>k.remove(),350)}
  rate0(g);if(can&&$('fc'))$('fc').animate([{transform:'translateY(16px) scale(.93)'},{transform:'none'}],{duration:420,easing:SPR})};
const springBack=(e,d)=>{e.style.transform='';if(moves()&&Math.abs(d)>8)e.animate([1,-.24,.09,-.03,0].map(k=>({transform:`translateX(${d*k}px) rotate(${d*k/22}deg)`,easing:'ease-in-out'})),{duration:560})};
/* five cards dealt when a round starts */
const dealIn=()=>{if(!moves())return;const e=document.createElement('div');e.id='deal';e.innerHTML=('<i>'+LOGO+'</i>').repeat(Math.min(5,G.steps.filter(s=>s[0]==='c').length));$('ses').append(e);const w=Math.min(74,innerWidth/6.2);
  [...e.children].forEach((c,i)=>{const x=i-(e.children.length-1)/2,a=`translate(${x*w}px,${Math.abs(x)*12}px) rotate(${x*8}deg)`;c.animate([{transform:`translate(0,90vh) rotate(${x*30}deg)`,easing:'cubic-bezier(.2,1.25,.4,1)'},{transform:a,offset:.4},{transform:a,offset:.68,easing:'cubic-bezier(.5,0,.3,1)'},{transform:'translate(0,0) scale(1.15)'}],{duration:1150,delay:i*65,fill:'both'})});
  const end=()=>{if(e.isConnected)e.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).onfinish=()=>e.remove()};e.onclick=x=>{x.stopPropagation();end()};setTimeout(end,1400)};
const play0=play;play=function(m){play0(m);if(m==='mix'&&G?.mode==='mix'&&at()[0]==='c')dealIn()};
/* heart monitor you can tap */
const monitor=el=>{el.outerHTML='<div class="mon" id="mon"><canvas></canvas><b aria-hidden="true"><span>96</span> <small>bpm</small></b></div>';
  const b=$('mon'),c=b.firstChild,x=c.getContext('2d'),W=b.clientWidth,H=b.clientHeight,Y=H*.65,A=H/150,q=Math.min(2,devicePixelRatio);c.width=W*q;c.height=H*q;x.scale(q,q);let rate=96,ph=0,px=0,ys=[],sp=[],l=performance.now(),acc=0,n=0;
  const g=(t,m,w,a)=>a*Math.exp(-(((t-m)/w)**2)),put=()=>{const t=ph;ys[px]=Y+A*(-g(t,.2,.03,7)+g(t,.33,.012,9)-g(t,.37,.015,68)+g(t,.41,.014,20)-g(t,.6,.05,13));px=(px+1)%W};
  const paint=()=>{x.clearRect(0,0,W,H);x.strokeStyle='rgba(255,90,100,.13)';x.lineWidth=1;x.beginPath();for(let i=0;i<W;i+=22){x.moveTo(i,0);x.lineTo(i,H)}for(let i=0;i<H;i+=22){x.moveTo(0,i);x.lineTo(W,i)}x.stroke();
    x.strokeStyle='#ff5f69';x.lineWidth=3;x.lineJoin='round';x.beginPath();let up=1;for(let i=0;i<W;i++){if(ys[i]===undefined||(!still.matches&&(i-px+W)%W<20)){up=1;continue}up?x.moveTo(i,ys[i]):x.lineTo(i,ys[i]);up=0}x.stroke();
    if(!still.matches){x.fillStyle='#fff';x.beginPath();x.arc((px-1+W)%W,ys[(px-1+W)%W]||Y,4,0,7);x.fill()}for(const s of sp){x.fillStyle=`rgba(255,170,120,${s.a})`;x.beginPath();x.arc(s.x,s.y,3,0,7);x.fill()}};
  if(still.matches){for(let i=0;i<W;i++){ph=(ph+1/130)%1;put()}paint();return}
  const f=t=>{if(!b.isConnected)return;const dt=Math.min(.05,(t-l)/1e3);l=t;rate+=(96-rate)*dt*.4;acc+=dt*W*.42;while(acc>1){acc--;ph=(ph+rate/60/(W*.42))%1;put()}sp=sp.filter(s=>(s.a-=dt*2)>0);for(const s of sp){s.x+=s.vx*dt;s.y+=s.vy*dt}paint();if(++n%8===0)b.querySelector('span').textContent=Math.round(rate);requestAnimationFrame(f)};requestAnimationFrame(f);
  b.onpointerdown=e=>{rate=Math.min(190,rate+24);buzz('beat');const r=b.getBoundingClientRect();for(let i=0;i<16;i++)sp.push({x:e.clientX-r.left,y:e.clientY-r.top,vx:(Math.random()-.5)*380,vy:(Math.random()-.5)*380,a:1})}};
/* what each screen adds */
let seenStep='';const draw0=draw;draw=function(){draw0();if(!G)return;const el=$('ses'),[k,id]=at(),key=G.i+k+(id||''),isNew=key!==seenStep;seenStep=key;
  const dts=el.querySelector('.hud .dots');if(dts&&dts.children.length>24){const n=dts.children.length,d=[...dts.children].filter(x=>/\b(ok|no)\b/.test(x.className)).length;dts.outerHTML=`<div class="trk" style="flex:1"><u style="width:${d/n*100}%"></u></div><b class="cntr">${d}/${n}</b>`}
  if(G.mode==='cards'&&G.cap&&id){const m=el.querySelector('.hud .mut');if(m)m.textContent=`${Math.min((G.cnt||0)+1,G.cap)} of ${G.cap}`}
  if(k==='r'){const s=el.querySelector('.ecg');if(s)monitor(s)}
  if(k==='b'){const ids=[...new Set(G.steps.filter(s=>s[0]==='c').map(s=>s[1]))].filter(i=>CM.has(i)),show5=ids.slice(0,innerWidth>759?8:6);el.querySelector('.end h2')?.insertAdjacentHTML('beforebegin',`<div class="fan" aria-hidden="true">${show5.map(i=>`<span><b>${escT(fxPlain(CM.get(i).f))}</b><em>?</em></span>`).join('')}</div>`);
    el.querySelectorAll('.fan span').forEach((s,i)=>{if(!moves()){s.style.transform='rotateY(180deg)';return}s.animate([{transform:'translateY(60px) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:i*70,easing:SPR,fill:'backwards'}).onfinish=()=>s.animate([{transform:'none'},{transform:'rotateY(180deg)'}],{duration:480,delay:900,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'})})}
  if(k==='q'&&G.pick===null&&isNew&&moves())el.querySelectorAll('.opt').forEach((o,i)=>o.animate([{transform:'translateX(44px)',opacity:0},{transform:'none',opacity:1}],{duration:380,delay:60+i*55,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'backwards'}));
  if(k==='e'&&G.mode!=='super'){const L=el.querySelector('.end>.line'),[ok,n]=tally(false),[hk,hn]=tally(true);if(!L)return;const w=[];if(n&&ok===n)w.push(['#7fe0ae','Round cleared','Every question right']);w.push(['#ffc84a',`+${G.xp} XP`,'Earned this round']);if(G.bon)w.push(['#c9a2ff',`+${G.bon} XP bonus`,ok===n?'Full marks'+(n>=10?' in a long round':''):'For a long round']);if(G.top>1)w.push(['#ff5c98',`${G.top}x combo`,'Your best run of right answers']);if(hn)w.push(['#ff7d82',`Code Red ${hk}/${hn}`,'Right answers counted double']);if(streak())w.push(['#7db4ff',`${streak()}-day streak`,'Safe for today']);
    L.outerHTML=`<div class="feed">${w.map(a=>`<div class="win"><i style="background:${a[0]}"></i><span><b>${a[1]}</b>${a[2]}</span></div>`).join('')}</div>`;const f=el.querySelector('.feed');if(isNew&&moves())f.querySelectorAll('.win').forEach((e,i)=>e.animate([{transform:'scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:460,delay:350+i*260,easing:SPR,fill:'backwards'}));beam(f);if(isNew){countUp(el.querySelector('.end .big'));f.querySelectorAll('b').forEach(countUp)}}
  if(k==='x'&&isNew)countUp(el.querySelector('.end .big'))};
/* subject strip, beams and counters on the tabs */
let stripK='';const strip=()=>{const k=topics.join('|');if(k===stripK)return;stripK=k;$('mq').innerHTML='<div>'+[...topics,...topics].map((s,i)=>`<button data-t="${s}" ${i<topics.length?'':'aria-hidden="true" tabindex="-1"'}>${deckName(s)}</button>`).join('')+'</div>'};
$('mq').addEventListener('pointerdown',()=>{$('mq').classList.add('hold');setTimeout(()=>$('mq').classList.remove('hold'),2500)});
const home0=home;home=function(){home0();strip();$('mq').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.topic));homeBits();beam($('next'));beam($('today'))};
const show0=show;show=function(){const v=view,h=$(v).hidden;show0();if(!G&&!D&&(view!==v||h)){if(view==='me')$('figs').querySelectorAll('b').forEach(countUp);if(view==='store')countUp($('bal'))}};
/* the 3D medal. Drag it any way you like, throw it, tap it to flip it, or pinch it with two fingers */
let M3=null;const GP=90,lib3=new Promise(r=>{if(window.THREE)return r(1);let s=$('threeS');if(!s){s=document.createElement('script');s.src=OWN?'three.min.js':'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';document.head.append(s)}s.addEventListener('load',()=>r(1));s.addEventListener('error',()=>r(0))});
const plain3=()=>{if(!$('gl3').querySelector('canvas'))$('gl3').innerHTML=LOGO};
/* host is the opening screen or the Play tab. The canvas is taller than its place so the medal can be pulled over the edges */
function mint(host){try{
  const T=THREE,box=$('gl3'),r=new T.WebGLRenderer({antialias:true,alpha:true}),cv=r.domElement;r.setPixelRatio(Math.min(2,devicePixelRatio));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.LinearToneMapping;
  const s=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50);cam.position.z=7.3;const env=new T.Scene();env.add(new T.Mesh(new T.SphereGeometry(10,48,32),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;${G_STUDIO}void main(){vec3 c=st(normalize(v));gl_FragColor=vec4(pow(c,vec3(2.5))*1.25,1.);\n#include <encodings_fragment>\n}`})));
  s.environment=new T.PMREMGenerator(r).fromScene(env,.012).texture;const mat=(c,m,ro)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:ro}),gold=mat(0xffc258,1,.17),face=mat(0xd0144f,.12,.46),wh=mat(0xf6f7fb,.94,.2),M=new T.Group();s.add(M);
  const d=new T.Mesh(new T.CylinderGeometry(1.85,1.85,.24,72),[gold,face,face]);{const g=d.geometry,a=g.attributes.normal,p=g.attributes.position;for(let i=0;i<a.count;i++)if(Math.abs(a.getY(i))>.9){const v=new T.Vector3(p.getX(i)*.2,a.getY(i),p.getZ(i)*.2).normalize();a.setXYZ(i,v.x,v.y,v.z)}}d.rotation.x=Math.PI/2;M.add(d);[1.86,1.66].forEach((q,i)=>[-1,1].forEach(z=>{const t=new T.Mesh(new T.TorusGeometry(q,i?.03:.1,12,90),gold);t.position.z=z*.12;M.add(t)}));
  const P=(x,y)=>new T.Vector3((x-60)/42,(60-y)/42,0),em=()=>{const g=new T.Group(),a=Math.atan2(39.5,19.5),b=Math.atan2(15,41.5)+Math.PI*2,ring=new T.Mesh(new T.TorusGeometry(44/42,.1,12,70,b-a),gold);ring.rotation.z=a;ring.position.copy(P(56,66));g.add(ring);
    const p=[[24,58],[32,58],[44,88],[57,52],[70,88],[99,20]].map(v=>P(...v));p.forEach((v,i)=>{const o=new T.Mesh(new T.SphereGeometry(.105,14,10),wh);o.position.copy(v);g.add(o);if(i){const w=v.clone().sub(p[i-1]),c=new T.Mesh(new T.CylinderGeometry(.105,.105,w.length(),14),wh);c.position.copy(p[i-1]).addScaledVector(w,.5);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.normalize());g.add(c)}});g.scale.setScalar(.95);return g};
  const f=em(),k=em();f.position.z=.17;k.position.z=-.17;k.rotation.y=Math.PI;M.add(f,k);
  const at3=[[-3,1.1,-1],[3.1,1.2,-1.5],[-2.6,-1.3,.3],[2.7,-1.1,.2]],pills=at3.map((v,i)=>{const g=new T.Group();[[0xff5c98,1],[0xfff4f8,-1]].forEach(([c,j])=>{const m=mat(c,.05,.22),_=m.envMapIntensity=1.7,y=new T.Mesh(new T.CylinderGeometry(.2,.2,.36,20),m),e=new T.Mesh(new T.SphereGeometry(.2,20,14),m);y.position.y=j*.18;e.position.y=j*.36;g.add(y,e)});g.position.set(...v);g.rotation.set(i,i*2,i*1.3);s.add(g);return g});
  /* o: where the medal is, how fast it moves and turns, and how big it is */
  const o={x:0,y:0,vx:0,vy:0,wx:0,wy:.012,wz:0,z:1,vz:0,tx:0,ty:0,tz:1},pv=pills.map(()=>({x:0,y:0,vx:0,vy:0})),q=new T.Quaternion(),ax=new T.Vector3(),n=new T.Vector3(),eu=new T.Euler(0,0,0,'YXZ'),fp=new Map();
  let u=.0184,lx=2.2,lt3=0,held=0,turned=0;
  const ren=()=>r.render(s,cam),size=()=>{const g=box.clientWidth&&box.clientHeight?box:null,w=g?g.clientWidth:Math.min(innerWidth,640),h=g?g.clientHeight:Math.min(innerHeight*.31,250);return[w,h]};
  const fit=()=>{const[w,h]=size(),H=h+GP*2;r.setSize(w,H);cv.style.margin=`${-H/2}px 0 0 ${-w/2}px`;cam.fov=2*Math.atan(2.302*H/h/7.3)*180/Math.PI;cam.aspect=w/H;u=4.604/h;lx=Math.max(1.2,w*u/2-1);cam.updateProjectionMatrix();ren()};
  const turn=(x,y,z)=>{const a=Math.hypot(x,y,z);if(a<1e-5)return;M.quaternion.premultiply(q.setFromAxisAngle(ax.set(x/a,y/a,z/a),a)).normalize();turned+=a;if(held&&turned>1.05){turned=0;buzz('detent')}};
  const rub=(v,l)=>v/(1+Math.abs(v)/l),busy=()=>held||Math.abs(o.x)+Math.abs(o.y)+Math.abs(o.vx)+Math.abs(o.vy)>.004||Math.hypot(o.wx,o.wy,o.wz)>.02||Math.abs(o.z-1)+Math.abs(o.vz)>.004;
  M.quaternion.setFromEuler(eu.set(.12,-.45,0));
  const step3=(dt,t)=>{const c=still.matches;
    if(held){const e=1-.55**dt,px=o.x,py=o.y;o.x+=(rub(o.tx,lx*1.6)-o.x)*e;o.y+=(rub(o.ty,2.3)-o.y)*e;o.z+=(o.tz-o.z)*e;o.vx=(o.x-px)/dt;o.vy=(o.y-py)/dt;o.wx*=.8**dt;o.wy*=.8**dt;o.wz*=.8**dt}
    else{o.vx+=-o.x*.016*dt;o.vy+=-o.y*.016*dt;o.vx*=.93**dt;o.vy*=.93**dt;o.vz=(o.vz+(1-o.z)*.05*dt)*.84**dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;
      for(const[p,v,l]of[['x','vx',lx],['y','vy',1.75]])if(Math.abs(o[p])>l&&o[p]*o[v]>0){if(Math.abs(o[v])>.05){buzz('tap');o.wz+=o[v]*.3}o[v]*=-.55;o[p]=Math.sign(o[p])*l}
      turn(o.wx*dt,o.wy*dt,o.wz*dt);const k=.978**dt;o.wx*=k;o.wy*=k;o.wz*=k;const w=Math.hypot(o.wx,o.wy,o.wz);
      if(!M3?.boot){n.set(0,0,1).applyQuaternion(M.quaternion);const a=Math.atan2(n.x,n.z)+(c?0:.009*dt*Math.max(0,1-w/.05));M.quaternion.slerp(q.setFromEuler(eu.set(.12,a,0)),Math.min(1,.07*dt*Math.max(0,1-w/.09)))}}
    M.position.set(o.x,o.y+(c?0:Math.sin(t/900)*.06),0);M.scale.setScalar(Math.max(.01,o.z));
    pills.forEach((g,i)=>{const v=pv[i],gx=at3[i][0]+v.x,gy=at3[i][1]+v.y,dx=gx-o.x,dy=gy-o.y,D=Math.hypot(dx,dy)||1,R=2.25*o.z;if(!M3?.boot&&D<R){v.vx+=dx/D*(R-D)*.09*dt;v.vy+=dy/D*(R-D)*.09*dt;g.rotation.z+=.05*dt}v.vx=(v.vx-v.x*.02*dt)*.93**dt;v.vy=(v.vy-v.y*.02*dt)*.93**dt;v.x+=v.vx*dt;v.y+=v.vy*dt;if(!c){g.rotation.x+=(.004+Math.abs(v.vx)*.3)*dt;g.rotation.z+=.003*dt}g.position.x=gx*(M3?.pp??1);g.position.y=(gy+(c?0:Math.sin(t/1000+i)*.1))*(M3?.pp??1);g.scale.setScalar(Math.max(.01,M3?.pp??1))})};
  const spark=(x,y,m)=>burst('medal',x,y,0,m);
  box.innerHTML='<div id="gl3h"></div>';host.append(cv);const hd=$('gl3h');cv.animate?.([{opacity:0},{opacity:1}],{duration:300});fit();const ro3=new ResizeObserver(fit);ro3.observe(box);
  let t0=0,mv=0,base=null;const ctr=()=>{const a=[...fp.values()];return[a.reduce((s,p)=>s+p.x,0)/a.length,a.reduce((s,p)=>s+p.y,0)/a.length,a[1]?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0,a[1]?Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x):0]},grab3=()=>{const[x,y,l,g]=ctr();base={x,y,l,g,ox:o.tx,oy:o.ty,oz:o.tz}};
  hd.onpointerdown=e=>{hd.setPointerCapture(e.pointerId);if(!fp.size){t0=performance.now();mv=0;o.tx=o.x;o.ty=o.y;o.tz=1.07;turned=0}fp.set(e.pointerId,{x:e.clientX,y:e.clientY});held=fp.size;grab3();hd.classList.add('on');buzz('tap')};
  hd.onpointermove=e=>{const p=fp.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);const[x,y,l,g]=ctr();o.tx=base.ox+(x-base.x)*u;o.ty=base.oy-(y-base.y)*u;
    if(base.l){o.tz=Math.max(.6,Math.min(1.7,base.oz*l/base.l));let a=g-base.g;a=Math.atan2(Math.sin(a),Math.cos(a));base.g=g;turn(0,0,-a)}
    else{o.wx=o.wx*.4+dy*.0066;o.wy=o.wy*.4+dx*.0066;turn(dy*.011,dx*.011,0)}};
  hd.onpointerup=hd.onpointercancel=e=>{if(!fp.delete(e.pointerId))return;held=fp.size;if(held){grab3();return}hd.classList.remove('on');
    if(e.type==='pointerup'&&mv<8&&performance.now()-t0<300){const b=hd.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5;o.wy=(x<0?-1:1)*.3;o.wx=.1;o.vy=.13;o.vz=.05;buzz('beat');sound('flip');spark(e.clientX,e.clientY,16);return}
    const v=Math.hypot(o.wx,o.wy);if(v>.34){o.wx*=.34/v;o.wy*=.34/v}if(v>.13){spark(e.clientX,e.clientY,10);buzz('lock')}};
  r.setAnimationLoop(t=>{const dt3=Math.min(3,(t-(lt3||t))/16.7)||1;lt3=t;if(!M3)return;if(!M3.boot&&(!busy()&&(still.matches||!bgm)||$('play').hidden||document.querySelector('dialog[open]')||$('play').scrollTop>420))return;if(M3.boot)M3.boot(dt3);step3(dt3,t);ren()});
  const me={o,M,cv,turn,size,boot:null,pp:1,home(){box.append(cv);cv.style.transform='';fit()}};M3=me;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();r.setAnimationLoop(null);ro3.disconnect();M3=null;cv.remove();box.innerHTML=LOGO;const again=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',again);clearTimeout(tm);mint(box)}},tm=setTimeout(again,1500);document.addEventListener('visibilitychange',again)}); // phones drop 3D in the background, so make it again
  return me}catch(e){console.warn(e);M3=null;plain3()}}
KIND.medal=(x,y,m)=>{fan(m,x,y,90,380,i=>({t:i%3?'glow':'spark',s:i%3?R_(3,9):2.5,c:['#ffe9a3','#ffc84a','#ff5c98'][i%3],life:R_(.35,.8),k:.05}));emit({t:'ring',x,y,s:20,e:120,w:4,c:'#ffc84a',life:.5})};
KIND.boot=(x,y)=>{const c=['#ffe9a3','#ffc84a','#ff5c98','#fff'];emit({t:'glow',x,y,s:300,c:'#ffd9e6',life:.45});fan(46,x,y,220,1150,i=>i%3?{t:'glow',s:R_(4,12),c:c[i%4],life:R_(.7,1.5),k:.05,g:160}:{t:'spark',s:3,c:c[i%4],life:R_(.4,.9),k:.08})};
