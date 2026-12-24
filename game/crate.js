/* Opening a crate: a crate with weight, and loose pieces that obey gravity. The crate is a spring and a mass, so it lands, squashes, hops and recoils from where you hit it.
   The pieces (coins, gems, splinters, emblems) are discs that fall, bounce, roll, knock into each other and pile up on the panel. Drag a finger through them to push them about */
const PY={b:[],c:null,x:null,t:0,fl:0,sp:{},pt:null,tk:0};
const mixC=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),cssC=v=>`rgb(${v.map(q=>Math.round(Math.max(0,Math.min(1,q))*255))})`;
/* pictures of the pieces, drawn once */
function pieceArt(k,c){const id=k+c;if(PY.sp[id])return PY.sp[id];const v=document.createElement('canvas');v.width=v.height=128;const x=v.getContext('2d'),C=c.split(',').map(Number),w=[1,1,1],d=[0,0,0];x.translate(64,64);x.lineJoin='round';
  if(k==='gem'){const P=[],Q=[];for(let i=0;i<8;i++){const a=i/8*TAU+TAU/16;P.push([Math.cos(a)*58,Math.sin(a)*58]);Q.push([Math.cos(a)*31,Math.sin(a)*31])}
    for(let i=0;i<8;i++){const j=(i+1)%8,l=.5+.5*Math.cos(i/8*TAU+2.3);for(const[p,s]of[[[P[i],P[j],Q[i]],l],[[P[j],Q[j],Q[i]],l*.8+.15]]){x.fillStyle=cssC(s>.55?mixC(C,w,(s-.55)*1.7):mixC(C,d,(.55-s)*1.15));x.beginPath();p.forEach(q=>x.lineTo(...q));x.closePath();x.fill();x.strokeStyle=x.fillStyle;x.lineWidth=.8;x.stroke()}}
    const g=x.createLinearGradient(-26,-28,24,28);g.addColorStop(0,'#fff');g.addColorStop(.35,cssC(mixC(C,w,.45)));g.addColorStop(1,cssC(mixC(C,d,.15)));x.fillStyle=g;x.beginPath();Q.forEach(q=>x.lineTo(...q));x.fill();x.fillStyle='#ffffffd9';x.beginPath();x.ellipse(-25,-33,9,4,-.7,0,TAU);x.fill()}
  else{const g=x.createLinearGradient(-20,-50,20,50);g.addColorStop(0,cssC(mixC(C,w,.75)));g.addColorStop(.38,cssC(C));g.addColorStop(.52,cssC(mixC(C,w,.5)));g.addColorStop(1,cssC(mixC(C,d,.6)));x.fillStyle=g;x.beginPath();[[-9,-58],[13,-34],[17,22],[4,58],[-13,30]].forEach(q=>x.lineTo(...q));x.closePath();x.fill();x.strokeStyle=cssC(mixC(C,w,.85));x.lineWidth=3;x.stroke()}
  return PY.sp[id]=v}
function pieces(k,n,x,y,o={}){if(still.matches)return;const c=(o.c||[1,.8,.3]).map(v=>+v.toFixed(2)).join(),room=130-PY.b.length;for(let i=0;i<Math.min(n,room);i++){const a=(o.a??-Math.PI/2)+R_(-1,1)*(o.w??.5),v=R_(o.v0??500,o.v1??1100),r=R_(...(o.r||[9,14]));
  PY.b.push({k,c,x:x+R_(-1,1)*(o.sx||20),y:y+R_(-8,8),vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,m:r*r,a:R_(0,TAU),va:R_(-9,9),f:R_(0,TAU),vf:R_(-16,16),e:k==='coin'?.46:k==='gem'?.36:.28,age:0,life:o.life||99,g:o.g})}}
function pyStep(dt){const B=PY.b,W=innerWidth,F=PY.fl,p=PY.pt;PY.hit=0;
  for(let s=0;s<2;s++){const h=dt/2;
    for(const q of B){q.age+=h;q.vy+=2300*h;q.vx*=1-.25*h;q.x+=q.vx*h;q.y+=q.vy*h;q.a+=q.va*h;q.f+=q.vf*h;
      if(p){const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,R=q.r+34;if(d<R){q.x+=dx/d*(R-d);q.y+=dy/d*(R-d);q.vx+=dx/d*260+p.vx*.25;q.vy+=dy/d*260+p.vy*.25;q.vf+=6}}
      if(q.x<q.r){q.x=q.r;q.vx=Math.abs(q.vx)*.5}else if(q.x>W-q.r){q.x=W-q.r;q.vx=-Math.abs(q.vx)*.5}
      if(q.y>F-q.r&&q.y<F+160){const v=q.vy;q.y=F-q.r;if(v>0){if(v>150)PY.hit=Math.max(PY.hit,v*(q.k==='coin'?1.3:1));q.vy=v>110?-v*q.e:0}q.vx*=1-3.4*h;q.va+=(q.vx/q.r-q.va)*Math.min(1,14*h);q.vf*=1-7*h;const z=Math.round(q.f/Math.PI)*Math.PI;if(Math.abs(q.vf)<4)q.f+=(z-q.f)*Math.min(1,8*h)}}
    for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,R=(a.r+b.r)*.93;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const d=Math.hypot(dx,dy)||.1;if(d>=R)continue;
      const nx=dx/d,ny=dy/d,ia=1/a.m,ib=1/b.m,k=(R-d)*.62/(ia+ib);a.x-=nx*k*ia;a.y-=ny*k*ia;b.x+=nx*k*ib;b.y+=ny*k*ib;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const J=-(1+(rv<-90?.3:0))*rv/(ia+ib);a.vx-=nx*J*ia;a.vy-=ny*J*ia;b.vx+=nx*J*ib;b.vy+=ny*J*ib;const tv=((b.vx-a.vx)*-ny+(b.vy-a.vy)*nx)*.08;a.va-=tv/a.r;b.va+=tv/b.r}}}
  PY.b=B.filter(q=>q.y<innerHeight+200&&q.age<q.life);const now=performance.now();if(PY.hit>260&&now-PY.tk>52){PY.tk=now;const k=Math.min(1,PY.hit/1500);clink(k);feel(.12+k*.4)}}
function pyDraw(){const{c,x}=PY;if(!c)return;const d=Math.min(devicePixelRatio,2.5),W=Math.round(innerWidth*d),H=Math.round(c.clientHeight*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
  for(const q of PY.b){const h=PY.fl-q.y;if(h<130&&h>-4){x.setTransform(d,0,0,d,q.x*d,(PY.fl-1)*d);x.globalAlpha=.34*(1-h/130);x.fillStyle='#000';x.beginPath();x.ellipse(0,0,q.r*(1+h/160),q.r*.22,0,0,TAU);x.fill()}}
  for(const q of PY.b){x.globalAlpha=Math.min(1,(q.life-q.age)*2.5);x.setTransform(d,0,0,d,q.x*d,q.y*d);const f=Math.cos(q.f),w=Math.abs(f)<.1?.1:Math.abs(f),r=q.r;
    if(q.k==='coin'){x.rotate(q.a);const e=Math.sin(q.f)*r*.24;x.fillStyle='#8a5806';for(let i=0;i<4;i++){x.beginPath();x.ellipse(e*(1-i/3)*.9,0,w*r,r,0,0,TAU);x.fill()}x.scale(w,1);x.drawImage(coinFace(),-r,-r,r*2,r*2);if(w>.86){x.globalCompositeOperation='lighter';x.globalAlpha*=(w-.86)*3.4;x.drawImage(glow('#ffe9a8'),-r*1.25,-r*1.25,r*1.7,r*1.7);x.globalCompositeOperation='source-over'}}
    else if(q.k==='mot'){x.rotate(q.a*.35);x.scale(f<0?-w:w,1);const m=motif(q.g,...q.c.split('|'));x.drawImage(m,-r*1.35,-r*1.35,r*2.7,r*2.7)}
    else{x.rotate(q.a);x.scale(q.k==='gem'?.8+.2*w:w,1);x.drawImage(pieceArt(q.k,q.c),-r,-r,r*2,r*2);if(q.k==='gem'&&w>.94){x.globalCompositeOperation='lighter';x.globalAlpha*=(w-.94)*12;x.drawImage(glow('#ffffff'),-r*.95,-r*1.15,r*1.1,r*1.1);x.globalCompositeOperation='source-over'}}}
  x.globalAlpha=1}
/* a finger moving through the pile */
{const b=$('box'),mv=e=>{const p=PY.pt,t=e.timeStamp;if(!p||p.id!==e.pointerId)return;const dt=Math.max(.008,(t-p.t)/1e3);p.vx=(e.clientX-p.x)/dt;p.vy=(e.clientY-p.y)/dt;p.x=e.clientX;p.y=e.clientY;p.t=t};
 b.addEventListener('pointerdown',e=>{PY.pt={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0,t:e.timeStamp}});b.addEventListener('pointermove',mv);for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>PY.pt=null)}

/* the crate */
const OB={on:0};
function openBox(k){
  if(!(S.cr[k]>0)||moving)return;if($('sheet').open)$('sheet').close();const x=$('box'),b=BOX[k],m=!still.matches;
  Object.assign(OB,{k,hit:0,ch:b.ch||.1,o:0,vo:0,to:0,y:m?-2.6:-.45,vy:0,py:m?-innerHeight*.75:0,vp:0,rl:m?.5:0,vr:0,sq:0,vs:0,pt:.32,vt:0,sh:0,z:1,vz:0,home:-.45,t:performance.now(),col:[...b.c],tc:null,done:0,res:null,ph:m?'fall':'idle',n:0,stop:0,hop:performance.now()+2600,drag:null});PY.b=[];
  $('boxT').innerHTML=`<h2>${b.n}</h2><p class="mut" id="boxH">Tap the crate three times</p><button class="go" data-a="crack">Hit it</button><button class="soft" data-a="shut">Not now</button>`;
  x.className='dark b_'+(b.ev?'ev':k);x.style.setProperty('--rc',`rgb(${b.c.map(v=>Math.round(v*255))})`);if(!$('bphy')){const c=document.createElement('canvas');c.id='bphy';c.setAttribute('aria-hidden','true');$('bstage').after(c);PY.c=c;PY.x=c.getContext('2d')}
  if(!x.open)x.showModal();x.querySelector('.go').focus({preventScroll:true});PY.fl=$('boxT').getBoundingClientRect().top;
  if(initGL()&&loadBox(k)){$('bstage').replaceChildren(GL.c)}else $('bstage').innerHTML='<i class="flat"></i>';if(!m){sound('slam');buzz('slam')}cancelAnimationFrame(OB.raf);OB.raf=requestAnimationFrame(boxLoop);
}
function loadBox(k){const b=BOX[k];if(!useP('crate'))return false;const{g,U}=GL,c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,512);x.strokeStyle=x.fillStyle='#fff';x.lineCap=x.lineJoin='round';x.translate(256,256);x.scale(14.5,14.5);x.translate(-12,-12);x.lineWidth=2.6;const p=new Path2D(P[b.p]);b.line?x.stroke(p):x.fill(p,'evenodd');texUp(c);
  g.uniform3fv(U.A,b.m);g.uniform3fv(U.B,b.b);g.uniform3fv(U.C,b.c);g.uniform3fv(U.W,b.w||b.c);g.uniform4f(U.Q,0,b.ch||.1,b.st,b.sp||0);g.uniform4f(U.X,b.tx||0,b.sn||0,1,GL.one?0:1);return true}
/* where the crate stands on the screen: middle, floor under it, and its size */
const boxAt=()=>{const r=$('bstage').getBoundingClientRect(),st=getComputedStyle($('bstage')),h=r.height-parseFloat(st.paddingBottom||0),w=GL?.c?.clientWidth||320;return{x:r.left+(r.width-parseFloat(st.paddingRight||0))/2,y:r.top+h/2,w,fl:r.top+h/2+w*.27}};
const rgbC=b=>`rgb(${b.c.map(v=>Math.round(v*255))})`;
const dust=(x,y,w,n,c)=>{if(still.matches)return;KIND._d=()=>{for(let i=0;i<n;i++){const s=i%2?1:-1,d=R_(.3,1);emit({t:'glow',x:x+s*w*d*.8,y:y+R_(-4,6),vx:s*R_(60,300)*d,vy:R_(-70,-8),k:.06,s:R_(16,44),grow:1.2,a:.22,c:i%3?'#cbb6e8':c,life:R_(.5,1.1)})}emit({t:'ring',r:0,x,y,s:w*.4,e:w*1.35,f:.22,w:5,c,life:.5})};burst('_d',x,y,1)};
function boxLoop(t){
  if(!$('box').open)return;OB.raf=requestAnimationFrame(boxLoop);const raw=(t-OB.t)/1e3,dt=Math.min(.034,Math.max(0,raw));OB.t=t;const b=BOX[OB.k],m=!still.matches,e=(a,c,s)=>a+(c-a)*(1-Math.exp(-s*dt));
  const tp=OB.ph==='open'&&!OB.done?innerHeight-34:$('boxT').getBoundingClientRect().top;PY.fl=e(PY.fl,tp,9);if(OB.stop>0){OB.stop-=raw;return}
  if(m){pyStep(dt);pyDraw()}
  if(OB.done||!GL)return;
  // fall, land, hop
  if(m){OB.vp+=5200*dt;OB.py+=OB.vp*dt;if(OB.py>0){const v=OB.vp;OB.py=0;OB.vp=v>260?-v*.24:0;if(v>260){OB.vs+=Math.min(9,v/300);OB.vr+=(OB.n%2?1:-1)*Math.min(1.4,v/1900);const A=boxAt(),k=Math.min(1,v/2600);dust(A.x,A.fl,A.w*.3,Math.round(6+k*18),rgbC(b));feel(.3+k*.7);if(k>.5){sound('slam');OB.sh=k*.8}else{sfx('knock')}OB.n++;if(OB.ph==='fall')OB.ph='idle'}}
    const sp=(v,x,k,c,r=0)=>v+(-(x-r)*k-v*c)*dt;
    OB.vs=sp(OB.vs,OB.sq,520,15);OB.sq+=OB.vs*dt*.12;OB.vr=sp(OB.vr,OB.rl,190,7);OB.rl+=OB.vr*dt;OB.vt=sp(OB.vt,OB.pt,150,9,.32);OB.pt+=OB.vt*dt;OB.vz=sp(OB.vz,OB.z,210,13,OB.ph==='charge'?.86:1);OB.z+=OB.vz*dt;
    if(!OB.drag){OB.vy=sp(OB.vy,OB.y,30,6.5,OB.home);OB.y+=OB.vy*dt}
    OB.vo=OB.vo+((OB.to-OB.o)*190-OB.vo*11)*dt;OB.o=Math.max(0,OB.o+OB.vo*dt);if(OB.o===0&&OB.vo<0)OB.vo*=-.4;
    // it gets restless while it waits, more so after each hit
    if(OB.ph==='idle'&&t>OB.hop&&!OB.drag){const q=OB.hit;OB.hop=t+R_(1500,3200)/(1+q*.7);OB.vp=-R_(220,420)-q*140;OB.vr+=R_(-1,1)*(1+q);OB.vo+=.5+q*.9;OB.vy+=R_(-1.4,1.4);if(q)leak(q)}
    if(OB.ph==='charge'){const u=Math.min(1,(t-OB.c0)/OB.cd);OB.sh=.25+u*1.5;OB.vo+=u*R_(0,3.2);if(t>OB.nx){OB.nx=t+150-u*95;feel(.25+u*.6);const A=boxAt();if(Math.random()<.9)suck(A,OB.cc)}}
  }else{OB.o=OB.to;OB.y=OB.home}
  OB.sh*=Math.exp(-5*dt);OB.ch=e(OB.ch,OB.ph==='charge'?1.25:Math.min(1,(b.ch||.1)+OB.hit*.3),7);if(OB.tc)OB.col=OB.col.map((v,i)=>e(v,OB.tc[i],5));
  const{g,U}=GL,A=GL.c,w=A.clientWidth||320,q=Math.sin(t/21)*OB.sh;g.uniform4f(U.Q,Math.min(1.06,OB.o),OB.ch,b.st,b.sp||0);g.uniform3fv(U.C,OB.col);g.uniform4f(U.X,b.tx||0,b.sn||0,t/1e3%600,0);if(m&&Math.random()<.10+OB.hit*.12)amb(b,$('bstage'));
  paint(Math.round(Math.min(w,620)*Math.min(devicePixelRatio,2.5)*quality(raw)),OB.y+q*.05+(m?Math.sin(t/1700)*.05:0),OB.pt+(m?Math.sin(t/1300)*.02:0));
  A.style.transformOrigin='50% 77%';A.style.transform=`translate(${q*5}px,${OB.py-Math.abs(q)*3}px) rotate(${OB.rl*7}deg) scale(${OB.z*(1+OB.sq*.55)},${OB.z*(1-OB.sq)})`;
}
/* lower the drawing size when the phone falls behind, never the frame rate */
const QL={s:1,m:16,n:0};function quality(raw){if(still.matches)return 1;if(raw>0&&raw<.2){QL.m=QL.m*.92+raw*1e3*.08;if(++QL.n>24&&QL.m>21&&QL.s>.42){QL.s*=.85;QL.n=0;QL.m=16}}return QL.s}
const leak=n=>{const A=boxAt(),c=cssC(OB.col);KIND._l=()=>{for(let i=0;i<5+n*5;i++)emit({t:'spark',x:A.x+R_(-.2,.2)*A.w,y:A.y-A.w*.02,vx:R_(-160,160),vy:R_(-420,-120),g:700,k:.3,s:2.4,c,life:R_(.35,.8)})};burst('_l',A.x,A.y,1)};
const suck=(A,c)=>{KIND._k=()=>{for(let i=0;i<4;i++){const a=R_(0,TAU);emit({t:'glow',to:[A.x,A.y-A.w*.04],R:R_(.45,.8)*A.w,a0:a,s:R_(3,8),c:i%2?c:'#fff',life:R_(.4,.75)})}};burst('_k',A.x,A.y,1)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function crack(){
  if(OB.res||OB.hit>2||!$('box').open||OB.ph==='fall')return;OB.hit++;const A=boxAt(),b=BOX[OB.k],c=rgbC(b),near=tapAt&&Math.abs(tapAt[0]-A.x)<A.w*.34&&Math.abs(tapAt[1]-A.y)<A.w*.34?tapAt:[A.x+R_(-40,40),A.y+10],sd=(near[0]-A.x)/(A.w*.3);
  // recoil away from the finger
  OB.sq=Math.min(.2,.1+OB.hit*.03);OB.vs=3;OB.vy-=sd*(7+OB.hit*3);OB.vr+=sd*(1.6+OB.hit*.5);OB.vt+=2+OB.hit;OB.vp=-380-OB.hit*150;OB.sh=.6+OB.hit*.4;OB.vz-=1.6;OB.vo+=1.4+OB.hit*1.3;OB.stop=still.matches?0:.045+OB.hit*.012;OB.hop=OB.t+1300;
  const sparks=(n,x=near[0],y=near[1])=>{if(still.matches)return;KIND._c=(X,Y)=>{fan(n,X,Y,240,1000,i=>({t:'spark',s:i%4?3:5,c:i%3?c:'#fff',life:R_(.35,.8),k:.05,g:500}));emit({t:'glow',x:X,y:Y,s:120,c,life:.28});emit({t:'ring',x:X,y:Y,s:10,e:110,w:5,c:'#fff',life:.32})};burst('_c',x,y,1)};
  if(OB.hit<3){sfx(OB.hit>1?'crack2':'crack');buzz(OB.hit>1?'crack2':'crack');sparks(14+OB.hit*14);pieces('bit',5+OB.hit*3,near[0],near[1],{c:b.m,w:1.5,v0:260,v1:820,r:[6,12]});if(OB.hit>1)pieces('coin',5,A.x,A.y-A.w*.06,{w:.6,v0:420,v1:800,sx:60});$('boxH').textContent=OB.hit>1?'One more':'It is moving. Again';return}
  // decided and saved here, so closing the app cannot lose it
  S.cr[OB.k]--;OB.res=draw_(OB.k);save();award();const{it,dup}=OB.res,rc=RCOL[it.r],my=it.r===4,m=!still.matches,wait=m?my?1500:800+it.r*110:0;$('boxT').innerHTML='<p class="mut" role="status">Opening</p>';$('box').style.setProperty('--rc',rc);
  buzz('crack2');sparks(40);pieces('bit',9,near[0],near[1],{c:b.m,w:1.6,v0:300,v1:900,r:[6,13]});Object.assign(OB,{ph:'charge',c0:performance.now(),cd:wait,nx:0,cc:rc});if(m)sfx('charge',wait/1e3);if(my){$('box').classList.add('omen');OB.tc=[.2,0,.02]}else OB.tc=rgb(rc);
  const at=OB.res,pop=()=>{if(!$('box').open||OB.res!==at)return;const Z=boxAt(),y=Z.y-Z.w*.05,k=1+it.r*.35;Object.assign(OB,{ph:'open',to:1,vo:9,tc:rgb(rc),sq:-.22,vs:0,vp:-760,vz:3.2,sh:1.3,vt:-1});sfx('open'+it.r);buzz(my?'myth':it.r>1?'burst':'crack2');$('box').classList.add('lit');
    if(m){KIND._o=(X,Y)=>{emit({t:'glow',x:X,y:Y,s:Z.w*.8,c:rc,life:.55});emit({t:'glow',x:X,y:Y,s:Z.w*.4,c:'#fff',life:.3});for(const[s,d,l]of[[1,0,.7],[.7,.09,.8],[1.5,.16,.95]])emit({t:'ring',d,x:X,y:Y,s:20,e:Z.w*.75*s,w:8,c:s>1?rc:'#fff',life:l});fan(Math.round(50*k),X,Y,300,1500,i=>({t:'spark',s:i%5?3:6,c:i%3?rc:'#fff',life:R_(.4,1),k:.06,g:420}));for(let i=0;i<26*k;i++)emit({t:'glow',x:X+R_(-50,50),y:Y,vx:R_(-120,120),vy:R_(-620,-160),k:.4,g:260,s:R_(3,8),c:i%2?rc:'#ffe9a8',d:R_(0,.5),life:R_(.8,1.8)})};burst('_o',Z.x,y,1);
      pieces('coin',Math.round(22*k),Z.x,y,{w:.42,v0:800,v1:1700,sx:70,r:[10,15]});pieces('gem',Math.round(7*k),Z.x,y,{c:rgb(rc),w:.4,v0:900,v1:1650,sx:60,r:[10,16]});pieces('mot',Math.round(4*k),Z.x,y,{w:.45,v0:900,v1:1600,sx:50,r:[11,16],g:b.p});PY.b.forEach(q=>{if(q.k==='mot')q.c=`${rc}|${cssC(b.c)}`})
      ;$('box').animate([[0,0],[-9,7],[8,-6],[-6,-4],[4,3],[0,0]].map(([a,c])=>({translate:`${a*k*.8}px ${c*k*.8}px`})),{duration:420})}};
  setTimeout(pop,wait);setTimeout(()=>{if(OB.res===at)showItem(it,dup)},m?wait+1450:60);
}
/* turn the crate by dragging, with a click for every notch */
{const s=$('bstage');let moved=0;s.addEventListener('pointerdown',e=>{if(OB.done||OB.ph!=='idle')return;OB.drag={x:e.clientX,id:e.pointerId,n:0};moved=0});
 s.addEventListener('pointermove',e=>{const d=OB.drag;if(!d||d.id!==e.pointerId)return;const dx=e.clientX-d.x;moved+=Math.abs(dx);if(moved<9){return}d.x=e.clientX;OB.y+=dx*.011;OB.vy=dx*.35;const q=Math.round(OB.y/.26);if(q!==d.n){d.n=q;feel(.22);ratchet(.35)}});
 const up=()=>{if(OB.drag&&moved>=9){OB.home=Math.round((OB.y+.45)/TAU)*TAU-.45;OB.nc=performance.now()}OB.drag=null};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
 s.addEventListener('click',e=>{if(e.target.closest('button')||performance.now()-(OB.nc||0)<250)return;if(!OB.done)crack()})}
