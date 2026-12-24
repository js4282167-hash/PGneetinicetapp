/* skins, crates, store. XP is spent from a balance; levels and medals always count everything ever earned */
const RAR=['Common','Rare','Epic','Legendary','Mythic'],RCOL=['#c3cede','#4aa8ff','#b870ff','#ffb52e','#ff3b52'],DUP=[100,200,500,1200,3000];
const CAT={cat:'Kittens',hit:'Answer effects',card:'Flashcards',track:'Music',arena:'Duel arenas',title:'Duel titles'},STD={cat:'Billu',hit:'Classic',card:'Classic',track:'Subject themes',arena:'Blue and red',title:'No title'};
const ITEMS=[ // id, kind, rarity, name, description, effect or tune
['bub','hit',0,'Bubbles','A soft pop of soap bubbles.'],['star','hit',0,'Paper stars','A handful of stars, thrown.'],['rip','hit',1,'Ripple','Your tap spreads like water.'],['leaf','hit',1,'Autumn','A gust full of leaves.'],['volt','hit',2,'Voltage','Forked lightning from your fingertip.'],['ice','hit',2,'Frostbite','The answer shatters into ice.'],['fire','hit',3,'Phoenix','Burning wings open behind the answer.'],['gold','hit',3,'Midas','Everything you get right turns to gold.'],['asys','hit',4,'Asystole','The room goes dark. One heartbeat. Three cuts.'],['gen','hit',4,'Genesis','All light falls in, then a universe begins.'],
['note','card',0,'Notebook','Ruled paper and blue ink.'],['mint','card',0,'Fresh mint','Clean and cool.'],['blue','card',0,'Blueprint','Technical drawing paper.'],['chalk','card',1,'Chalkboard','Back row of the anatomy hall.'],['velvet','card',1,'Velvet','Deep plum with a soft sheen.'],['neon','card',2,'Neon night','A glowing sign at 2 am.'],['holo','card',2,'Hologram','Shifts colour as it moves.'],['gild','card',3,'Gilded','Black lacquer edged in gold.'],['obsid','card',3,'Magma','Cooled rock, still glowing inside.'],['aurora','card',4,'Aurora','Northern lights, moving behind the words.'],
['m_rain','track',0,'Rainy library','Soft piano while it rains.'],['m_lofi','track',0,'Lo-fi ward','A lazy beat for long shifts.'],['m_train','track',1,'Night train','Rails, a low drone and a window seat.'],['m_temple','track',1,'Temple dawn','Bells and slow breath.'],['m_synth','track',2,'Synthwave','Warm bass and city lights.'],['m_space','track',2,'Deep space','Far away and very calm.'],['m_raga','track',3,'Monsoon raga','A flute over steady rain.'],['m_celest','track',4,'Celestial','Glass bells over a slow, huge heartbeat.'],
['jungle','arena',1,'Jungle clinic','Moss green against amber.','leaf'],['neonar','arena',1,'Night market','Pink against teal.','star'],['storm','arena',2,'Thunderdome','Lightning when you land a hit.','volt'],['glacier','arena',2,'Glacier','Ice when you land a hit.','ice'],['colos','arena',3,'Colosseum','Gold and marble. Hits rain coins.','gold'],['eclipse','arena',4,'Blood eclipse','A black sun over a red sky. Hits cut the screen.','asys'],
['owl','title',1,'Night owl','For the 3 am crowd.'],['eye','title',1,'Sharp eye','Sees the clue first.'],['resp','title',2,'First responder','Always first to move.'],['unbr','title',3,'The Unbroken','Still standing.'],['cons','title',4,'The Consultant','Everyone waits for your word.']].map(([id,cat,r,n,d,f])=>({id,cat,r,n,d,f}));
const IT=new Map(ITEMS.map(i=>[i.id,i]));
const BOX={ // odds in percent for common to mythic. After `cap` crates without its best rarity, the next one has it
 w:{n:'Ward crate',how:'Finish the daily goal',price:500,odds:[70,25,5,0,0],cap:12,m:[.78,.83,.9],b:[.05,.36,.40],c:[.35,1,.92],st:4,p:'plus'},
 g:{n:'Golden crate',how:'Every 7-day streak',price:1500,odds:[0,62,32,6,0],cap:10,m:[1,.74,.27],b:[.3,.05,.12],w:[.5,.1,.2],c:[1,.78,.28],st:1,tx:12,sp:2,p:'star'},
 a:{n:'Arena crate',how:'Win duels',price:2000,odds:[0,63,28,8,1],cap:25,duel:1,m:[.82,.84,.9],b:[.03,.14,.6],w:[.6,.02,.08],c:[1,.88,.45],st:0,tx:4,p:'crown'},
 r:{n:'Code Red crate',how:'Get 4 of 5 in a Code Red',price:4500,odds:[0,0,74,22,4],cap:15,m:[.34,.27,.3],b:[.10,.015,.03],c:[1,.10,.14],ch:.38,st:0,tx:0,sp:1,p:'pulse',line:1}};
const bal=()=>Math.max(0,Math.floor(S.xp+S.cred-S.spent)),nf=n=>n.toLocaleString('en-IN'),holds=k=>S.bad.includes(k)&&!S.sold.includes(k);
const pool_=(b,r)=>ITEMS.filter(i=>i.r===r&&(BOX[b].ev?i.ev===BOX[b].ev:!i.ev&&(i.cat==='arena'||i.cat==='title')===!!BOX[b].duel));
const best_=b=>BOX[b].odds.reduce((a,x,i)=>x?i:a,0);
function grant(k,why){S.cr[k]=(S.cr[k]||0)+1;(G||D)&&((G||D).loot=[...((G||D).loot||[]),k]);toast(`${BOX[k].n}: ${why}`)}
function draw_(b){ // what is inside: rarity by the odds, then something you do not own yet
  const B=BOX[b],top=best_(b);let r=top,x=Math.random()*100;if((S.pity[b]||0)+1<B.cap)for(let i=0;i<5;i++){if(x<B.odds[i]){r=i;break}x-=B.odds[i]}
  S.pity[b]=r===top?0:(S.pity[b]||0)+1;const all=pool_(b,r),left=all.filter(i=>!S.own.includes(i.id)),it=pick1(left.length?left:all),dup=!left.length;
  if(dup)S.cred+=DUP[r];else S.own.push(it.id);return{it,dup};
}
const lootBtn=l=>l?.length?`<div class="loot">${[...new Set(l)].map(k=>`<button data-o3="${k}" class="crb">${cslot(k)}<span><b>${BOX[k].n}${S.cr[k]>1?` ×${S.cr[k]}`:''}</b>Tap to open</span></button>`).join('')}</div>`:'';
/* skins on */
const eq=c=>{const i=IT.get(S.eq[c]);return i&&i.cat===c&&S.own.includes(i.id)?i.id:'std'};
function dress(){evCss();const b=document.body.dataset;b.hit=eq('hit');b.card=eq('card');b.arena=eq('arena')}
const mid=e=>{const r=e?.getBoundingClientRect();return r?[r.left+r.width/2,Math.max(60,Math.min(innerHeight-40,r.top+r.height/2))]:[innerWidth/2,innerHeight/2]};
let tapAt=null;document.addEventListener('pointerdown',e=>{tapAt=[e.clientX,e.clientY]},true);
function hitFx(big,el,combo=1,k=eq('hit')){if(k==='std')return false;const[x,y]=big||!tapAt?mid(el):tapAt;burst(k,x,y,big,big?.92+Math.min(combo,8)*.05:1);if(big&&(k==='asys'||k==='gen')&&!still.matches)setTimeout(()=>$('ses').animate([0,-9,8,-6,4,0].map((v,i)=>({transform:`translate(${v}px,${i%2*4}px)`})),{duration:380}),k==='gen'?740:840);return true}
function okFx(el,combo){const k=eq('hit');if(!hitFx(1,el,combo))return false;buzz('s_'+k);sfx(k,2**(Math.min(combo-1,9)/12));return true}
function sfx(k,u=1){if(!S.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();SFX[k](u)}catch(e){}}
/* store page */
const tag=r=>`<span class="rar" style="--rc:${RCOL[r]}">${RAR[r]}</span>`;
const cslot=k=>{const u=shots['box'+k];return`<img class="mdl bx" data-k="box${k}" alt="" ${u?`src="${u}"`:''}>`};
function store(){
  scene(artOf('All',today()+3));dress();$('bal').innerHTML=`${nf(bal())} XP`;
  $('evs2').innerHTML=live().map(banner).join('');$('boxes').innerHTML=Object.entries(BOX).filter(([,b])=>!b.ev).map(([k,b])=>{const n=S.cr[k]||0,left=b.cap-(S.pity[k]||0),t=best_(k);
    return`<div class="crate c_${k}">${cslot(k)}<div><h3>${b.n}</h3><p class="mut">${b.how}, or buy one</p></div>${n?`<button class="go" data-o3="${k}">Open${n>1?` (${n})`:''}</button>`:`<button class="go" data-buy="${k}" ${bal()<b.price?'disabled':''}>${nf(b.price)} XP</button>`}<button class="soft" data-odds="${k}">What's inside</button><p class="mut sm">${left<=1?`Next one has a ${RAR[t]} skin`:`${RAR[t]} within ${left} crates`}</p></div>`}).join('');
  $('kroom').innerHTML=`<div class="line"><h2>${BREED[bid()].n}</h2><span class="mut">${TEMPER[BREED[bid()].h]}</span></div>${playroom(bid(),1)}`;
  $('skins').innerHTML=Object.keys(CAT).map(c=>`<div class="line"><h3>${CAT[c]}</h3><span class="mut">${ITEMS.filter(i=>i.cat===c&&S.own.includes(i.id)).length} of ${ITEMS.filter(i=>i.cat===c&&vis(i)).length}</span></div><div class="shelf">${[{id:'std',cat:c,n:STD[c],r:-1},...ITEMS.filter(i=>i.cat===c&&vis(i)).sort((a,b)=>!!b.ev-!!a.ev)].map(tile_).join('')}</div>`).join('');
  $('trade').textContent=`Trade medals for XP (${[...MEDAL.map(m=>m.k),...BADGE.map(b=>b[0])].filter(k=>holds(k)&&worth(k)).length})`;fill();
}
const look=i=>i.cat==='cat'?catLook(i):i.cat==='hit'?`<span class="sw_ hs" data-hit="${i.id}"><span class="opt"><i>A</i></span></span>`:i.cat==='card'?`<span class="sw_" data-card="${i.id}"><span class="fcard mini"><b>Aa</b></span></span>`:i.cat==='track'?`<span class="sw_ tk" style="--rc:${RCOL[i.r]||'#fff'}">${[5,9,14,8,16,11,6].map(h=>`<u style="height:${h*2.6}px"></u>`).join('')}</span>`:i.cat==='arena'?`<span class="sw_ ar" data-arena="${i.id}"><i>VS</i></span>`:`<span class="sw_ ti" style="--rc:${RCOL[i.r]||'#fff'}">${i.id==='std'?'–':i.n}</span>`;
const has=i=>i.id==='std'||S.own.includes(i.id);
const tile_=i=>`<button class="skin ${has(i)?'':'lk'}" data-skin="${i.cat}:${i.id}" style="--rc:${RCOL[i.r]||'#ffffff66'}" ${eq(i.cat)===i.id?'aria-current="true"':''}>${look(i)}<b>${i.n}</b><small>${eq(i.cat)===i.id?'In use':i.r<0?'Standard':RAR[i.r]+(i.y?' '+i.y:'')}</small></button>`;
const demo=i=>i.cat==='cat'?catDemo(i):i.cat==='hit'?`<div data-hit="${i.id}" class="dark demo"><button class="opt" data-try="${i.id}"><i>A</i><span>Tap me</span></button></div>`:i.cat==='card'?`<div class="demo" data-card="${i.id}"><div class="fcard big_"><div class="face"><p class="was">Which nerve is injured in a mid-shaft humerus fracture?</p><div class="a"><b>Radial nerve</b>, causing wrist drop</div></div><div class="hint">Your flashcards look like this</div></div></div>`:i.cat==='track'?`<button class="soft" data-hear="${i.id}">Play a sample</button>`:i.cat==='arena'?`<div class="demo arD" data-arena="${i.id}">${i.id==='std'?'':`<button class="soft" data-try="${i.f}">Land a hit</button>`}<i>VS</i></div>`:`<p class="big" style="color:${RCOL[i.r]||'inherit'}">${i.id==='std'?'No title':i.n}</p>`;
function skin(c,id){const i=id==='std'?{id,cat:c,n:STD[c],r:-1,d:c==='cat'?BREED.std.d_+' Temper: Sassy.':c==='track'?'Each subject plays its own music.':'The look you started with.'}:IT.get(id),on=eq(c)===id,from=id==='std'?'':Object.keys(BOX).filter(b=>BOX[b].odds[i.r]&&pool_(b,i.r).includes(i)).map(b=>BOX[b].n).join(' or ');
  sheet(`<div class="line"><h2>${i.n}</h2>${i.r<0?'':tag(i.r)}</div><p>${i.d}</p>${demo(i)}${has(i)?`<button class="go" data-eq="${c}:${id}" ${on?'disabled':''}>${on?'In use':'Use this'}</button>`:`<p class="mut">Found in: ${from}${i.ev?` crate${isLive(i.ev)?'':', when the event is on'}`:''}</p>`}<button class="soft" data-a="hide">Close</button>`)}
function odds(k){const b=BOX[k],t=best_(k);sheet(`<h2>${b.n}${b.ev?' crate':''}</h2><p>One skin in every crate. You never get one you already own until you have all of that rarity. After that you get XP instead.</p>${b.odds.map((o,r)=>o?`<div class="odd"><div class="line">${tag(r)}<b>${o}%</b></div><p>${pool_(k,r).map(i=>`${S.own.includes(i.id)?'✓ ':''}${i.n}`).join(', ')}</p></div>`:'').join('')}<p class="mut">A ${RAR[t]} skin is guaranteed within ${b.cap} crates. You have opened ${S.pity[k]||0} since the last one.</p><button class="soft" data-a="hide">Close</button>`)}
/* trading medals. Mythics stay yours */
const worth=k=>{const m=medal(k);return!m||m.my?0:m.xp?{x1:40,x2:80,x3:140,x4:220,x5:350,x6:500,x7:750,x8:1000,x9:1500}[k]:[100,200,400][m.g||0]};
function tradeSheet(){const L=[...MEDAL.map(m=>m.k),...BADGE.map(b=>b[0])].filter(k=>S.bad.includes(k)&&worth(k)).sort((a,b)=>S.sold.includes(a)-S.sold.includes(b)||worth(b)-worth(a));
  sheet(`<h2>Trade medals</h2><p>Trading a medal gives you XP to spend. Your level stays the same. You can buy a medal back for twice the price. Mythic medals can't be traded.</p>${L.length?`<div class="trd">${L.map(k=>{const s=S.sold.includes(k);return`<button data-tr="${k}" class="${s?'sold':''}">${slot(k)}<span>${medal(k).n}<small>${s?`Traded. Buy back for ${nf(worth(k)*2)} XP`:`Worth ${nf(worth(k))} XP`}</small></span></button>`}).join('')}</div>`:'<p class="mut">You have no medals to trade yet.</p>'}<button class="soft" data-a="hide">Close</button>`);fill()}
function askTrade(k){const m=medal(k),s=S.sold.includes(k),v=worth(k)*(s?2:1);if(s&&bal()<v){toast('Not enough XP');return}
  sheet(`<h2>${s?`Buy back ${m.n}?`:`Trade ${m.n}?`}</h2>${slot(k)}<p>${s?`This costs ${nf(v)} XP.`:`You get ${nf(v)} XP to spend. The medal leaves your collection.`}</p><button class="go" data-trok="${k}">${s?'Buy back':'Trade it'}</button><button class="soft" data-a="trade">Cancel</button>`);fill()}
function doTrade(k){const s=S.sold.includes(k),v=worth(k);if(!S.bad.includes(k)||!v)return;if(s){if(bal()<v*2)return;S.spent+=v*2;S.sold=S.sold.filter(x=>x!==k)}else{S.cred+=v;S.sold.push(k);if(S.wear===k)S.wear=''}save();sfx('buy');buzz('lock');toast(s?`${medal(k).n} is yours again`:`+${nf(v)} XP to spend`);tradeSheet();store()}
/* opening a crate */
const OB={on:0};
function openBox(k){
  if(!(S.cr[k]>0)||moving)return;if($('sheet').open)$('sheet').close();const x=$('box'),b=BOX[k];Object.assign(OB,{k,hit:0,ch:b.ch||.1,o:0,to:0,y:-3.6,sh:0,t:performance.now(),col:[...b.c],tc:null,done:0,res:null,z:.2});
  $('boxT').innerHTML=`<h2>${b.n}</h2><p class="mut" id="boxH">Tap the crate three times</p><button class="go" data-a="crack">Hit it</button><button class="soft" data-a="shut">Not now</button>`;
  x.className='dark b_'+(b.ev?'ev':k);x.style.setProperty('--rc',`rgb(${b.c.map(v=>Math.round(v*255))})`);if(!x.open)x.showModal();x.querySelector('.go').focus({preventScroll:true});
  if(initGL()&&loadBox(k)){$('bstage').replaceChildren(GL.c)}else $('bstage').innerHTML='<i class="flat"></i>';sound('slam');buzz('slam');cancelAnimationFrame(OB.raf);OB.raf=requestAnimationFrame(boxLoop);
}
function loadBox(k){const b=BOX[k];if(!useP('crate'))return false;const{g,U}=GL,c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,512);x.strokeStyle=x.fillStyle='#fff';x.lineCap=x.lineJoin='round';x.translate(256,b.yr?216:256);x.scale(b.yr?14:17,b.yr?14:17);x.translate(-12,-12);x.lineWidth=2.6;const p=new Path2D(P[b.p]);b.line?x.stroke(p):x.fill(p,'evenodd');if(b.yr){x.setTransform(1,0,0,1,0,0);x.font='900 92px ui-rounded,system-ui,sans-serif';x.textAlign='center';x.fillText(b.yr,256,474)}texUp(c);
  g.uniform3fv(U.A,b.m);g.uniform3fv(U.B,b.b);g.uniform3fv(U.C,b.c);g.uniform3fv(U.W,b.w||b.c);g.uniform4f(U.Q,0,b.ch||.1,b.st,b.sp||0);g.uniform4f(U.X,b.tx||0,b.sn||0,1,0);return true}
function boxLoop(t){
  if(!$('box').open)return;const dt=Math.min(.05,(t-OB.t)/1e3);OB.t=t;const e=(a,b,s)=>a+(b-a)*(1-Math.exp(-s*dt)),b=BOX[OB.k];
  OB.y=e(OB.y,-.45,3.4);OB.z=e(OB.z,1,5);OB.sh*=Math.exp(-5*dt);OB.o=e(OB.o,OB.to,6);OB.ch=e(OB.ch,Math.min(1,(b.ch||.1)+OB.hit*.3),7);if(OB.tc)OB.col=OB.col.map((v,i)=>e(v,OB.tc[i],5));
  if(GL&&!OB.done){const{g,U}=GL,q=Math.sin(t/42)*OB.sh;g.uniform4f(U.Q,OB.o,OB.ch,b.st,b.sp||0);g.uniform3fv(U.C,OB.col);g.uniform4f(U.X,b.tx||0,b.sn||0,t/1e3%600,0);if(!still.matches&&Math.random()<.10+OB.hit*.12)amb(b,$('bstage'));paint(Math.round(Math.min(innerWidth*1.1,innerHeight*.8,560)*Math.min(devicePixelRatio,V.slow?.8:1.5)),OB.y+q*.22+(still.matches?0:Math.sin(t/1500)*.14),.32+q*.08+(still.matches?0:Math.sin(t/1100)*.04));GL.c.style.transform=`translate(${q*9}px,${Math.abs(q)*-7}px) scale(${OB.z+OB.hit*.03})`;if(dt>=.045&&++V.lag>12)V.slow=1}
  OB.raf=requestAnimationFrame(boxLoop);
}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function crack(){
  if(OB.res||OB.hit>2||!$('box').open)return;OB.hit++;OB.sh=.5+OB.hit*.35;const[x,y]=mid($('bstage'));
  const spark=(c,n)=>{if(still.matches)return;KIND._c=(X,Y)=>{fan(n,X,Y,180,720,{t:'spark',s:4,c,life:.7,k:.06});emit({t:'glow',x:X,y:Y,s:150,c,life:.4})};burst('_c',x,y,1)};
  if(OB.hit<3){sfx(OB.hit>1?'crack2':'crack');buzz(OB.hit>1?'crack2':'crack');spark(`rgb(${BOX[OB.k].c.map(v=>Math.round(v*255))})`,OB.hit*16);$('boxH').textContent=OB.hit>1?'One more':'It is moving. Again';return}
  // decided and saved here, so closing the app cannot lose it
  S.cr[OB.k]--;OB.res=draw_(OB.k);save();award();const{it,dup}=OB.res,c=RCOL[it.r],my=it.r===4;$('boxT').innerHTML='<p class="mut" role="status">Opening</p>';$('box').style.setProperty('--rc',c);
  const pop=()=>{if(!$('box').open||!OB.res)return;OB.to=1;OB.tc=rgb(c);spark(c,60);$('box').classList.add('lit')};
  sfx('open'+it.r);buzz(my?'myth':it.r>1?'burst':'crack2');if(my){$('box').classList.add('omen');OB.tc=[.2,0,.02];setTimeout(pop,still.matches?0:900)}else pop();
  setTimeout(()=>showItem(it,dup),still.matches?60:my?2100:1150);
}
function showItem(it,dup){
  if(!$('box').open||!OB.res)return;OB.done=1;const x=$('box'),n=S.cr[OB.k]||0;x.classList.remove('omen');x.classList.add('got','r'+it.r);
  $('bstage').innerHTML=`<div class="prize">${tag(it.r)}${it.cat==='track'?look(it):demo(it)}</div>`;
  $('boxT').innerHTML=`<h2>${it.n}</h2><p>${it.d}</p><p class="mut">${dup?`You have every ${RAR[it.r].toLowerCase()} skin here, so you get ${nf(DUP[it.r])} XP to spend.`:CAT[it.cat]}</p>${dup?'':`<button class="go" data-eq="${it.cat}:${it.id}">Use this</button>`}${n?`<button class="soft" data-o3="${OB.k}">Open another (${n})</button>`:''}<button class="soft" data-a="shut">Done</button>`;
  if(it.r>1)confetti();const f=it.cat==='hit'?it.id:it.cat==='arena'?it.f:null;if(f)setTimeout(()=>{if(x.open&&OB.done)burst(f,...mid($('bstage')),1)},350);if(it.cat==='track')listen(it.id);
  setTimeout(()=>x.querySelector('.go,.soft')?.focus({preventScroll:true}),50);
}
$('box').addEventListener('close',()=>{cancelAnimationFrame(OB.raf);OB.res=null;OB.done=0;listen(null);if(G||D){document.querySelectorAll('[data-o3]').forEach(b=>{if(!(S.cr[b.dataset.o3]>0))b.remove()})}else show();setTimeout(ceremony,300)});
$('bstage').addEventListener('click',e=>{if(!e.target.closest('button')){if(!OB.done)crack()}});
$('bstage').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!OB.done&&e.target===$('bstage')){e.preventDefault();crack()}});
/* music samples */
let demoK=null;function listen(k){if(demoK===k)return;demoK=k;music()}
Object.assign(TUNE,{m_rain:[58,53,'maj',[0,-3,5,-5],'soft','rain',.3],m_lofi:[72,50,'dor',[0,5,-2,-5],'soft','lofi',.3],m_train:[84,47,'min',[0,-4,-2,0],'soft','train',.2],m_temple:[46,55,'maj',[0,5,0,-3],'bell','breath',.24],m_synth:[92,45,'min',[0,-4,3,-2],'pluck','synth',.4],m_space:[44,48,'lyd',[0,2,-3,-5],'glass','deep',.18],m_raga:[60,50,'phr',[0,0,1,0],'flute','rain',.42],m_celest:[50,49,'lyd',[0,-3,2,-5],'glass','celest',.4]});
$('sheet').addEventListener('close',()=>{if(demoK)listen(null)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.o3)openBox(d.o3);else if(d.odds)odds(d.odds);
  else if(d.buy){const b=BOX[d.buy];if(bal()<b.price||b.ev&&!isLive(b.ev))return;sheet(`<h2>Buy a ${b.n}${b.ev?' crate':''}?</h2>${cslot(d.buy)}<p>It costs ${nf(b.price)} XP. You have ${nf(bal())} XP to spend. Your level stays the same.</p><button class="go" data-buyok="${d.buy}">Buy for ${nf(b.price)} XP</button><button class="soft" data-a="hide">Cancel</button>`);fill()}
  else if(d.buyok){const b=BOX[d.buyok];if(bal()<b.price||b.ev&&!isLive(b.ev))return;S.spent+=b.price;S.cr[d.buyok]=(S.cr[d.buyok]||0)+1;save();sfx('buy');buzz('lock');$('sheet').close();store();openBox(d.buyok)}
  else if(d.skin){const[c,i]=d.skin.split(':');skin(c,i)}
  else if(d.eq){const[c,i]=d.eq.split(':');S.eq[c]=i;save();dress();if(c==='cat'){K.id=0;if(K.on&&!K.bed)idle()}sfx('buy');buzz('lock');toast(`${i==='std'?STD[c]:IT.get(i).n} is on`);if($('box').open)$('box').close();else{$('sheet').close();store()}}
  else if(d.try){const r=mid(t);burst(d.try,...r,1);sfx(d.try);buzz('s_'+d.try)}
  else if(d.hear){const on=demoK!==d.hear;listen(on?d.hear:null);t.textContent=on?'Stop':'Play a sample'}
  else if(d.tr)askTrade(d.tr);else if(d.trok)doTrade(d.trok);
  else if(d.wear!==undefined){S.wear=S.wear===d.wear?'':d.wear;save();buzz('lock');sfx('buy');t.textContent=S.wear?'Take it off':'Wear this medal'}
});
Object.assign(act,{crack,shut:()=>$('box').close(),trade:tradeSheet});
