const NAT=window.Capacitor?.isNativePlatform?.()?Capacitor.getPlatform():'',nat=(p,m,o)=>Capacitor.nativePromise(p,m,o).catch(()=>{}); // '' on the web, 'ios' or 'android' in the app
const OWN=!!(NAT||window.WR); // the app, or the web app on its own site: live play and IDs use their own servers
let onSave=null;
const KEY='jai-neetpg-flash-v1'; // same key and shape as earlier versions, so saved progress still loads
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const fresh=()=>({c:{},lim:25,day:0,newDone:0,sub:'All',hist:[],log:{},q:{},qlog:{},xp:0,tot:{ans:0,ok:0,rounds:0},best:{combo:0,sprint:0},bad:[],goalDay:0,topic:'All',snd:true,hap:true,got:{},duel:{w:0,l:0,d:0,run:0,live:0},mus:true,vol:.5,sfx:.65,hs:2,kt:{m:1,x:1,y:0,mn:0},dr:{n:10,s:15,h:100},calm:0,nick:'',spent:0,cred:0,cr:{w:1},own:[],xl:{},lbc:[],eq:{},pity:{},sold:[],wear:'',ap:0,ad:0,an:0,rd:0,ev:{},pf:'heart'});
let S=fresh();
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
// The app also keeps a copy in the phone's own storage, because the system may clear a web view's
let lost=0,pt=0;try{lost=NAT&&!localStorage.getItem(KEY)}catch(e){}
const keep=()=>{if(NAT&&!lost){clearTimeout(pt);pt=setTimeout(()=>nat('Preferences','set',{key:KEY,value:JSON.stringify(S)}),600)}};
if(lost)nat('Preferences','get',{key:KEY}).then(async r=>{if(r?.value){const i=await nat('Preferences','get',{key:'wr-id'});if(i?.value)localStorage.setItem('wr-id',i.value);localStorage.setItem(KEY,r.value);location.reload()}else{lost=0;keep()}});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}keep();onSave?.()};
const roll=()=>{if(S.day!==today()){S.day=today();S.newDone=0;save()}};
const $=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion:reduce)');
const CM=new Map(CARDS.map(c=>[c.id,c])),QM=new Map([...QS,...HQ].map(q=>[q.id,q]));
const names=[...new Set(CARDS.map(c=>c.s))].sort(),subs=['All','My bookmarks',...names],topics=['All','My bookmarks',...names];
if(!subs.includes(S.sub))S.sub='All';if(!topics.includes(S.topic))S.topic='All';
const deckName=s=>s==='All'?'All subjects':s;
const sceneOf=id=>{const a=CM.get(id),b=QM.get(id);return artFor((b||a)?.s,id,b?b.q+' '+b.o[0]:a?a.f+' '+a.b:'')},topicArt=()=>artOf(S.topic,today()+(S.tot?.rounds||0));
const ico=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I={x:'M6 6l12 12M18 6 6 18',undo:'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12',list:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',clock:'M12 8v5l3 2M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 2h6',fix:'M4 12a8 8 0 1 0 3-6.200M4 4v5h5',ok:'M5 13l4 4L19 7'};
I.undo='M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3';

/* backgrounds */
const uri={},pic=v=>uri[v=SC[v]?v:ARTK[0]]||(uri[v]=`url("data:image/svg+xml,${encodeURIComponent(SC[v]())}")`);
let layer=0,sc='';
function scene(v){if(v===sc)return;sc=v;layer^=1;$('b'+layer).style.backgroundImage=pic(v);$('b'+layer).classList.add('on');$('b'+(layer^1)).classList.remove('on');drift(v)}

/* touch and sound */
let ac=null,fxG=null;
const fx=()=>{if(!fxG||fxG.context!==ac){fxG=ac.createGain();fxG.connect(ac.destination)}fxG.gain.value=S.sfx*1.5;return fxG}; // every effect goes through one volume
function tone(f,at,len,vol,type='sine'){
  const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(fx());o.start(t);o.stop(t+len+.02);
}
function thump(f,at,len,vol,type='sine'){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(28,f*.28),t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(fx());o.start(t);o.stop(t+len+.02)}
function hiss(at,len,vol,hz){const t=ac.currentTime+at,n=Math.floor(ac.sampleRate*len),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=hz;g.gain.value=vol;s.connect(f).connect(g).connect(fx());s.start(t)}
function sound(k,n=0){
  if(!S.snd)return;
  try{
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
    const up=2**(Math.min(n,9)/12);
    if(k==='ok'){tone(587*up,0,.2,.07);tone(880*up,.08,.34,.07);tone(1760*up,.08,.22,.015)}
    if(k==='no'){thump(190,0,.32,.3);tone(116,.02,.26,.05,'sawtooth');tone(110,.16,.36,.055,'sawtooth')}
    if(k==='crash'){thump(170,0,.5,.45);hiss(0,.35,.3,1400);tone(98,.03,.4,.07,'sawtooth');tone(104,.03,.4,.07,'sawtooth');thump(110,.2,.5,.35)}
    if(k==='hit'){thump(240,0,.2,.28);hiss(0,.12,.16,3200)}
    if(k==='slam'){thump(120,0,.7,.45);hiss(0,.5,.22,900)}
    if(k==='heart'){thump(95,0,.16,.32);thump(80,.17,.18,.24)}
    if(k==='count'){tone(392,0,.18,.08,'triangle');thump(140,0,.2,.25)}
    if(k==='go'){tone(784,0,.45,.09,'triangle');tone(1175,0,.45,.05);thump(140,0,.4,.4)}
    if(k==='lock'){thump(320,0,.09,.2);tone(660,.03,.09,.04)}
    if(k==='alarm')[0,.28,.56].forEach(a=>{tone(740,a,.2,.06,'square');thump(90,a,.25,.3)});
    if(k==='grave'){tone(294,0,.9,.06,'triangle');tone(440,.05,.9,.045,'triangle');thump(80,0,.4,.25)}
    if(k==='tick')tone(990,0,.08,.05,'triangle');
    if(k==='detent')tone(2300,0,.025,.018,'triangle');
    if(k==='ding'){tone(1568,0,.9,.05);tone(3136,0,.6,.018);tone(4180,0,.35,.01)}
    if(k==='badge'){thump(110,0,.6,.35);[523,659,784,1047,1319,1568].forEach((f,i)=>{tone(f,.12+i*.085,.7,.05);tone(f*2,.14+i*.085,.5,.012)});tone(2093,.7,1.4,.03)}
    if(k==='victory'){[[392,0],[523,.13],[659,.26],[784,.39],[659,.55],[784,.68],[1047,.8]].forEach(([f,a])=>{tone(f,a,.45,.06,'triangle');tone(f/2,a,.45,.035,'sawtooth')});thump(130,0,.5,.3);thump(130,.8,.6,.35)}
    if(k==='defeat')[[330,0],[311,.2],[262,.4],[196,.62]].forEach(([f,a])=>tone(f,a,.55,.06,'triangle'));
    if(k==='flip')tone(420,0,.07,.03);
    if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.4,.055));
  }catch(e){}
}
// Android vibrates. iPhone Safari has no vibration call, but gives a tick when a switch control toggles.
const VIB={tap:9,flick:22,detent:6,beat:28,lock:[24,30,24],ok:[16,45,26],no:[130,45,130,45,240],crash:[220,40,160,40,380],slam:[60,40,160],alarm:[180,100,180,100,320],badge:[20,60,30,60,45,60,70,60,160]};
const TICKS={tap:[1],flick:[1],detent:[1],beat:[1],lock:[2,60],ok:[2,110],no:[7,45],crash:[12,38],slam:[3,60],alarm:[9,65],badge:[8,85]}; // [count, gap in ms]
function buzz(k){
  if(!S.hap)return;
  if(NAT==='ios'){let t=0;[].concat(VIB[k]).forEach((d,i)=>{if(i%2){t+=d;return}const at=t;t+=d;setTimeout(()=>{if(d>=140)nat('Haptics','vibrate',{duration:Math.round(d*[0,.5,1,1.4][S.hs])});else nat('Haptics','impact',{style:['LIGHT','MEDIUM','HEAVY'][Math.max(0,Math.min(2,(d<14?0:d<36?1:2)+S.hs-2))]})},at)});return}
  try{if(navigator.vibrate){navigator.vibrate([].concat(VIB[k]).map((x,i)=>i%2?x:Math.round(x*[0,.5,1,1.6][S.hs])));return}}catch(e){}
  const[m,g]=TICKS[k],n=Math.max(1,Math.round(m*[0,.5,1,1.5][S.hs]));for(let i=0;i<n;i++)i?setTimeout(()=>$('tick').click(),i*g):$('tick').click();
}

/* One touch of a chosen strength, 0 to 1. Used for things with weight: the logo, medals and crates. An iPhone web app only has one strength of tick, so there a heavy touch is a quick double */
let feelT=0;
function feel(v){if(!S.hap||!(v>0))return;const n=performance.now(),k=Math.min(1,v)*[0,.6,1,1.35][S.hs];
  if(NAT==='ios'){if(n-feelT<26)return;feelT=n;nat('Haptics','impact',{style:k<.34?'LIGHT':k<.72?'MEDIUM':'HEAVY'});return}
  if(navigator.vibrate){if(n-feelT<24)return;feelT=n;try{navigator.vibrate(k>.8?[Math.round(16+k*20),18,Math.round(k*9)]:Math.max(4,Math.round(3+k*26)))}catch(e){}return}
  if(n-feelT<38)return;feelT=n;$('tick').click();if(k>.72)setTimeout(()=>$('tick').click(),46)}
const audio=f=>{if(!S.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();f()}catch(e){}};
/* a watch-crown click: a dry knock with a little steel in it, brighter when it turns fast */
const ratchet=(v=.4)=>audio(()=>{const p=R_(.97,1.03);thump(520*p+v*260,0,.022,.05+v*.06,'triangle');tone(3150*p+v*900,0,.016,.007+v*.011,'square');tone(5400*p,0,.03,.004+v*.006)});
/* a coin or a gem landing */
const clink=(v=.4)=>audio(()=>{const f=pick1([2093,2349,2637,2793,3136])*R_(.985,1.015);tone(f,0,.16+v*.14,.008+v*.018);tone(f*2.76,0,.07,.004+v*.007);thump(300,0,.03,.03*v)});
const seg=(a,cur,at,lab)=>`<div class="seg" role="group" aria-label="${lab}">${a.map(([v,t])=>`<button ${at(v)} aria-pressed="${v===cur}">${t}</button>`).join('')}</div>`;
const hseg=()=>seg([[0,'Off'],[1,'Light'],[2,'Medium'],[3,'Strong']],S.hap?S.hs:0,v=>`data-h="${v}"`,'Haptic strength');

/* score */
const need=l=>100+(l-1)*50;
function level(){let l=1,x=S.xp;while(x>=need(l)){x-=need(l);l++}return{l,x,n:need(l)}}
const RANK=['Intern','Junior resident','Senior resident','Assistant professor','Associate professor','Professor','Head of department'];
const rank=l=>RANK[Math.min(RANK.length-1,Math.floor((l-1)/3))];
const GOAL=20,did=d=>(S.log[d]||0)+(S.qlog[d]||0);
function streak(){let k=did(today())?today():today()-1,n=0;while(did(k)>0){n++;k--}return n}
const BADGE=[['1','First round','Finish a round',()=>S.tot.rounds>=1],['5x','On a roll','5 right in a row',()=>S.best.combo>=5],['10x','Unstoppable','10 right in a row',()=>S.best.combo>=10],['5/5','Clean sweep','Every answer right in a round',()=>S.tot.sweep>=1],['3d','Warmed up','3-day streak',()=>streak()>=3],['7d','Full week','7-day streak',()=>streak()>=7],['50','Half century','Answer 50 questions',()=>S.tot.ans>=50],['90s','Fast hands','10 right in a sprint',()=>S.best.sprint>=10],['107','Bookmarked','Try all 107 bookmark questions',()=>QS.every(q=>!q.bm||S.q[q.id])],['19','All-rounder','Answer in all 19 subjects',()=>new Set(QS.filter(q=>S.q[q.id]).map(q=>q.s)).size===names.length],['200','Double ton','200 right answers',()=>S.tot.ok>=200],['All','Whole bank','Try every question',()=>QS.every(q=>S.q[q.id])],['W1','First win','Win a 1v1 duel',()=>S.duel.w>=1],['W10','Champion','Win 10 duels',()=>S.duel.w>=10],['2x','Code Red','Get 4 of 5 in a Code Red round',()=>S.tot.red>=1],['Live','Giant slayer','Beat a real person live',()=>S.duel.live>=1],['red5','Flatline','Get 5 of 5 in a Code Red',()=>S.tot.red5>=1],['red10','Code breaker','Clear 10 Code Reds',()=>S.tot.red>=10],['30d','Thirty nights','Keep a 30-day streak',()=>streak()>=30],['W25','Warlord','Win 25 duels',()=>S.duel.w>=25]];
let toasts=[],tt=0;
function toast(t){toasts.push(t);if(!tt)nextToast()}
function nextToast(){const t=toasts.shift();if(!t){tt=0;return}$('toast').textContent=t;$('toast').classList.add('on');tt=setTimeout(()=>{$('toast').classList.remove('on');tt=setTimeout(nextToast,450)},2100)}
function gain(x){
  const x0=S.xp,a=level().l;S.xp=Math.max(0,S.xp+x);if(G)G.xp=(G.xp||0)+x;
  if(did(today())>=GOAL&&S.goalDay!==today()){S.goalDay=today();S.xp+=50;if(G)G.xp+=50;toast('Daily goal done, +50 XP');sound('win');grant('w','daily goal done');if(streak()%7===0)grant('g',`${streak()}-day streak`)}
  xpDay(S.xp-x0);const b=level().l;if(b>a){toast(`Level ${b}: ${rank(b)}`);sound('win')}
  award();
}
function confetti(){if(still.matches)return;for(let i=0;i<46;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${Math.random()*100}%;background:${['#ff5c8a','#ffc93c','#35c78a','#5aa9ff','#b98bff'][i%5]};--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.5}s`;document.body.append(e);setTimeout(()=>e.remove(),3100)}}
function fly(t){const e=document.createElement('div');e.className='fly big';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),900)}

/* card schedule, unchanged */
const PYQ='Previous-year questions',inT=(x,t)=>t===PYQ?!!x.y:t==='All'||(t==='My bookmarks'?x.bm:t==='My decks'?x.u:x.s===t),first=L=>L; // which decks are used is chosen before a review and in Settings, see srcF
const pool=s=>s===undefined?srcF(CARDS.filter(c=>inT(c,S.sub))):CARDS.filter(c=>inT(c,s)),isDue=c=>S.c[c.id]&&S.c[c.id].due<=today();
let again=[];
function pick(){
  const p=G?.set?G.set.ids.map(i=>CM.get(i)).filter(Boolean):pool(),due=p.filter(c=>isDue(c)&&!again.includes(c.id));
  if(due.length)return first(due).sort((a,b)=>S.c[a.id].due-S.c[b.id].due)[0].id;
  if(G?.set){const n=p.find(c=>!S.c[c.id]);if(n)return n.id}else if(S.newDone<S.lim){const n=halfNew(p.filter(c=>!S.c[c.id]));if(n.length)return n[Math.floor(Math.random()*Math.min(n.length,40))].id}
  return again.shift()||null;
}
function ivl(id,g){
  const o=S.c[id]||{iv:0,ef:2.5};let iv=o.iv,ef=o.ef;
  if(g===0)return{iv:0,ef:Math.max(1.3,ef-.2),d:0};
  if(g===1){iv=Math.max(1,Math.round(iv*1.2));ef=Math.max(1.3,ef-.15)}
  if(g===2)iv=iv<1?1:iv<3?3:Math.round(iv*ef);
  if(g===3){iv=iv<1?4:Math.round(iv*ef*1.3);ef+=.15}
  return{iv,ef,d:iv};
}
const lbl=d=>d===0?'today':d<30?d+'d':d<365?Math.round(d/30)+'mo':(d/365).toFixed(1)+'y';

/* sessions: G.steps holds [kind,id]; c = card, b = break, q = question */
let G=null,clock=0,hid=0;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bank=()=>srcF(QS.filter(q=>inT(q,S.topic))),missed=()=>bank().filter(q=>S.q[q.id]&&!S.q[q.id].box);
function choose(n){ // your own decks first, then the built-in questions if there are not enough
  const b=bank(),mi=b.filter(q=>q.u),ap=b.filter(q=>!q.u);if(mi.length&&ap.length){const x=chooseIn(ap,Math.max(Math.floor(n/2),n-mi.length));return shuf([...chooseIn(mi,n-x.length),...x])} // mixed: half and half
  const m=first(b),a=chooseIn(m,n);return shuf(a.length<n&&m.length<b.length?[...a,...chooseIn(b.filter(q=>!q.u),n-a.length)]:a);
}
function chooseIn(B,n){ // missed first, then due, then never seen, then the rest
  const t=today(),r=q=>{const x=S.q[q.id];return!x?2:!x.box?0:x.due<=t?1:3};
  const a=shuf([...B]),miss=a.filter(q=>r(q)===0).slice(0,Math.ceil(n*.4)),got=new Set(miss),rest=a.filter(q=>!got.has(q)).sort((x,y)=>(r(x)||9)-(r(y)||9));
  return[...miss,...rest].slice(0,n).map(q=>q.id);
}
function play(mode){
  roll();const set=nextSet||(G?.done&&G.mode===mode&&G.set)||null;nextSet=null;
  const ids=mode==='mix'?choose(RS().c):mode==='quiz'?set?shuf([...set.ids]):choose(RS().q):mode==='fix'?(m=>{const a=shuf(first(m));return[...a,...(a.length<m.length?shuf(m.filter(q=>!q.u)):[])]})(missed()).slice(0,RS().q).map(q=>q.id):mode==='sprint'?choose(999):[];
  if(mode==='fix'&&!ids.length){toast('No mistakes to fix');return}
  G={mode,set,i:0,xp:0,combo:0,top:0,res:{},rated:{},steps:mode==='mix'?[...ids.map(x=>['c',x]),['b'],...shuf([...ids]).map(x=>['q',x])]:ids.map(x=>['q',x])};
  if((mode==='mix'||mode==='quiz')&&ids.length>4){ // Code Red breaks into some rounds, somewhere after the first question
    if(S.calm&&(Math.random()<.4||S.calm>3)){S.calm=0;const f=G.steps.findIndex(x=>x[0]==='q'),n=G.steps.length-f;G.steps.splice(f+1+Math.floor(Math.random()*(n-1)),0,['r'])}else S.calm++;save();
  }
  played();save();
  if(mode==='cards'){again=[];G.cap=RS().s>100?0:RS().s;G.cnt=0;G.steps=[['c',pick()]]}
  if(mode==='sprint')G.end=Date.now()+9e4;
  step();
}
const at=()=>G.steps[G.i]||['e'];
/* Code Red steps: r = the offer, H questions, x = the result. Then the round goes on */
const isH=id=>id?.[0]==='H'||!!G?.hx?.includes(id),red=()=>!!G&&(at()[0]==='x'||at()[0]==='q'&&isH(at()[1]));
const tally=h=>{const v=Object.entries(G.res).filter(([k])=>isH(k)===h);return[v.filter(x=>x[1]).length,v.length]};
function sweep(on,then){ // the glass wave that carries one theme into the other
  const e=$('wave');if(still.matches||!e.animate){then();return}
  e.className=on?'hot':'cool';e.hidden=false;const c=['circle(0% at 50% 60%)','circle(150% at 50% 60%)'];
  e.animate([{clipPath:c[0],opacity:1},{clipPath:c[1],opacity:1}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}).onfinish=()=>{then();e.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-out',fill:'forwards'}).onfinish=()=>{e.hidden=true;e.getAnimations().forEach(a=>a.cancel())}};
}
let moving=0;
const go=(on,f)=>{if(moving)return;moving=1;const g=G;sweep(on,()=>{moving=0;if(G===g&&g)f()})};
function takeRed(){
  played('red');
  const r=q=>{const x=S.q[q.id];return!x?0:x.box?2+x.box:1};
  sound('alarm');buzz('alarm');go(1,()=>{G.xp0=G.xp;const had=new Set(G.steps.map(x=>x[1])),hx=shuf([...HQ,...shuf(QS.filter(q=>q.k&&q.o.length>3&&lvOf(q)===2&&inT(q,S.topic)&&!had.has(q.id))).slice(0,HQ.length)]).sort((a,b)=>r(a)-r(b)).slice(0,5).map(q=>q.id);G.hx=hx;G.steps.splice(G.i,1,...hx.map(i=>['q',i]),['x']);step()});
}
function step(){
  G.shown=false;G.pick=null;G.order=null;
  if(at()[0]==='q'){G.order=shuf(QM.get(at()[1]).o.map((x,i)=>i));if(isH(at()[1])){G.end=Date.now()+6e4;G.sec=99}}
  if(at()[0]==='r'){sound('heart');buzz('slam')}
  if(at()[0]==='x'){const[k]=tally(true);if(k>=4){S.tot.red=(S.tot.red||0)+1;if(k===5)S.tot.red5=(S.tot.red5||0)+1;G.won1=S.rd!==today()?'r':'w';S.rd=today();grant(G.won1,'Code Red cleared')}gain(k===5?40:0);save();sound(k>=3?'grave':'defeat')}
  if(at()[0]==='e'&&!G.done)finish();
  draw();
}
const next=()=>{if(!G)return;FXC.ps=[];if(G.mode==='cards'){roll();const f=G.cap&&G.cnt>=G.cap;if(f&&!G.capd){G.capd=1;sessionBonus()}G.steps=[['c',f?null:pick()]]}else G.i++;step()};
function finish(){
  G.done=true;const[ok,n]=tally(false);
  if(n){S.tot.rounds++;if(G.mode==='mix'&&ok===n&&n>=5)S.tot.sweep=(S.tot.sweep||0)+1;if(G.mode==='sprint')S.best.sprint=Math.max(S.best.sprint,ok);
    endBonus(ok,n);save();if(ok/n>=.6){confetti();sound('win')}catEnd(ok,n);setTimeout(ceremony,1100)}
}
function close(){if(D)leave();G=null;clearInterval(clock);clearInterval(sclk);$('ses').hidden=true;$('red').classList.remove('on');$('veil').style.background='';show();music();ceremony()}
function hud(){
  const m=G.mode,[k]=at(),rd=red(),dots=h=>`<div class="dots">${G.steps.map(([a,id],i)=>a==='b'||a==='r'||a==='x'||isH(id)!==h?'':`<i class="${a} ${a==='q'&&id in G.res?G.res[id]?'ok':'no':a==='c'&&i<G.i?'ok':i===G.i?'now':''}"></i>`).join('')}</div>`;
  const mid=m==='cards'?`<b style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${deckName(S.sub)}</b><span class="mut" style="white-space:nowrap">${pool().filter(isDue).length} due, ${Math.max(0,Math.min(S.lim-S.newDone,pool().filter(c=>!S.c[c.id]).length))} new</span>`
    :rd?`<b class="crn">Code Red</b>${dots(true)}${k==='q'&&G.pick===null?'<span class="tm" id="tm"></span>':''}`
    :m==='sprint'?'<div class="trk" style="flex:1"><u id="left" style="transition:none"></u></div>'
    :dots(false);
  return`<div class="hud glass"><button data-a="close" aria-label="Close">${ico(I.x)}</button>${mid}${m==='cards'?`<button data-a="undo" aria-label="Undo last card" ${S.hist.length?'':'disabled style="opacity:.4"'}>${ico(I.undo)}</button>`:rd&&k==='q'&&G.pick===null?'':`<span class="pill" id="combo">${k==='q'&&G.combo>1?G.combo+'x combo':'+'+G.xp+' XP'}</span>`}</div>`;
}
const LET='ABCD';
function draw(){
  if(!G)return;clearInterval(clock);calm_();
  const el=$('ses'),[k,id]=at();el.hidden=false;el.classList.remove('sup');for(const v of['play','cards','news','store','me','setup'])$(v).hidden=true;$('tabs').hidden=true;
  const arena=k!=='c';el.classList.toggle('dark',arena);const rd=red();el.classList.toggle('boss',rd);$('red').classList.toggle('on',rd);
  $('veil').style.background=arena?'linear-gradient(rgba(16,6,34,.25),rgba(16,6,34,.62))':'light-dark(rgba(255,255,255,.3),rgba(10,6,20,.55))';
  if(G.mode==='super'){scene(artOf('All',wkNo()));el.classList.add('dark','sup');$('veil').style.background='rgba(12,8,24,.8)';sview();music();return}
  if(id)scene(sceneOf(id));
  if(k==='c')el.innerHTML=hud()+cardView(id);
  if(k==='r')el.innerHTML=hud()+`<div class="glass end offer"><svg class="ecg" viewBox="0 0 300 60" aria-hidden="true"><path pathLength="1" d="M0 34h70l8-8 8 8h14l6 8 10-40 11 54 7-22h22l10-12 12 12h122"/></svg><h2 class="res">Code Red</h2><p>5 very hard questions have come in. 60 seconds each. <b>Double XP.</b> Get 4 right to win a crate with a chance of a Mythic skin.</p><p class="mut">Your round waits for you.</p><button class="go" data-a="red">Take Code Red</button><button class="soft" data-a="calm">Continue my round</button></div>`;
  else if(k==='x'){const[a,n]=tally(true);el.innerHTML=hud()+`<div class="glass end"><h2>${a>=3?'Code Red cleared':'Code Red won this time'}</h2><div><div class="big">${a}/${n}</div>right answers</div><div><span class="pill">+${G.xp-G.xp0} XP, doubled</span></div>${a>=4?`<p>You won a <b>${BOX[G.won1||'r'].n}</b>. Open it when your round ends.</p>`:'<p class="mut">4 right wins a Code Red crate.</p>'}<button class="go" data-a="back">Back to my round</button></div>`}
  else if(k==='b')el.innerHTML=hud()+`<div class="glass end"><h2 style="font-size:38px">Quiz time</h2><p>The same ${G.steps.filter(s=>s[0]==='c').length} facts, now as questions in a new order. Every answer in a row builds your combo.</p><button class="go" data-a="next">Bring it on</button></div>`;
  if(k==='q')el.innerHTML=hud()+quizView(QM.get(id));
  if(k==='e')el.innerHTML=endView();
  if(G.mode==='sprint'&&k==='q'){tickClock();clock=setInterval(tickClock,200)}
  if(rd&&k==='q'&&G.pick===null){bossClock();clock=setInterval(bossClock,200)}
  music();
}
function bossClock(){if(document.hidden)return;const s=Math.max(0,Math.ceil((G.end-Date.now())/1e3)),e=$('tm');if(s===G.sec)return;G.sec=s;if(e){e.textContent=s;e.classList.toggle('hot',s<=10)}if(s<=10&&s>0){sound('heart');buzz('beat')}if(!s)answer(-1)}
function tickClock(){const l=G.end-Date.now(),e=$('left');if(e)e.style.width=Math.max(0,l/900)+'%';if(l<=0&&!document.hidden){clearInterval(clock);G.i=G.steps.length;step()}}
function cardView(id){
  if(!id&&G.capd)return`<div class="glass end"><h2>Session done</h2><div><div class="big">${G.cnt}</div>cards reviewed</div><div><span class="pill">+${G.xp} XP</span></div><button class="go" data-a="more">Keep going</button><button class="soft" data-a="close">Finish</button></div>`;
  if(!id)return`<div class="glass end"><h2>Done for today</h2><p>Nothing is due in ${deckName(S.sub)}. Play a round, or try another deck.</p><button class="go" data-a="close">Choose another deck</button></div>`;
  const c=CM.get(id);
  return`<div class="fcard" id="fc" ${G.shown?'':'role="button" tabindex="0" aria-label="Show answer"'}><div class="pic" style='background-image:${pic(sceneOf(id))}'><span>${c.s}</span></div><div class="face">${G.shown?`<div><p class="was">${c.f}</p><div class="a">${c.b}</div></div>`:`<div class="q">${c.f}</div>`}</div><div class="hint">${G.shown?'Swipe left for Again, right for Good':'Say it in your head, then tap to flip'}</div><div class="stamp l">Again</div><div class="stamp r">Good</div></div>`
    +(G.shown?`<div class="rate">${['Again','Hard','Good','Easy'].map((n,g)=>`<button class="r${g}" data-g="${g}">${n}<small>${lbl(ivl(id,g).d)}</small></button>`).join('')}</div>`:'<button class="go" data-a="flip" style="min-height:60px">Show answer</button>');
}
function flip(){
  if(!G||at()[0]!=='c'||!at()[1]||G.shown)return;G.shown=true;sound('flip');buzz('tap');
  const a=$('fc');if(still.matches||!a.animate){draw();return}
  a.animate([{transform:'perspective(1200px) rotateY(0)'},{transform:'perspective(1200px) rotateY(90deg)'}],{duration:130,easing:'ease-in',fill:'forwards'}).onfinish=()=>{if(!G||!$('fc')||!G.shown)return;draw();$('fc').animate([{transform:'perspective(1200px) rotateY(-90deg)'},{transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.9,.3,1)'})};
}
function rate(g){
  const id=at()[1];if(!G||at()[0]!=='c'||!id||!G.shown)return;
  roll();const prev=S.c[id]?{...S.c[id]}:null,wasNew=!prev,r=ivl(id,g),d=today();
  S.c[id]={iv:r.iv,ef:r.ef,due:d+r.d};if(wasNew)S.newDone++;S.log[d]=(S.log[d]||0)+1;
  if(G.mode==='cards'){G.cnt=(G.cnt||0)+1;if(g===0&&!again.includes(id))again.push(id)}else G.rated[id]=g;
  S.hist.push({id,prev,wasNew,d});if(S.hist.length>30)S.hist.shift();
  buzz('tap');gain(2);save();next();
}
function undo(){
  const h=S.hist.pop();if(!h)return;
  if(h.prev)S.c[h.id]=h.prev;else delete S.c[h.id];
  if(h.wasNew&&(h.d===undefined||h.d===today()))S.newDone=Math.max(0,S.newDone-1);
  if(h.d&&S.log[h.d]){S.log[h.d]--;S.xp=Math.max(0,S.xp-2)}
  again=again.filter(x=>x!==h.id);if(G.cnt)G.cnt--;save();G.steps=[['c',CM.has(h.id)?h.id:pick()]];step();
}
// SRC: question id -> see src.js
function source(id){const r=SRC[id];return r?`<a class="src" href="https://pubmed.ncbi.nlm.nih.gov/${r[0]}/" target="_blank" rel="noopener">Read more: ${r[1]}<small>${r[3]||'StatPearls'}, ${r[2]}. PMID ${r[0]}</small></a>`:''}
function figure(id){const f=FIG[id];return`<button class="fig" data-f="${id}" aria-label="Enlarge picture: ${f[0]}"><img src="fig/${id}.jpg" alt="" width="84" height="84" onerror="this.parentElement.remove()">${ico('M9 4H4v5M15 20h5v-5M4 4l6 6M20 20l-6-6')}</button>`}
function zoom(id){const f=FIG[id];sheet(`<img class="full" src="fig/${id}.jpg" width="${f[6]}" height="${f[7]}" alt="${f[0]}"><h3>${f[0]}</h3><p class="mut">${f[1]}, ${f[2]}, ${f[3]}. <a href="https://pmc.ncbi.nlm.nih.gov/articles/${f[4]}/" target="_blank" rel="noopener">Open the article</a>. Resized, used under <a href="https://creativecommons.org/${f[5]}/" target="_blank" rel="noopener">${f[5][0]==='l'?'CC BY '+f[5].slice(12):'CC0'}</a>.</p><button class="soft" data-a="hide">Close</button>`)}
function quizView(q){
  const p=G.pick;
  return`<div class="arena"><div class="qq glass" ${p===null?'':'style="animation:none"'}>${lvOf(q)===null?'':`<small class="lv l${lvOf(q)}">${LV[lvOf(q)]}</small>`}${q.q}</div>${G.order.map((o,i)=>`<label class="opt ${p===null?'':o===0?'ok':o===p?'no':'off'}"><input type="checkbox" switch data-o="${o}" ${p===null?'':'disabled'}><i>${p!==null&&o===0?'✓':p===o?'✕':LET[i]}</i><span>${q.o[o]}</span></label>`).join('')}</div>`
    +(p===null?'':`<div class="glass why" role="status"><h3>${p<0?'Time is up. ':''}${p===0?['Correct','Nailed it','Spot on'][G.i%3]:'Answer: '+q.o[0]}</h3>${FIG[q.id]?`<div class="wy"><p>${q.w}</p>${figure(q.id)}</div>`:`<p>${q.w}</p>`}${source(q.id)}${q.u?`<p class="mut sm">Made from your card.</p><button class="soft" data-nq="${q.id}">Bad question? Remove it</button>`:''}<button class="go" data-a="next">Continue</button></div>`);
}
function mark(id,ok){
  const t=today(),x=S.q[id]||{n:0,ok:0,box:0},rep=x.d===t;x.n++;if(ok)x.d=t;if(ok){x.ok++;x.box=Math.min(5,x.box+1);x.due=t+[1,3,7,16,35][x.box-1]}else{x.box=0;x.due=t}S.q[id]=x;
  S.qlog[t]=(S.qlog[t]||0)+1;S.tot.ans++;if(ok)S.tot.ok++;if(ok&&!rep)evPoint();return rep; // true if it was already answered right today, which earns only 2 XP
}
function answer(o){
  const id=at()[1];if(!G||at()[0]!=='q'||G.pick!==null)return;
  roll();G.pick=o;const ok=o===0;G.res[id]=ok;const rep=mark(id,ok);if(!rep&&!isH(id))G.fr=(G.fr||0)+1;
  G.combo=ok?G.combo+1:0;G.top=Math.max(G.top,G.combo);S.best.combo=Math.max(S.best.combo,G.combo);
  const rd=red(),pts=ok?rep?2:(G.mode==='sprint'?8:10+Math.min(G.combo-1,5)*2)*(rd?2:1):0;
  gain(pts);save();draw();const skinned=ok&&okFx(document.querySelector('.opt.ok'),G.combo);if(!skinned){buzz(ok?'ok':rd?'crash':'no');sound(ok?rd?'grave':'ok':rd?'crash':'no',G.combo-1)}if(ok)fly('+'+pts);else jolt();
  document.querySelector('.opt.ok')?.scrollIntoView({block:'nearest'});catAns(id,ok);
}
function endView(){
  const all=Object.entries(G.res),r=all.filter(x=>!isH(x[0])),[hk,hn]=tally(true),ok=r.filter(x=>x[1]).length,bad=all.filter(x=>!x[1]),won=r.filter(([i,v])=>v&&G.rated[i]<2).length;
  return`<div class="glass end"><h2>${!r.length?'Time is up':ok===r.length?'Perfect round':ok/r.length>=.6?'Strong round':'Good practice'}</h2><div><div class="big">${ok}/${r.length}</div>right answers</div><div class="line" style="justify-content:center;flex-wrap:wrap"><span class="pill">+${G.xp} XP</span>${hn?`<span class="pill redp">Code Red ${hk}/${hn}</span>`:''}<span class="pill">Best combo ${G.top}x</span><span class="pill">${streak()}-day streak</span></div>${won?`<p>You rated ${won} of these Again or Hard on the cards, then got ${won===1?'it':'them'} right.</p>`:''}${bad.length?`<ul>${bad.map(([i])=>`<li><b>${QM.get(i).o[0]}</b><br><span class="mut">${QM.get(i).q}</span></li>`).join('')}</ul><p class="mut">These come back in your next rounds.</p>`:''}${lootBtn((G.loot||[]).filter((k,i,a)=>S.cr[k]>0&&a.indexOf(k)===i))}<button class="go" data-play="${G.mode==='fix'&&!missed().length?'mix':G.mode}">Play again</button><button class="soft" data-a="close">Done</button></div>`;
}

/* tabs */
let view='play';
function show(){calm_();
  const h={study:'play',subjects:'cards',progress:'me'}[location.hash.slice(1)]||location.hash.slice(1),v=['play','cards','news','store','me','setup'].includes(h)?h:'play',moved=v!==view||$(v).hidden;view=v;
  if(G||D)return;
  for(const x of['play','cards','news','store','me','setup'])$(x).hidden=x!==v;$('tabs').hidden=false;
  if(moved){$(v).classList.remove('in');void $(v).offsetWidth;$(v).classList.add('in')}
  document.querySelectorAll('#tabs a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  ({play:home,cards:decks,news:newsTab,store,me,setup:setv})[v]();
}
function home(){
  const l=level(),t=today(),n=did(t),m=missed().length,v=topicArt(),seen=bank().filter(q=>S.q[q.id]).length;scene(v);
  $('chip').innerHTML=`${pfC(pfMine()).replace('<canvas','<canvas data-me="1"')}${holds(S.wear)?slot(S.wear):''}<span class="nm">${esc(pfNick()||'Add name')}</span>`;$('chip').setAttribute('aria-label',`${esc(pfNick()||'No name yet')}. Level ${l.l}, ${rank(l.l)}. Profile and pictures`);const L=Object.keys(BOX).filter(k=>S.cr[k]>0).flatMap(k=>Array(S.cr[k]).fill(k));$('loot').hidden=!L.length;$('loot').innerHTML=lootBtn(L);$('evs').innerHTML=live().map(banner).join('');$('hero').style.backgroundImage=pic(v);
  $('heroT').textContent=`${seen} of ${bank().length} questions tried`;
  $('topic').innerHTML=`<span>${deckName(S.topic)}</span><span class="mut">Change</span>`;
  $('modes').innerHTML=[['quiz',I.list,'Quiz','10 questions'],['sprint',I.clock,'Sprint',S.best.sprint?'Best: '+S.best.sprint+' right':'90 seconds'],['fix',I.fix,'Mistakes',m?m+' to fix':'None yet']].map(([k,i,a,b])=>`<button class="glass" data-play="${k}">${ico(i)}<span>${a}<small>${b}</small></span></button>`).join('');
  const nm=nextMedal();$('next').hidden=!nm;if(nm){const p=[...MEDAL].reverse().find(m=>m.xp<nm.xp)?.xp||0;$('next').dataset.b=nm.k;$('next').innerHTML=`${slot(nm.k)}<span><b>${nm.xp-S.xp} XP to ${nm.n}</b><span class="trk"><u style="width:${Math.max(4,(S.xp-p)/(nm.xp-p)*100)}%"></u></span></span>`}
  supTile();$('lbt').innerHTML=lbTile();$('duelS').textContent=S.duel.w?S.duel.w+(S.duel.w===1?' win':' wins')+' so far':'Live rival or the computer';fill();
  const d=new Date(),wk=(d.getDay()+6)%7;
  $('today').innerHTML=`<div class="line"><h3>${n>=GOAL?'Daily goal done':'Daily goal'}</h3><b>${n} of ${GOAL}</b></div><div class="trk"><u style="width:${Math.min(100,n/GOAL*100)}%"></u></div><div class="line"><h3>${streak()}-day streak</h3><span class="mut">${n?'Safe for today':'One card or question keeps it'}</span></div><p class="mut">${S.goalDay===t?`Today's crate is yours. `:'Finish the goal for a Ward crate. '}${(x=>`Golden crate at ${x} days.`)((Math.floor((streak()+(S.goalDay===t?0:-1))/7)+1)*7)}</p><div class="week">${[...'MTWTFSS'].map((x,i)=>{const k=t-wk+i,y=did(k)>0;return`<span>${x}<i class="${y?'y':''} ${i===wk?'t':''}">${y?ico(I.ok):''}</i></span>`}).join('')}</div>`;
}
function decks(){
  scene(artOf('All',today()));const q=$('find').value.trim().toLowerCase();$('decks').hidden=!!q;
  if(q){const m=CARDS.filter(c=>(c.s+' '+c.f+' '+c.b).replace(/<[^>]+>/g,' ').toLowerCase().includes(q));
    $('hits').innerHTML=`<p class="mut" style="margin-bottom:10px">${m.length?m.length+(m.length===1?' card':' cards')+(m.length>60?', first 60 shown':''):'No cards match. Try a shorter word.'}</p>`+(m.length?`<div class="glass">${m.slice(0,60).map(c=>`<article><span class="mut">${c.s}</span><br><b>${c.f}</b><div>${c.b}</div></article>`).join('')}</div>`:'');return}
  $('hits').innerHTML='';
  $('decks').innerHTML=subs.map(s=>{const p=pool(s),n=p.filter(c=>S.c[c.id]).length,d=p.filter(isDue).length;
    return`<button data-s="${s}" style='background-image:${pic(artOf(s))}'><span>${deckName(s)}<small>${n} of ${p.length} learned${d?`, ${d} due`:''}</small></span></button>`}).join('');
}
function me(){
  scene(topicArt());const l=level(),t=today(),all=CARDS.filter(c=>S.c[c.id]);
  $('lvl').innerHTML=`<div class="line"><div><h2>Level ${l.l}</h2><span class="mut">${rank(l.l)}</span></div><b>${l.n-l.x} XP to level ${l.l+1}</b></div><div class="trk"><u style="width:${l.x/l.n*100}%"></u></div>`;
  $('figs').innerHTML=[[streak(),'day streak'],[S.tot.ans?Math.round(S.tot.ok/S.tot.ans*100)+'%':'–',`right of ${S.tot.ans} answered`],[S.best.combo+'x','best combo'],[all.length,`of ${CARDS.length} cards learned`]].map(([a,b])=>`<div class="glass"><b class="big">${a}</b>${b}</div>`).join('');
  const tile=(k,n,h)=>`<button data-b="${k}" class="${holds(k)?'y':''}">${slot(k)}${n}<small>${holds(k)?S.wear===k?'Wearing':'Earned':S.bad.includes(k)?'Traded':h}</small></button>`,isM=k=>medal(k).my;
  $('myb').innerHTML=MEDAL.filter(m=>m.my).map(m=>tile(m.k,m.n,m.xp.toLocaleString('en-IN')+' XP')).join('')+BADGE.filter(b=>isM(b[0])).map(([k,n,h])=>tile(k,n,h)).join('');const em=S.bad.filter(k=>k.startsWith('ev:')&&medal(k)).map(k=>tile(k,medal(k).n,'')).join('');$('evm').hidden=!em;$('evm').innerHTML=em;$('xpb').innerHTML=MEDAL.filter(m=>!m.my).map(m=>tile(m.k,m.n,m.xp.toLocaleString('en-IN')+' XP')).join('');$('bads').innerHTML=BADGE.filter(b=>!isM(b[0])).map(([k,n,h])=>tile(k,n,h)).join('');fill();
  const days=[...Array(7)].map((_,i)=>all.filter(c=>i?S.c[c.id].due===t+i:S.c[c.id].due<=t).length),mx=Math.max(1,...days);
  $('ahead').innerHTML=days.map((n,i)=>{const d=new Date();d.setDate(d.getDate()+i);return`<div class="bar"><span>${i?i===1?'Tomorrow':d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric'}):'Today'}</span><u style="width:${n/mx*100}%"></u><span>${n}</span></div>`}).join('');
  $('lim').value=S.lim;$('snd').checked=S.snd;$('hap').checked=S.hap;$('mus').checked=S.mus;bgSet();$('vol').value=S.mus?S.vol*100:0;$('sfx').value=S.snd?S.sfx*100:0;$('hsB').innerHTML=hseg();kmodes();
}

/* sheets and backup */
const sheet=h=>{$('sheetB').innerHTML=h;$('sheet').style.transform='';if(!$('sheet').open)$('sheet').showModal();$('sheet').scrollTop=0};
let incoming=null;
function parse(txt){
  const o=JSON.parse(txt),num=x=>Number.isFinite(x)&&x>=0,out=fresh();if(!o||typeof o.c!=='object'||!o.c)throw 0;
  for(const c of CARDS){const x=o.c[c.id];if(x&&[x.iv,x.ef,x.due].every(num))out.c[c.id]={iv:x.iv,ef:x.ef,due:x.due}}
  for(const f of['c','q'])for(const[k,x]of Object.entries(o[f]||{}))if(/^u[0-9a-z]{4,20}$/.test(k)&&x&&(f==='c'?[x.iv,x.ef,x.due]:[x.n,x.ok,x.box,x.due]).every(num))out[f][k]=f==='c'?{iv:x.iv,ef:x.ef,due:x.due}:{n:x.n,ok:x.ok,box:Math.min(5,Math.floor(x.box)),due:x.due};
  if(o.mine===0)out.mine=0;if(Array.isArray(o.noq))out.noq=o.noq.filter(k=>/^u[0-9a-z]{4,20}$/.test(k)).slice(0,2e3);
  for(const q of QM.values()){const x=o.q?.[q.id];if(x&&[x.n,x.ok,x.box,x.due].every(num))out.q[q.id]={n:x.n,ok:x.ok,box:Math.min(5,Math.floor(x.box)),due:x.due}}
  for(const f of['log','qlog'])for(const[k,v]of Object.entries(o[f]||{}))if(num(+k)&&num(v))out[f][k]=v;
  for(const k of['ans','ok','rounds','sweep','red','red5'])if(num(o.tot?.[k]))out.tot[k]=o.tot[k];
  for(const k of['combo','sprint'])if(num(o.best?.[k]))out.best[k]=o.best[k];
  for(const k of['day','newDone','goalDay'])if(num(o[k]))out[k]=o[k];
  for(const[k,v]of Object.entries(o.xl||{}))if(/^\d{5}$/.test(k)&&num(v))out.xl[k]=Math.min(1e5,v);if(Array.isArray(o.lbc))out.lbc=o.lbc.filter(x=>/^[dwm]\d{4}-\d\d-\d\d$/.test(x)).slice(-60);
  if(num(o.xp))out.xp=Math.min(1e7,o.xp);if(num(o.lim))out.lim=Math.min(200,o.lim);
  for(const k of EB.keys()){const x=o.ev?.[k];if(x&&num(x.p)&&num(x.n)&&num(x.d))out.ev[k]={p:x.p,n:x.n,d:x.d,...(num(x.t)?{t:x.t}:{})}}
  out.bad=[...MEDAL.map(m=>m.k),...BADGE.map(b=>b[0]),...[...EB.keys()].map(k=>'ev:'+k)].filter(k=>Array.isArray(o.bad)&&o.bad.includes(k));for(const k of out.bad)if(num(o.got?.[k]))out.got[k]=o.got[k];for(const k of['w','l','d','run','live'])if(num(o.duel?.[k]))out.duel[k]=o.duel[k];out.nick=typeof o.nick==='string'?o.nick.slice(0,14):'';for(const k of['spent','cred','ap','ad','an','rd'])if(num(o[k]))out[k]=Math.min(1e7,o[k]);for(const k in BOX){out.cr[k]=num(o.cr?.[k])?Math.min(999,Math.floor(o.cr[k])):0;if(num(o.pity?.[k]))out.pity[k]=Math.floor(o.pity[k])}
  if(o.pm&&typeof o.pm.k==='string'&&/^[\d.]{3,40}$/.test(o.pm.k)){out.pm={k:o.pm.k};if(UID.test(o.pm.id))out.pm.id=o.pm.id;if(typeof o.pm.w==='string')out.pm.w=o.pm.w.slice(0,14)}if(o.pd)out.pd=1;if(Array.isArray(o.fl))out.fl=o.fl.filter(x=>UID.test(x)).slice(-200);if(pfSpec(o.pf)||o.pf==='me'&&out.pm)out.pf=o.pf;if(num(o.nw))out.nw=o.nw;const list=x=>Array.isArray(x)?x:[];out.own=ITEMS.map(i=>i.id).filter(i=>list(o.own).includes(i));out.sold=out.bad.filter(k=>list(o.sold).includes(k)&&worth(k));out.wear=out.bad.includes(o.wear)?o.wear:'';for(const c in CAT)if(out.own.includes(o.eq?.[c]))out.eq[c]=o.eq[c];
  exParse(o,out);out.snd=S.snd;out.hap=S.hap;out.mus=S.mus;out.vol=S.vol;out.sfx=S.sfx;out.hs=S.hs;out.dr=S.dr;out.rs=S.rs;out.kt=S.kt;for(const k of['lr','sb'])if(num(o[k]))out[k]=o[k];return out;
}
const act={calm(){if(moving)return;G.steps.splice(G.i,1);step()},red:takeRed,back(){go(0,next)},close,next,undo,flip,
  hide:()=>$('sheet').close(),
  async copy(){const{hist,sub,topic,snd,hap,...d}=S,s=JSON.stringify(d);try{await navigator.clipboard.writeText(s);toast('Backup code copied');$('sheet').close()}catch(e){$('code').value=s;$('code').select();$('msg').textContent='Copying was blocked. Select the code in the box and copy it.'}},
  restore(){try{incoming=parse($('code').value)}catch(e){$('msg').textContent='That code could not be read. Copy the whole code and paste it again.';return}
    sheet(`<h2>Replace progress here?</h2><p>The code holds ${Object.keys(incoming.c).length} learned cards and ${incoming.xp} XP. It replaces what is on this device.</p><button class="go" data-a="put">Replace</button><button class="soft" data-a="hide">Cancel</button>`)},
  put(){S=incoming;roll();won=[];award();won=[];save();dress();$('sheet').close();show();toast('Progress restored')},
  wipe(){S={...fresh(),lim:S.lim,snd:S.snd,hap:S.hap,mus:S.mus,vol:S.vol,sfx:S.sfx,hs:S.hs,kt:S.kt,dr:S.dr,rs:S.rs,day:today()};save();dress();$('sheet').close();show();toast('Progress erased')}};
document.addEventListener('click',e=>{
  if(e.target===$('sheet')){$('sheet').close();return}
  const t=e.target.closest('button,#tabs a,#fc');if(!t)return;
  if(t.id==='fc'){if(!drag.moved)flip();return}
  if(!t.dataset.g&&t.dataset.a!=='flip')buzz('tap');
  if(t.dataset.h){S.hap=+t.dataset.h>0;S.hs=+t.dataset.h||S.hs;save();buzz('no');if($('hsS'))$('hsS').innerHTML=hseg();$('hsB').innerHTML=hseg();$('hap').checked=S.hap}
  else if(t.dataset.r){const[k,v]=t.dataset.r.split(':');S.dr[k]=+v;save();t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t))}
  else if(t.dataset.a)act[t.dataset.a]();
  else if(t.dataset.f)zoom(t.dataset.f);
  else if(t.dataset.b)inspect(t.dataset.b);
  else if(t.dataset.g)rate(+t.dataset.g);
  else if(t.dataset.play==='quiz'&&!G)quizSheet();
  else if(t.dataset.play)play(t.dataset.play);
  else if(t.dataset.t){S.topic=t.dataset.t;save();$('sheet').close();home()}
  else if(t.id==='topic')sheet('<h2>Choose a topic</h2><div class="tiles">'+topics.map(s=>{const b=QS.filter(q=>inT(q,s));return`<button data-t="${s}" aria-pressed="${s===S.topic}" style='background-image:${pic(artOf(s))}'><span>${deckName(s)}<small>${b.filter(q=>S.q[q.id]).length} of ${b.length} tried</small></span></button>`}).join('')+'</div>')
  else if(t.dataset.s)reviewSheet(t.dataset.s)
  else if(t.id==='backup')sheet('<h2>Back up progress</h2><p>Copy your code and keep it in Notes. Paste it here on any device to pick up where you left off.</p><button class="go" data-a="copy">Copy backup code</button><textarea id="code" rows="3" placeholder="Paste a backup code" aria-label="Backup code"></textarea><button class="soft" data-a="restore">Restore from code</button><p id="msg" class="mut" role="status"></p>');
  else if(t.id==='reset')sheet('<h2>Erase all progress?</h2><p>This removes your cards, XP, streak, duel record, medals, crates and skins from this device. It cannot be undone.</p><button class="r0" style="color:#fff;min-height:56px" data-a="wipe">Erase progress</button><button class="soft" data-a="hide">Cancel</button>');
});
document.addEventListener('change',e=>{
  const t=e.target;if(t.dataset.o){hitFx(0,t.parentElement);(D?strike:answer)(+t.dataset.o)}
  else if(t.id==='snd'){S.snd=t.checked;save();$('sfx').value=S.snd?S.sfx*100:0;sound('ok')}
  else if(t.id==='hap'){S.hap=t.checked;save();$('hsB').innerHTML=hseg();buzz('ok')}
  else if(t.id==='mus'){S.mus=t.checked;save();$('vol').value=S.mus?S.vol*100:0;preview()}
  else if(t.dataset.v==='vol'){S.mus=+t.value>0;if(S.mus)S.vol=t.value/100;save();$('mus').checked=S.mus;level_();preview()}
  else if(t.dataset.v==='sfx'){S.snd=+t.value>0;if(S.snd)S.sfx=t.value/100;save();$('snd').checked=S.snd;sound('hit')}
  else if(t.id==='dtop'){S.topic=t.value;save()}
  else if(t.id==='lim'){S.lim=Math.max(0,Math.min(200,Math.round(+t.value)||0));t.value=S.lim;save()}
});
$('find').addEventListener('input',decks);
document.addEventListener('keydown',e=>{
  if($('med').open||$('sheet').open||$('box').open)return;
  if(D?.phase==='q'&&!e.repeat){const i='1234'.indexOf(e.key);if(i>=0)strike(D.order[i]);return}
  if(!G||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  const k=at()[0],n='1234'.indexOf(e.key),a='abcd'.indexOf(e.key.toLowerCase()),on=e.target.closest('button,label');
  if(e.key==='Escape')close();
  else if(k==='c'&&G.shown&&n>=0)rate(n);
  else if(k==='q'&&G.pick===null&&(n>=0||a>=0))answer(G.order[n>=0?n:a]);
  else if((e.key===' '||e.key==='Enter')&&!on){e.preventDefault();if(k==='c')flip();else if(k==='b'||k==='x'||(k==='q'&&G.pick!==null))k==='x'?act.back():next()}
});
/* swipe a flipped card; drag a sheet down */
const drag={on:0,moved:false};
document.addEventListener('pointerdown',e=>{
  drag.moved=false;const f=e.target.closest('#fc'),s=e.target.closest('#grab');
  if(f&&G?.shown)Object.assign(drag,{on:1,x:e.clientX,y:e.clientY,d:0});else if(s){Object.assign(drag,{on:2,y:e.clientY,d:0});s.setPointerCapture(e.pointerId)}
});
document.addEventListener('pointermove',e=>{
  if(drag.on===1&&$('fc')){drag.d=e.clientX-drag.x;if(Math.abs(drag.d)>8)drag.moved=true;$('fc').style.transform=`translateX(${drag.d}px) rotate(${drag.d/22}deg)`;const a=Math.min(1,Math.abs(drag.d)/90);document.querySelector('.stamp.l').style.opacity=drag.d<0?a:0;document.querySelector('.stamp.r').style.opacity=drag.d>0?a:0}
  if(drag.on===2){drag.d=Math.max(0,e.clientY-drag.y);$('sheet').style.transform=`translateY(${drag.d}px)`}
});
const drop=e=>{
  const o=drag.on,d=drag.d;drag.on=0;
  if(o===1&&$('fc')){if(e.type==='pointerup'&&Math.abs(d)>90)rate(d<0?0:2);else{springBack($('fc'),d);document.querySelectorAll('.stamp').forEach(s=>s.style.opacity=0)}}
  if(o===2){if(d>90)$('sheet').close();$('sheet').style.transform=''}
};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
addEventListener('hashchange',()=>{if(G||D)close();else show()});
document.addEventListener('visibilitychange',()=>{ // the sprint clock pauses while the app is in the background
  if(document.hidden)hid=Date.now();else{if((G?.mode==='sprint'||red())&&hid)G.end+=Date.now()-hid;hid=0;if(!G&&!D)show()}
});
