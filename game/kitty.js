/* What the kitten says and when it turns up. Lines are teasing about the answer, never about the person. Four tempers: sweet, sassy, savage, feral */
const SAY={
easy:[['Oopsie. You knew this one, bestie.','Tiny brain fog? Happens to me near sunbeams.','We had this one before, remember? Soft reset, try again.','No stress. Read it once more, I will sit here.'],
 ['Bestie. You got this right last time. Explain.','This one was free. FREE.','That was a giveaway mark and you gave it away.','The audacity of that click, honestly.','Not you fumbling a freebie.'],
 ['Free marks and you said "no thanks". Iconic. Tragic.','The easy one? In THIS economy?','You fumbled the bag and the bag was tied to your hand.','That answer had main character energy. It was the villain.','Delulu is not the solulu for this question.'],
 ['HOW. It was RIGHT THERE.','I am going to knock something off a table and it is your fault.','That click was a jump scare.','Hand me the phone. I have paws and I would do better.','Caught in 4K getting a free mark wrong.']],
rep:[['This one again? It just wants to be your friend. Learn its name.','Twice now. Write it on your hand, I will not tell.','It keeps coming back, like me at dinner time. Let us learn it.'],
 ['Again? You two need couples therapy.','Same question, same mistake, new day. Slay? No.','This question is living rent free in your wrong list.','Third time is the charm, they said. They lied.'],
 ['Same mistake, different font. Touch the notes.','This question has your number and it is not returning it.','It is giving goldfish. Respectfully.','You and this wrong answer are in a situationship.','Let that option GO. It is a red flag.'],
 ['AGAIN?! I am filing a complaint.','You keep choosing it. It does NOT love you back.','I have hissed at vacuum cleaners smarter than that option.','Screenshot the answer. Frame it. Marry it.','Crash out loading. Mine, not yours.']],
no:[['Close! Read the why, then we move.','Wrong ones teach more. Chin up.','It is okay. I once fell off a sofa I was already lying on.'],
 ['Mid. Read the explanation.','Bold choice. Wrong, but bold.','That was a vibe, not an answer.','Hmm. No notes. Actually, many notes.'],
 ['Respectfully, what was that?','Your confidence: 10. Your answer: no.','That option was bait and you ate.','NEET PG is watching. So am I.'],
 ['NAUR.','Put. The guess. Down.','That was a crime scene.','I felt that in my whiskers and I am suing.']],
hard:[['That one was brutal. Proud of you for trying.','Even professors sweat on that.'],['Okay, that one was actually unfair. Read the why.','Hard mode. No shame. Some shame.'],['Code Red humbles everyone. Today, you.','Rough. Take the L, keep the fact.'],['It fought dirty. Fight dirtier next time.','We go again. Claws out.']],
combo:[['Look at you go! Purring so loud!','You are doing amazing, sweetie. Actually.','Every single one! I made you a biscuit!'],
 ['Okay, we are cooking.','You ate and left no crumbs.','No cap, that was clean.','Serving consultant energy.'],
 ['Fine. You ate. Do not make it weird.','W streak. I am begrudgingly impressed.','Rent was due and you paid it.','Who let you cook? Never mind. Keep cooking.'],
 ['ABSOLUTE CINEMA.','You are HIM. Or her. Or them. You are IT.','Unhinged accuracy. I respect a predator.','The options are scared of you now.']],
fix:[['You fixed it! Old mistake, all gone!','Remember when this one was scary? Not any more.'],['Character development. We love to see it.','Redemption arc unlocked.'],['Oh, so you CAN read. Good.','Finally broke up with the wrong answer. Healthy.'],['REVENGE. Delicious.','You hunted it down. I shed one tear. Gone now.']],
yes:[['Yes! Tiny paw bump!','So smart. So kind. So correct.','I knew you knew!'],['Slay.','Correct. Carry on.','Okay, brain.'],['Acceptable.','Lucky or good? I will allow it.','Hm. Correct. Do it again.'],['GOOD. NEXT.','Devoured.','Clean kill.']],
perfect:[['A perfect round! I am telling the whole litter!'],['Perfect round. Main character behaviour.'],['Perfect. I looked for something to complain about. Nothing.'],['FLAWLESS. I am going to run at a wall.']],
meh:[['Not your round, and that is fine. One more?'],['We do not speak of that round. We redo it.'],['That round was a group project and nobody showed up.'],['BURN THAT ROUND. Start a new one.']],
win:[['You won! I waved at everyone!'],['Rival: cooked.'],['They will need a minute. Possibly a month.'],['DESTROYED. I am sitting on their chair now.']],
loss:[['You were brave. Rematch after a cuddle?'],['An L, but a learning L.'],['You got folded like laundry. Rematch.'],['UNACCEPTABLE. Rematch. NOW.']],
i:[['Hi! Just checking on you.','Drink some water, okay?','I sat on your notes. For luck.','You are closer than yesterday.','Five cards, then a cuddle?'],
 ['Do not mind me.','This screen is mine now.','You study, I supervise.','Lowkey proud of you. Highkey hungry.','One more round and I will stop staring.'],
 ['Is that studying or scrolling with extra steps?','The syllabus is not going to read itself.','I nap 16 hours a day. What is your excuse?','Your notes miss you. I do not get involved.'],
 ['MOVE. I need this spot.','I heard a flashcard. WHERE.','Zoom zoom. Study study.','Blink twice if you are revising.','I bit your highlighter. It lost.']]};
const kit=()=>eq('cat'),bid=()=>BREED[kit()]?kit():'std';
const K={on:0,p:null,off:0,last:0,wait:0,bed:0};
const kmode=()=>S.kt?.m??1; // 2 always there, 1 visits, 0 off. mn means it sleeps in its bed
const kset=o=>{S.kt={m:1,x:1,y:0,mn:0,...S.kt,...o};save();kmodes()};
/* the bed: a back half behind the kitten and a front rim before it */
const BW=132,BH=86,bedSvg=f=>`<svg viewBox="0 0 132 86" aria-hidden="true"><defs><linearGradient id="kbr${f}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff9cc0"/><stop offset=".55" stop-color="#e2508a"/><stop offset="1" stop-color="#8f2557"/></linearGradient><radialGradient id="kbi" cx=".5" cy=".3" r=".8"><stop stop-color="#fff3e6"/><stop offset=".6" stop-color="#f3cfd0"/><stop offset="1" stop-color="#a8607c"/></radialGradient><radialGradient id="kbs"><stop stop-color="#0a0418" stop-opacity=".55"/><stop offset="1" stop-color="#0a0418" stop-opacity="0"/></radialGradient></defs>${f?`<path d="M4 45C4 84 128 84 128 45C124 57 100 63 66 63C32 63 8 57 4 45Z" fill="url(#kbr1)"/><path d="M8 52C20 63 44 66 66 66C88 66 112 63 124 52" fill="none" stroke="#ffd3e3" stroke-opacity=".75" stroke-width="1.800" stroke-linecap="round"/><g transform="translate(66 72)" fill="#fff" fill-opacity=".85"><ellipse cy="1.500" rx="3.600" ry="2.900"/><circle cx="-4.600" cy="-2" r="1.500"/><circle cx="-1.600" cy="-3.800" r="1.600"/><circle cx="1.600" cy="-3.800" r="1.600"/><circle cx="4.600" cy="-2" r="1.500"/></g>`:`<ellipse cx="66" cy="76" rx="65" ry="9" fill="url(#kbs)"/><ellipse cx="66" cy="45" rx="62" ry="25" fill="url(#kbr0)"/><ellipse cx="66" cy="46" rx="50" ry="17" fill="url(#kbi)"/><path d="M18 42C24 30 44 27 66 27C88 27 108 30 114 42" fill="none" stroke="#5a1838" stroke-opacity=".35" stroke-width="5"/>`}</svg>`;
document.body.insertAdjacentHTML('beforeend',`<div id="kbed" hidden>${bedSvg(0)}<p class="glass">Drop here to sleep</p></div><div id="kitty" hidden><div id="kbub" class="glass" role="status" hidden></div><div id="kbox" role="button" tabindex="0" aria-label="Kitten. Tap to say hello, hold and drag to move it or put it to bed"></div></div><div id="kbedF" hidden>${bedSvg(1)}</div><button id="kzz" aria-label="Wake the kitten" hidden><i>z</i><i>z</i><i>Z</i><i>z</i></button>`);
/* where the bed stands: a bottom corner, clear of the tab bar */
const bedAt=()=>{const n=!!(G||D);return{x:S.kt?.bs?10:innerWidth-BW-10,y:innerHeight-(n?18:104)-BH}},put=(e,x,y)=>{e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`},inBed=()=>{const b=bedAt();return{x:b.x+8,y:b.y+BH-126}};
const bedPut=()=>{const b=bedAt();for(const i of['kbed','kbedF'])put($(i),b.x,b.y);put($('kzz'),S.kt?.bs?b.x+34:b.x+58,b.y+BH-78)};
function bedShow(on,near=0){for(const i of['kbed','kbedF']){const e=$(i);if(on&&e.hidden){e.hidden=false;void e.offsetWidth}e.classList.toggle('in',!!on);e.classList.toggle('near',!!near);if(!on){clearTimeout(e.t);e.t=setTimeout(()=>{if(!e.classList.contains('in'))e.hidden=true},900)}else clearTimeout(e.t)}if(on)bedPut()}
function kplace(){const e=$('kitty');bedPut();if(K.bed){const b=inBed();put(e,b.x,b.y);return}const k=S.kt||{},w=innerWidth,h=innerHeight,sz=116,top=70,maxY=h-sz-(G||D?16:100),x=Math.max(6,Math.min(w-sz-6,(k.x??1)*(w-sz-12)+6)),y=Math.max(top,Math.min(maxY,top+(k.y??0)*(maxY-top)));
  put(e,x,y);e.classList.toggle('lft',x+sz/2<w/2)}
function kwake(id=bid()){if(K.p&&K.id===id)return;K.p?.stop();K.id=id;K.p=puppet($('kbox'),id)}
function khide(now){clearTimeout(K.off);const e=$('kitty');hush();if(K.bed){if(!now)return;kgone();return}if(kmode()===2&&!S.kt?.mn&&!now&&!quiet()){K.on=1;idle();return}K.on=0;e.classList.add('bye');setTimeout(()=>{if(!K.on){K.p?.stop();K.p=null;e.hidden=true;$('kbox').innerHTML=''}},still.matches?0:420)}
/* the speech bubble goes by itself, long before the kitten does */
const hush=()=>{clearTimeout(K.bt);$('kbub').classList.add('out');K.bt=setTimeout(()=>{$('kbub').hidden=true},still.matches?0:260)};
function say(txt,mood='i'){const b=$('kbub');clearTimeout(K.bt);b.hidden=true;b.textContent=txt;b.className='glass '+mood;void b.offsetWidth;b.hidden=false;const ms=Math.max(2300,1100+txt.length*52);K.bt=setTimeout(hush,ms);return ms}
const quiet=()=>!!(D&&D.phase!=='end'&&D.phase!=='lobby')||!!G&&(G.mode==='super'||G.mode==='sprint'&&at()[0]!=='e'||red()&&G.pick===null)||$('box').open||!!$('boot')&&!$('boot').hidden&&getComputedStyle($('boot')).display!=='none';
/* between moves it mostly sits, blinks and looks about. While a question waits it does nothing else */
const mind=()=>G&&at()[0]==='q'&&G.pick===null,again_=()=>{if(K.p&&K.on)K.p.play(nextAn(!mind()&&Math.random()<.2?'i':'c',K.p.i,K.id),again_)};
function kshow(){const e=$('kitty');K.on=1;e.hidden=false;e.classList.remove('bye','sleep');kwake();kplace()}
/* the kitten turns up: mood s, p or i, and a line */
function meet(mood,k,own,subj){
  if(!kmode()||S.kt?.mn||K.bed||K.held||quiet())return;clearTimeout(K.wait);clearTimeout(K.off);K.last=Date.now();kshow();
  const i=nextAn(mood,K.p.i,K.id);K.p.play(i,again_);const ms=say(line_(k,own,subj),mood);
  meow(bid(),mood,mood==='i'?.6:1);buzz(mood==='p'?'purr':mood==='s'?'swat':'tap');K.off=setTimeout(()=>khide(),Math.max(ms+900,dur(K.p.p,i)*1e3));
}
function idle(){if(S.kt?.mn||K.bed||K.held||quiet())return;const n=!K.p;kshow();if(n||K.p.i<0)again_()}
/* bedtime: it climbs in, curls up, sleeps a little, and fades. From then on only a few z's rise from the corner now and then */
function kbedtime(){clearTimeout(K.off);clearTimeout(K.wait);K.bed=1;K.last=Date.now();kset({mn:1});kshow();bedShow(1);$('kitty').classList.remove('lft');$('kitty').classList.toggle('lft',!!S.kt.bs);say(line_('b'));meow(bid(),'z');buzz('purr');
  const id=K.p;id.play(an('Climbs into bed'),()=>{if(K.p!==id||!S.kt.mn)return;purr(2.2);id.play(an('Fast asleep'),()=>id.play(an('Fast asleep')));K.off=setTimeout(()=>{if(S.kt.mn&&K.bed){hush();$('kitty').classList.add('sleep');bedShow(0);K.off=setTimeout(kgone,still.matches?0:1500)}},4200)})}
function kgone(){clearTimeout(K.off);K.bed=K.on=0;K.p?.stop();K.p=null;$('kitty').hidden=true;$('kitty').classList.remove('sleep');$('kbox').innerHTML='';bedShow(0);kz(4e3)}
function kz(wait){clearTimeout(K.zt);const e=$('kzz');K.zt=setTimeout(()=>{if(!S.kt?.mn||!kmode()||K.bed){e.hidden=true;return}
  if(!document.hidden&&!quiet()&&!document.querySelector('dialog[open]')){bedPut();e.hidden=false;e.classList.toggle('no',!!(G||D));e.classList.remove('go');void e.offsetWidth;e.classList.add('go');clearTimeout(K.ze);K.ze=setTimeout(()=>e.classList.remove('go'),6800)}
  kz(17e3+Math.random()*12e3)},wait)}
function kup(){if(K.bed||!S.kt?.mn)return;clearTimeout(K.off);clearTimeout(K.zt);$('kzz').hidden=true;K.bed=1;K.last=Date.now();kset({mn:0,m:kmode()||1});const e=$('kitty');e.classList.add('jump');kshow();$('kitty').classList.toggle('lft',!!S.kt.bs);bedShow(1);void e.offsetWidth;e.classList.remove('jump');meow(bid(),'w');buzz('purr');
  const o=K.p;o.play(an('Wakes up'),()=>{if(K.p!==o)return;say(line_('w'),'p');o.play(nextAn('c',-1,K.id),again_);K.off=setTimeout(()=>{if(!K.bed)return;K.bed=0;bedShow(0);kplace();K.off=setTimeout(()=>khide(),3200)},1900)})}
/* after an answer. `x` is that question's record, already updated */
function catAns(id,ok){
  if(G.mode==='sprint'||S.kt?.mn)return;const x=S.q[id]||{n:1,ok:0},wrong=x.n-x.ok,hard=isH(id),t=Date.now()-K.last;let a=null;
  if(ok){if(G.combo&&G.combo%5===0||G.combo===3)a=['p','combo',1];else if(wrong&&x.box===1)a=['p','fix',1];else if(t>7e4&&Math.random()<.2)a=['p','yes']}
  else if(hard)a=['s','hard'];else if(wrong>1)a=['s','rep',0];else if(x.ok)a=['s','easy',0];else if((S.c[id]?.iv||0)>=1&&G.rated[id]!==0)a=['s','easy',0];else if(t>4e4&&Math.random()<.5)a=['s','no'];
  if(a){clearTimeout(K.wait);const g=G,i=G.i;a[3]=QM.get(id)?.s;K.wait=setTimeout(()=>{if(G===g&&G.i===i)meet(...a)},ok?650:520)}
}
const catEnd=(ok,n)=>{if(!n)return;const r=ok/n,a=r===1&&n>4?['p','perfect',1]:r>=.6?null:['s','meh'];if(a)setTimeout(()=>{if(G?.done)meet(...a)},1500)};
const catDuel=r=>{if(r!=='d')setTimeout(()=>{if(D?.phase==='end')meet(r==='w'?'p':'s',r==='w'?'win':'loss')},2600)};
/* random visits: rare, and never while a question waits for an answer */
setInterval(()=>{const open=document.querySelector('dialog[open]');
  if((K.on||K.bed)&&quiet()&&!K.held){khide(1);return}if(document.hidden||open||!kmode()||K.bed||K.held)return;
  if(S.kt?.mn){if(!K.zt)kz(3e3);return}
  if(kmode()===2&&!K.on){idle();return}
  if(kmode()===2&&K.on&&!mind()&&Date.now()-K.last>24e4&&!G&&!D){K.last=Date.now();say(line_('i'));return}
  if(quiet()||K.on||D||mind())return;if(Date.now()-K.last>(K.first?18e4:2e4)&&Math.random()<.1){K.first=1;meet('i','i')}},2e3);
/* tap it, or hold it and drag. The bed comes out while you hold it */
{const e=$('kitty');let d=null;K.last=Date.now();
 const trick=()=>{if(!K.p||K.bed)return;clearTimeout(K.off);const i=nextAn(Math.random()<.5?'i':'p',K.p.i,K.id);K.p.play(i,again_);meow(bid(),AN[i][1]);foley(i,K.id);buzz('purr');K.tip=(K.tip||0)+1;const ms=say(K.tip===2?'Hold me and drag. My bed will come out.':line_('t'));K.off=setTimeout(()=>khide(),Math.max(ms+900,dur(K.p.p,i)*1e3))};
 const lift=()=>{if(!d||d.m||!K.p)return;d.m=1;K.held=1;e.classList.add('held');hush();K.p.held=1;const o=K.p,hang=()=>{if(o.held)o.play(an('Dangles'),hang)};hang();buzz('lock');meow(bid(),'h',.8);if(!d.bed)kset({bs:d.sx<innerWidth/2?1:0});bedShow(1)};
 const near=()=>{const b=bedAt(),r=d.at;return Math.hypot(r.x+58-(b.x+BW/2),r.y+70-(b.y+BH/2))<92};
 e.addEventListener('pointerdown',v=>{if(K.on===0||d||(K.bed&&!S.kt?.mn))return;const r=e.getBoundingClientRect();d={id:v.pointerId,x:v.clientX-r.left,y:v.clientY-r.top,sx:v.clientX,sy:v.clientY,at:{x:r.left,y:r.top},m:0,bed:K.bed,t:v.timeStamp,lx:v.clientX};e.setPointerCapture(v.pointerId);clearTimeout(K.off);d.h=setTimeout(lift,320)});
 e.addEventListener('pointermove',v=>{if(!d||v.pointerId!==d.id)return;if(!d.m){if(Math.hypot(v.clientX-d.sx,v.clientY-d.sy)<7)return;lift();if(!d.m)return}
  d.at={x:Math.max(-20,Math.min(innerWidth-96,v.clientX-d.x)),y:Math.max(20,Math.min(innerHeight-108,v.clientY-d.y))};put(e,d.at.x,d.at.y);const dt=Math.max(8,v.timeStamp-d.t);if(K.p)K.p.vx=(K.p.vx||0)*.6+(v.clientX-d.lx)/dt*-14;d.t=v.timeStamp;d.lx=v.clientX;const n=near();if(n!==d.n){d.n=n;bedShow(1,n);if(n)buzz('detent')}});
 const up=v=>{if(!d||v.pointerId!==d.id)return;const c=d;clearTimeout(c.h);if(!c.m){d=null;if(K.bed&&S.kt?.mn){K.bed=0;K.on=0;kup();return}if(v.type==='pointerup')trick();else K.off=setTimeout(()=>khide(),3e3);return}
  const n=c.n;d=null;K.held=0;e.classList.remove('held');if(K.p)K.p.held=0;K.bed=0;
  if(n){kbedtime();return}
  const w=innerWidth-128,mh=innerHeight-116-(G||D?16:100)-70;kset({mn:0,x:Math.max(0,Math.min(1,(c.at.x-6)/w)),y:Math.max(0,Math.min(1,(c.at.y-70)/mh))});bedShow(0);kplace();buzz('tap');if(quiet()){khide(1);return}say(line_('h'));again_();K.off=setTimeout(()=>khide(),4200)};
 e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);e.addEventListener('contextmenu',v=>v.preventDefault());
 e.addEventListener('keydown',v=>{if(v.key==='b'||v.key==='B'){v.preventDefault();if(!K.bed)kbedtime();return}if(v.key!=='Enter'&&v.key!==' ')return;v.preventDefault();v.stopPropagation();trick()});
 $('kzz').addEventListener('click',kup);addEventListener('resize',kplace)}
/* store: every kitten on the shelf moves, and the playroom lets you pet, feed, tease and hear them */
const catLook=i=>`<span class="sw_ kt" data-cat="${i.id}">${catSvg(i.id)}</span>`;
const playroom=(id,own)=>`<div class="kroom dark" data-room="${id}"><div class="kstage" data-kt="${id}" role="button" tabindex="0" aria-label="${BREED[id].n}. Tap for a trick, stroke to pet"></div><p class="kq glass" role="status" hidden></p><b class="kn"></b></div><div class="kv">${[['pet','Pet'],['eat','Feed'],['toy','Play'],['nap','Nap'],['s','Scold me'],['p','Praise me']].map(([k,n])=>`<button class="soft" data-kv="${k}">${n}</button>`).join('')}</div><p class="mut">${own?'':'Try before you win it. '}Stroke the kitten to pet it. Tap it to go through its ${tricks(id).length} moves.</p>`;
const catDemo=i=>playroom(i.id,has(i));
const an=n=>AN.findIndex(a=>a[0]===n),TOYS={eat:['Eats a fish','Drinks milk'],toy:['Plays with yarn','Chases a red dot','Butterfly nose','Pounces'],pet:['Purrs','Belly up','Head bump','Slow blink'],nap:['Naps','Loafs','Rests its eyes','Yawns']};
const rooms=new Map();
function roomOf(el){const s=el.closest('[data-room]')||el.closest('.kv')?.parentElement.querySelector('[data-room]');return s&&rooms.get(s)}
function openRoom(s){const st=s.querySelector('.kstage'),id=s.dataset.room,R={id,st,name:s.querySelector('.kn'),q:s.querySelector('.kq'),k:-1,o:puppet(st,id),rest:()=>{const i=nextAn(Math.random()<.6?'c':'i',R.o.i,id);R.o.play(i,R.rest);R.name.textContent=AN[i][0]},
   act(i,mood,say,txt){R.o.play(i,R.rest);R.name.textContent=txt||AN[i][0];if(mood)meow(id,mood);foley(i,id);buzz(mood==='s'?'swat':mood==='i'?'tap':'purr');clearTimeout(R.t);R.q.hidden=!say;if(say){R.q.textContent=say;R.t=setTimeout(()=>{R.q.hidden=true},4500)}}};rooms.set(s,R);R.rest();
  let d=null,run=0,lx=0,busy=0;
  const look=v=>{const r=st.getBoundingClientRect();R.o.gx=Math.max(-1,Math.min(1,(v.clientX-r.left-r.width/2)/(r.width/2)));R.o.gy=Math.max(-1,Math.min(1,(v.clientY-r.top-r.height*.38)/(r.height/2)));clearTimeout(R.g);R.g=setTimeout(()=>{R.o.gx=null},1500)};
  st.addEventListener('pointerdown',v=>{d=1;run=0;lx=v.clientX;look(v);st.setPointerCapture(v.pointerId)});
  st.addEventListener('pointermove',v=>{look(v);if(!d)return;run+=Math.abs(v.clientX-lx);lx=v.clientX;if(run>70&&Date.now()>busy){busy=Date.now()+1900;run=71;R.act(an('Heart eyes'),'r','','Being petted')}});
  st.addEventListener('pointerup',()=>{if(d&&run<12)R.trick();d=null});st.addEventListener('pointercancel',()=>{d=null});
  st.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();v.stopPropagation();R.trick()}});
  const TR=tricks(id),own_=TR.filter(i=>AN[i][6]),all=[...own_,...TR.filter(i=>!AN[i][6])];R.trick=()=>{const n=R.k=(R.k+1)%all.length,i=all[n];R.act(i,AN[i][1],'',`${n+1} of ${all.length}: ${AN[i][0]}`)}}
/* one clock for all shelf kittens, and only those in view */
const herd=new Map();let hr=0,hl=0;
const seen_=new IntersectionObserver(L=>{for(const e of L){const h=herd.get(e.target);if(h)h.v=e.isIntersecting}if(!hr&&!still.matches)hr=requestAnimationFrame(graze)});
function graze(n){hr=0;let any=0;for(const[s,h]of herd){if(!s.isConnected){herd.delete(s);seen_.unobserve(s);continue}if(h.v&&!document.hidden&&!s.closest('[hidden]'))any=1}
  if(any&&n-hl>48){hl=n;for(const[s,h]of herd)if(h.v){let t=(n-h.t0)/1e3;if(h.i<0||t>dur(h.p,h.i)){h.i=nextAn(Math.random()<.5?'c':'i',h.i,h.p.id);h.t0=n;t=0;kprops(h.p,h.i)}kdraw(h.p,h.i,t)}}
  if(any)hr=requestAnimationFrame(graze)}
function catFill(){pfFill();document.querySelectorAll('.sw_.kt>svg:not([data-ok])').forEach(s=>{s.dataset.ok=1;const p=parts(s);p.id=s.dataset.breed;pose(p,{});herd.set(s,{p,i:-1,t0:0,v:0});seen_.observe(s)});
  for(const[s,R]of rooms)if(!s.isConnected){R.o.stop();rooms.delete(s)}
  document.querySelectorAll('[data-room]').forEach(s=>{if(!rooms.has(s))openRoom(s)})}
let cq=0;new MutationObserver(()=>{if(!cq){cq=1;queueMicrotask(()=>{cq=0;catFill()})}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const t=e.target.closest('[data-kv],[data-km]');if(!t)return;
  if(t.dataset.kv){const R=roomOf(t),k=t.dataset.kv;if(!R)return;const b=BREED[R.id];
    if(TOYS[k]){const L=TOYS[k],n=R[k]=((R[k]??-1)+1)%L.length;R.act(an(L[n]),k==='toy'||k==='eat'?'i':k==='nap'?'z':'r');return}
    const m=TALE[R.id],L=[...m[k],...m[k],...SAY[k==='s'?Math.random()<.5?'easy':'rep':'combo'][b.h]];R.act(nextAn(k,R.o.i,R.id),k,tell(L))}
  else if(t.dataset.km==='bed'){if(S.kt?.mn)kup();else{if(!kmode())kset({m:1});$('sheet').open&&$('sheet').close();kbedtime()}}
  else{kset({m:+t.dataset.km,mn:0});$('kzz').hidden=true;if(!kmode())khide(1);else if(!K.bed){K.last=0;meet('i','i')}}});
function kmodes(){const e=$('kmB');if(e)e.innerHTML=`<div class="seg">${[[0,'Off'],[1,'Visits'],[2,'Always here']].map(([v,n])=>`<button data-km="${v}" aria-pressed="${kmode()===v}">${n}</button>`).join('')}</div>${kmode()?`<button class="soft" data-km="bed" style="margin-top:10px">${S.kt?.mn?'Wake the kitten':'Put the kitten to bed'}</button>`:''}`}
