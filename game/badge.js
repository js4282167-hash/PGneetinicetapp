/* badges: real 3D medals, ray-marched in WebGL. MEDAL is earned with XP, BADGE with feats */
const P={moon:'M15.500 2.500A9.800 9.800 0 1 0 21.500 15 8 8 0 0 1 15.500 2.500zM17.500 5l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z',skull:'M12 1.500c-5.500 0-9 3.700-9 8.600 0 3 1.300 5 3.200 6.300V20h2.600v2.500h2V20h2.400v2.500h2V20h2.600v-3.600c1.900-1.300 3.200-3.300 3.200-6.300 0-4.900-3.500-8.600-9-8.600zM8.300 8.200a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM15.700 8.200a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM12 13l1.300 2.600h-2.600z',swords:'M3 2l11.500 11.500 1.800-1.800 1.700 1.700-2 2 4 4-2.100 2.100-4-4-2 2-1.700-1.700 1.800-1.800L2 4zM21 2l1 2-6.500 6.500-2.300-2.300zM8.700 12.800l2.500 2.500-2 2.300 1.300 1.300-1.700 1.700-1.500-1.500-3.400 3.400L2 20.600 5.400 17 3.700 15.300l1.700-1.700 1.300 1.300z',eye:'M12 4C6 4 2 9 .5 12 2 15 6 20 12 20s10-5 11.500-8C22 9 18 4 12 4zM12 7.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',pulse:'M2 12h4l3-8 5 16 3-8h5',bolt:'M13 2 5 13.500h6L10 22l9-12h-6.500z',helix:'M7 2c0 7 10 5 10 10S7 15 7 22M17 2c0 7-10 5-10 10s10 3 10 10M8.500 5.500h7M8.500 18.500h7',scope:'M5 3v5a5 5 0 0 0 10 0V3M10 13v3a5 5 0 0 0 10 0v-4M20 9.500v1',flame:'M13 1c1 5 6 7 6 13a7 7 0 0 1-14 0c0-3 2-5 2-8 2 1 3 3 3 5 2-2 3-6 3-10z',plus:'M8.500 3h7v5.500H21v7h-5.500V21h-7v-5.500H3v-7h5.500z',star:'M12 1.500l3.200 6.800 7.300.9-5.400 5.100 1.400 7.400L12 18l-6.500 3.700 1.400-7.400L1.500 9.200l7.300-.9z',crown:'M2.500 7l5 4.500L12 4l4.500 7.500 5-4.500-2.300 12H4.800z',gem:'M7 4h10l4.500 6L12 21 2.500 10zM2.500 10h19M9 10l3 10M15 10l-3 10',nova:'M12 0l2 8 6.500-4.500L16 10l8 2-8 2 4.500 6.500L14 16l-2 8-2-8-6.500 4.500L8 14l-8-2 8-2L3.500 3.500 10 8z'};
// shape: s = sides of a polygon (0 = round), w = number of waves on a round edge, a = how deep they are
const MEDAL=[
 {k:'x1',xp:100,n:'Pulse',d:'Your first signs of life.',s:0,w:0,a:0,m:[.8,.48,.28],e:[.75,.1,.2],p:'pulse',line:1},
 {k:'x2',xp:300,n:'Spark',d:'Reflexes are waking up.',s:0,w:12,a:.035,m:[.84,.52,.3],e:[.95,.42,.05],p:'bolt'},
 {k:'x3',xp:600,n:'Helix',d:'The habit is in your DNA.',s:6,w:0,a:0,m:[.8,.84,.9],e:[.05,.45,.6],p:'helix',line:1},
 {k:'x4',xp:1000,n:'Rounds',d:'A thousand points on the ward.',s:8,w:0,a:0,m:[.82,.86,.92],e:[.12,.3,.85],p:'scope',line:1},
 {k:'x5',xp:1600,n:'Inferno',d:'Too hot to stop.',s:0,w:8,a:.07,m:[1,.75,.28],e:[.9,.2,.02],p:'flame'},
 {k:'x6',xp:2400,n:'Lifeline',d:'The one they page at 3 am.',s:5,w:0,a:0,m:[1,.77,.3],e:[.02,.5,.3],p:'plus'},
 {k:'x7',xp:3500,n:'Shooting star',d:'Rising through the ranks.',s:0,w:5,a:.14,m:[1,.8,.35],e:[.32,.12,.8],p:'star'},
 {k:'x8',xp:5000,n:'Crown',d:'You rule the question bank.',s:0,w:16,a:.05,m:[1,.82,.36],e:[.6,.02,.35],p:'crown'},
 {k:'x9',xp:7500,n:'Diamond',d:'Made under pressure.',s:6,w:0,a:0,m:[.86,.94,1],e:[.2,.7,.95],p:'gem',cut:1,iri:.7},
 {k:'x10',xp:10000,n:'Supernova',d:'Ten thousand. Nothing outshines it.',s:0,w:8,a:.13,m:[.9,.86,1],e:[.42,.12,1],c:[1,.72,1],p:'nova',my:1},
 {k:'x11',xp:20000,n:'Eclipse',d:'You went where the light ends, and kept going.',s:0,w:0,a:0,m:[.26,.24,.3],e:[1,.36,.02],c:[1,.86,.45],p:'moon',my:1},
 {k:'x12',xp:40000,n:'Immortal',d:'There is no rank after this one.',s:8,w:0,a:0,m:[1,.8,.34],e:[.02,.72,.62],c:[.75,1,.92],p:'crown',my:1}];
MEDAL.forEach((m,i)=>m.g=i<2?0:i<6?1:2);
const FEAT={'5x':'bolt','10x':'flame','W1':'star','W10':'crown','Live':'gem'};
// the feats that glow
const MYF={red5:{s:6,w:0,a:0,m:[.34,.3,.35],e:[1,.05,.16],c:[1,.72,.35],p:'skull'},red10:{s:0,w:6,a:.09,m:[.3,.26,.3],e:[.95,.02,.32],c:[1,.55,.75],p:'eye'},'30d':{s:0,w:8,a:.06,m:[1,.72,.3],e:[1,.3,.02],c:[1,.9,.4],p:'flame'},W25:{s:8,w:0,a:0,m:[.7,.76,.9],e:[.08,.3,1],c:[.5,.9,1],p:'swords'}};
const GR={'10x':1,'7d':1,'19':1,'200':1,'107':1,'2x':1,Live:1,W10:2,All:2};
const medal=k=>k.startsWith('ev:')?evMedal(k):MEDAL.find(m=>m.k===k)||(b=>b&&{k,...(MYF[k]?{...MYF[k],my:1}:{g:GR[k]||0}),n:b[1],d:b[2]+'.',...(MYF[k]||{s:GR[k]===2?8:0,w:GR[k]===2?0:20,a:.022,m:GR[k]?[1,.76,.3]:[.82,.86,.92],e:k==='W1'||k==='W10'||k==='Live'?[.75,.06,.1]:k==='2x'?[.7,.02,.08]:[.22,.13,.5]}),t:b[0]})(BADGE.find(b=>b[0]===k));
const nextMedal=()=>MEDAL.find(m=>S.xp<m.xp&&!S.bad.includes(m.k));
let won=[];
function award(){
  for(const[k,,,f]of BADGE)if(!S.bad.includes(k)&&f()){S.bad.push(k);S.got[k]=today();won.push(k)}
  for(const m of MEDAL)if(S.xp>=m.xp&&!S.bad.includes(m.k)){S.bad.push(m.k);S.got[m.k]=today();won.push(m.k)}
  evAward();
}
const dstr=n=>new Date(n*864e5).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
function face(m,got){ // left half: front relief. right half: engraving on the back
  const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,1024,512);x.fillStyle=x.strokeStyle='#fff';x.lineCap=x.lineJoin='round';
  const g=m.p||FEAT[m.k];x.textAlign='center';x.textBaseline='middle';const F=s=>`800 ${s}px ui-rounded,-apple-system,Inter,Roboto,system-ui,sans-serif`;
  const fit=(t,y,s)=>{x.font=F(s);const w=x.measureText(t).width;if(w>400)x.font=F(s*400/w);x.fillText(t,768,y)};
  if(g){x.save();x.translate(256,256);x.scale(15.5,15.5);x.translate(-12,-12);const p=new Path2D(P[g]);x.lineWidth=2.3;if(m.line)x.stroke(p);else{x.fill(p,'evenodd');if(g==='gem'){x.strokeStyle='#000';x.lineWidth=.9;x.stroke(p)}}x.restore()}
  else{x.font=F(m.t.length>2?150:210);x.fillText(m.t,256,266)}
  fit(m.n,170,88);fit(m.xp?m.xp.toLocaleString('en-IN')+' XP':'NEET PG',262,70);fit(got===undefined?'Not earned yet':got?dstr(got):'Earned',342,56);
  const im=x.getImageData(0,0,1024,512),a=new Float32Array(1024*512),b=new Float32Array(a.length);for(let i=0;i<a.length;i++)a[i]=im.data[i*4];
  const blur=(s,d,st,r)=>{for(let i=0;i<s.length;i++){let v=0;for(let k=-r;k<=r;k++)v+=s[Math.max(0,Math.min(s.length-1,i+k*st))];d[i]=v/(2*r+1)}};
  for(let k=0;k<2;k++){blur(a,b,1,3);blur(b,a,1024,3)}for(let i=0;i<a.length;i++)im.data[i*4]=a[i];x.putImageData(im,0,0);return c;
}
function load(m,lock=!holds(m.k)){if(!useP(m.my?'myth':'medal'))return false;const{g,U}=GL;texUp(face(m,!S.bad.includes(m.k)?undefined:S.got[m.k]||0));g.uniform4f(U.Q,m.s,m.w,m.a,m.g||0);g.uniform3fv(U.A,m.m);g.uniform3fv(U.B,m.e);g.uniform3fv(U.C,m.c||[1,1,1]);GL.x=[lock?1:0,m.iri||0,1.5,GL.one?0:1];g.uniform4f(U.X,...GL.x);return true}
const shots={};
const sid=(k,f)=>k+(f||holds(k));
function thumb(k,f){
  if($('med').open||($('box').open&&!OB.done)||!initGL())return'';
  if(k.startsWith('box')){if(!loadBox(k.slice(3)))return'';return shots[k]=still_(400,-.5,.34)}
  const id=sid(k,f);if(shots[id])return shots[id];if(!load(medal(k),!f&&!holds(k)))return'';return shots[id]=still_(340,-.38,.18)}
const slot=(k,f)=>{const u=shots[sid(k,f)];return`<img class="mdl" data-k="${k}" ${f?'data-f1="1"':''} alt="" ${u?`src="${u}"`:''}>`};
let filling=0;
function fill(){if(filling)return;if($('boot')){clearTimeout(fill.t);fill.t=setTimeout(fill,250);return}const e=document.querySelector('.mdl:not([src]):not(.flat)');if(!e||$('med').open||($('box').open&&!OB.done))return;filling=requestAnimationFrame(()=>{filling=0;const u=thumb(e.dataset.k,e.dataset.f1);if(u)e.src=u;else e.classList.add('flat');GL?.one?setTimeout(fill,90):fill()})}
/* the viewer: drag to spin, tap to flick, haptic clicks as it turns */
const V={on:0};
function inspect(k,fresh){
  const m=medal(k),got=S.bad.includes(k),own=holds(k),x=$('med');
  $('medT').innerHTML=`${m.my?`<p class="rar" style="--rc:rgb(${m.e.map(v=>Math.round(110+v*145))})">Mythic medal</p>`:fresh?'<p class="pill">New medal</p>':''}<h2>${m.n}</h2><p>${m.d}</p>${own?`<p class="mut">${S.got[k]?'Earned '+dstr(S.got[k]):'Earned'}${m.xp?`, ${m.xp.toLocaleString('en-IN')} XP`:''}</p>`:got?'<p class="mut">Traded away. You can buy it back in the Store.</p>':k.startsWith('ev:')?`<p class="mut">${EB.get(k.slice(3)).ids.filter(i=>S.own.includes(i)).length} of 6 skins collected</p>`:m.xp?`<div class="trk"><u style="width:${Math.min(100,S.xp/m.xp*100)}%"></u></div><p class="mut">${(m.xp-S.xp).toLocaleString('en-IN')} XP to go</p>`:'<p class="mut">Not earned yet</p>'}${own?`<button class="soft" data-wear="${k}">${S.wear===k?'Take it off':'Wear this medal'}</button>`:''}<button class="go" data-a="medal">${fresh?won.length?'Next medal':'Collect':'Done'}</button>`;
  x.classList.toggle('new',!!fresh);x.classList.toggle('my',!!m.my);x.style.setProperty('--gl',m.my?`rgba(${m.e.map(v=>Math.round(v*170))},.75)`:'#4a2a86');if(!x.open)x.showModal();x.querySelector('.go').focus({preventScroll:true});
  if(initGL()){if(!V.g){V.g=document.createElement('canvas');V.g.className='fl2';V.gx=V.g.getContext('2d')}$('stage').replaceChildren(GL.c,V.g);load(m)}else $('stage').innerHTML='<i class="flat"></i>';
  Object.assign(V,{on:1,m,y:fresh?-14:-2.6,p:.15,vy:0,vp:0,to:0,hold:false,t:performance.now(),det:0,born:performance.now(),fresh});$('stage').setAttribute('aria-label',`${m.n} badge in 3D. Drag or use arrow keys to turn it.`);
  if(still.matches)V.y=0;
  if(fresh&&m.my){sfx('open4');buzz('myth');setTimeout(()=>$('med').open&&burst('gen',...mid($('stage')),1),200)}else if(fresh){sound('badge');buzz('badge');confetti()}else sound('flip');
  cancelAnimationFrame(V.raf);V.raf=requestAnimationFrame(turn);
}
/* glints: small stars of light that run along the polished rim as it turns, worked out from the real angle between the rim, two lamps and your eye */
let starC=null;function starArt(){if(starC)return starC;const c=starC=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);const g=x.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'#ffffffe6');g.addColorStop(.18,'#ffffff66');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(-128,-128,256,256);
  for(const[a,L,w]of[[.12,124,5],[.12+Math.PI/2,96,4.4],[.12+Math.PI/4,44,3],[.12-Math.PI/4,44,3]]){x.save();x.rotate(a);const l=x.createLinearGradient(-L,0,L,0);l.addColorStop(0,'#ffffff00');l.addColorStop(.5,'#fff');l.addColorStop(1,'#ffffff00');x.fillStyle=l;x.beginPath();x.moveTo(-L,0);x.quadraticCurveTo(0,-w*.35,0,-w);x.quadraticCurveTo(0,-w*.35,L,0);x.quadraticCurveTo(0,w*.35,0,w);x.quadraticCurveTo(0,w*.35,-L,0);x.fill();x.restore()}return c}
const LAMP=[[-.42,.62,.66],[.78,.3,.55]].map(([a,b,c])=>{const h=[a,b,c+1],l=Math.hypot(...h);return h.map(v=>v/l)});
function glints(px,yaw,pitch,t){const c=V.g,x=V.gx,m=V.m;if(!c||!m)return;const n=Math.round(px*.6);if(c.width!==n)c.width=c.height=n;else x.clearRect(0,0,n,n);if(GL.x[0]||still.matches)return;const K=m.my?1.5:m.g===2?1.17:1,ca=Math.cos(yaw),sb=Math.sin(yaw),cd=Math.cos(pitch),se=Math.sin(pitch),H=n/2,L=[],k=m.s?TAU/m.s:0;
  const V3=(X,Y,Z)=>[ca*X+sb*Z,se*sb*X+cd*Y-se*ca*Z,-cd*sb*X+se*Y+cd*ca*Z];
  for(const z of[1,-1])for(let i=0;i<72;i++){const a=i/72*TAU,q=((a+k/2)%k)-k/2,r=(k?.96*Math.cos(k/2)*1.04/Math.cos(q):.96+(m.a||0)*Math.cos(m.w*a))-.03,s=Math.sin(a),o=Math.cos(a),u=k?Math.round(a/k)*k:a,N=V3(Math.sin(u)*.68,Math.cos(u)*.68,z*.73);if(N[2]<.12)continue;let v=0;for(const l of LAMP)v=Math.max(v,N[0]*l[0]+N[1]*l[1]+N[2]*l[2]);if(v<.955)continue;const p=V3(s*r/K,o*r/K,z*.115/K),f=1/(5.2-p[2])/.245;L.push([((v-.955)/.045)**2.2*(.75+.25*Math.sin(t/90+i*1.7)),H+p[0]*f*H,H-p[1]*f*H])}
  L.sort((a,b)=>b[0]-a[0]);const O=[];for(const g of L){if(O.length>2)break;if(O.some(o=>Math.hypot(o[1]-g[1],o[2]-g[2])<n*.13))continue;O.push(g)}
  const new_=V.fresh?1.35:1,C=starArt();x.globalCompositeOperation='lighter';for(const[v,X,Y]of O){const s=n*(.1+.2*v)*new_;x.globalAlpha=Math.min(1,.25+v);x.drawImage(C,X-s/2,Y-s/2,s,s)}x.globalAlpha=1}
function turn(t){
  if(!$('med').open)return;const raw_=(t-V.t)/1e3,dt=Math.min(.05,raw_);V.t=t;
  if(!V.hold){V.y+=V.vy*dt;V.p+=V.vp*dt;const f=Math.exp(-1.7*dt);V.vy*=f;V.vp*=f;
    if(Math.abs(V.vy)<2.2){const home=Math.round(V.y/Math.PI)*Math.PI,s=1-Math.exp(-3.2*dt);if(V.fresh||V.to===1){V.y+=(0-V.y)*s;if(Math.abs(V.y)<.05)V.fresh=V.to=0}else V.y+=(home-V.y)*s}
    V.p+=(.12-V.p)*(1-Math.exp(-3*dt))}
  V.p=Math.max(-1.1,Math.min(1.1,V.p));
  const q=Math.floor(V.y/(Math.PI/6)+.5);if(q!==V.det){V.det=q;const w=Math.min(1,Math.abs(V.vy)/14);if((V.hold||Math.abs(V.vy)>.9)&&t-(V.last||0)>40){V.last=t;feel(.16+w*.4);ratchet(.2+w*.6)}V.spun=Math.abs(V.vy)>2||V.spun}if(V.spun&&!V.hold&&Math.abs(V.vy)<.7&&Math.abs(V.y-Math.round(V.y/Math.PI)*Math.PI)<.12){V.spun=0;feel(.62);ratchet(.9)}
  if(GL){const sw=still.matches||V.hold?0:Math.sin(t/900)*.22,px=Math.round(Math.min(innerWidth*.86,340)*Math.min(devicePixelRatio,3)*quality(raw_));GL.g.uniform4f(GL.U.X,GL.x[0],GL.x[1],t/1e3%600,QL.s===1&&QL.m<11?1:0);if(!still.matches&&!GL.x[0]&&Math.random()<(V.m.my?.3:(V.m.g||0)*.06))amb({c:V.m.my?V.m.e:V.m.m,w:V.m.c,p:V.m.p,yr:V.m.my?1:0},$('stage'));const z=performance.now();paint(px,V.y+sw,V.p+(still.matches?0:Math.sin(t/1300)*.06));glints(px,V.y+sw,V.p+(still.matches?0:Math.sin(t/1300)*.06),t)}
  V.raf=requestAnimationFrame(turn);
}
function ceremony(){if(!won.length||$('med').open||$('sheet').open||$('box').open||(G&&!G.done)||(D&&D.phase!=='end'))return;inspect(won.shift(),1)}
act.medal=()=>{const f=$('med').classList.contains('new');if(f&&won.length){inspect(won.shift(),1);return}$('med').close()};
act.turn=()=>{V.vy=0;V.fresh=V.to=0;V.vy=8.200;buzz('flick');sound('ding')};
$('med').addEventListener('close',()=>{cancelAnimationFrame(V.raf);if(!G&&!D)show()});
{const s=$('stage');V.lag=0;
 s.addEventListener('pointerdown',e=>{s.setPointerCapture(e.pointerId);Object.assign(V,{hold:true,x0:e.clientX,y0:e.clientY,moved:0,vy:0,vp:0,lt:e.timeStamp,fresh:0,to:0});buzz('tap')});
 s.addEventListener('pointermove',e=>{if(!V.hold)return;const dx=e.clientX-V.x0,dy=e.clientY-V.y0,dt=Math.max(.008,(e.timeStamp-V.lt)/1e3);V.x0=e.clientX;V.y0=e.clientY;V.lt=e.timeStamp;V.moved+=Math.abs(dx)+Math.abs(dy);V.y+=dx*.012;V.p+=dy*.01;V.vy=V.vy*.5+dx*.012/dt*.5;V.vp=V.vp*.5+dy*.01/dt*.5});
 const up=e=>{if(!V.hold)return;V.hold=false;if(e.type==='pointerup'&&V.moved<6)act.turn();else{if(e.timeStamp-V.lt>90)V.vy=0;V.vy=Math.max(-26,Math.min(26,V.vy))}};
 s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
 s.addEventListener('keydown',e=>{const k={ArrowLeft:-5,ArrowRight:5}[e.key];if(k){V.vy=k;e.preventDefault()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();act.turn()}})}
