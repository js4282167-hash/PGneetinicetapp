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
const K={on:0,an:0,t0:0,p:null,raf:0,off:0,busy:0,last:0,wait:0};
const kmode=()=>S.kt?.m??1; // 2 always there, 1 visits, 0 off
const kset=o=>{S.kt={m:1,x:1,y:0,mn:0,...S.kt,...o};save()};
document.body.insertAdjacentHTML('beforeend',`<div id="kitty" hidden><div id="kbub" class="glass" role="status" hidden></div><div id="kbox" role="button" tabindex="0" aria-label="Kitten. Tap for a trick, drag to move"></div><button id="kmin" aria-label="Minimise the kitten"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button><button id="kfab" class="glass" aria-label="Bring the kitten back" hidden></button></div>`);
const line_=(k,own)=>{const b=BREED[bid()],h=b.h;let L=SAY[k][h];const mine=own!=null&&b.say&&Math.random()<.3;if(mine)return b.say[own];if(L.length>1)L=L.filter(x=>x!==K.said);return K.said=L[Math.floor(Math.random()*L.length)]};
/* drawing: at most 30 frames a second, and only while it can be seen */
function kdraw(p,i,t,g){const a=AN[i],P={...POSE},u=still.matches?.5:Math.min(1,t/a[2]),T=still.matches?a[2]/2:t;
  if((T%3.7)>3.58&&!still.matches)P.o=.08;P.t=Math.sin(T*2.1)*10;P.sy=1+Math.sin(T*2.6)*.012;
  a[5](T,u,P,(k,x,y,s,r=0,o=1)=>{const e=p.q?.[k];if(e){e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(0,s).toFixed(3)})`);e.setAttribute('opacity',Math.max(0,Math.min(1,o)).toFixed(2))}});
  if(!still.matches&&u<1){const f=Math.min(1,t/.18,(a[2]-t)/.18);if(f<1)for(const k of['x','y','r','hx','hy','hr','el','er','ax','ay','bx','by'])P[k]=POSE[k]+(P[k]-POSE[k])*Math.max(0,f)}
  if(g?.gx!=null){P.px=g.gx*6;P.py=g.gy*5;P.hr+=g.gx*6;P.hx+=g.gx*3}pose(p,P)}
function kprops(p,i){const h=(AN[i][3]&&PR[AN[i][3]]||'');p.fr.innerHTML=h;p.q={};p.fr.querySelectorAll('[data-q]').forEach(e=>p.q[e.dataset.q]=e)}
/* a small player that any part of the app can use */
function puppet(el,id,cls){el.innerHTML=catSvg(id,cls);const p=parts(el.firstElementChild),o={p,i:-1,t0:0,raf:0,end:null,play(i,end){o.i=i;o.t0=performance.now();o.end=end;kprops(p,i);kdraw(p,i,0);cancelAnimationFrame(o.raf);if(still.matches){clearTimeout(o.st);o.st=setTimeout(()=>o.end?.(),AN[i][2]*1e3);return}let l=0;const f=n=>{if(!el.isConnected||o.dead)return;const t=(n-o.t0)/1e3;if(n-l>31){l=n;kdraw(p,o.i,Math.max(0,Math.min(t,AN[o.i][2])),o)}if(t>=AN[o.i][2]){o.end?.();return}o.raf=requestAnimationFrame(f)};o.raf=requestAnimationFrame(f)},stop(){o.dead=1;cancelAnimationFrame(o.raf);clearTimeout(o.st)}};return o}
function kplace(){const e=$('kitty'),k=S.kt||{},w=innerWidth,h=innerHeight,mn=k.mn,sz=mn?52:116,top=70,maxY=h-sz-(G||D?16:100),x=Math.max(6,Math.min(w-sz-6,(k.x??1)*(w-sz-12)+6)),y=Math.max(top,Math.min(maxY,top+(k.y??0)*(maxY-top)));
  e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;e.classList.toggle('lft',x+sz/2<w/2);e.classList.toggle('mn',!!mn)}
function kface(){const b=$('kfab');b.innerHTML=catSvg(bid(),'face').replace('viewBox="-92 -152 184 166"','viewBox="-58 -152 116 116"');pose(parts(b.firstElementChild),{})}
function kwake(id=bid()){if(K.p&&K.id===id)return;K.p?.stop();K.id=id;K.p=puppet($('kbox'),id)}
function khide(now){clearTimeout(K.off);const e=$('kitty');$('kbub').hidden=true;if(S.kt?.mn){kfold();return}if(kmode()===2&&!now&&!quiet()){K.on=1;idle();return}K.on=0;K.p?.stop();K.p=null;e.classList.add('bye');setTimeout(()=>{if(!K.on&&!S.kt?.mn){e.hidden=true;$('kbox').innerHTML=''}},still.matches?0:260)}
function kfold(){K.p?.stop();K.p=null;$('kbox').innerHTML='';$('kbox').hidden=$('kmin').hidden=$('kbub').hidden=true;$('kfab').hidden=false;$('kitty').hidden=false;$('kitty').classList.remove('bye');kface();kplace()}
const quiet=()=>!!(D&&D.phase!=='end'&&D.phase!=='lobby')||!!G&&(G.mode==='super'||G.mode==='sprint'&&at()[0]!=='e'||red()&&G.pick===null)||$('box').open||!!$('boot')&&!$('boot').hidden&&getComputedStyle($('boot')).display!=='none';
/* the kitten turns up: mood s, p or i, and a line */
function meet(mood,k,own){
  if(!kmode()||quiet())return;clearTimeout(K.wait);K.last=Date.now();const txt=line_(k,own);
  if(S.kt?.mn){kfold();$('kfab').classList.remove('ping');void $('kfab').offsetWidth;$('kfab').classList.add('ping');if(mood!=='i')meow(bid(),mood);return}
  const e=$('kitty');K.on=1;e.hidden=false;e.classList.remove('bye');$('kbox').hidden=$('kmin').hidden=false;$('kfab').hidden=true;kwake();kplace();
  const b=$('kbub');b.textContent=txt;b.className='glass '+mood;b.hidden=false;clearTimeout(K.off);
  const i=nextAn(mood,K.p.i);K.p.play(i,()=>{if(K.p)K.p.play(nextAn('i',K.p.i),again_)});
  meow(bid(),mood);buzz(mood==='p'?'purr':mood==='s'?'swat':'tap');K.off=setTimeout(()=>khide(),Math.max(4600,2400+txt.length*60));
}
const again_=()=>{if(K.p&&K.on)K.p.play(nextAn('i',K.p.i),again_)};
function idle(){if(S.kt?.mn){kfold();return}if(quiet())return;const e=$('kitty');K.on=1;e.hidden=false;e.classList.remove('bye');$('kbox').hidden=$('kmin').hidden=false;$('kfab').hidden=true;kwake();kplace();if(K.p.i<0)again_()}
/* after an answer. `x` is that question's record, already updated */
function catAns(id,ok){
  if(G.mode==='sprint')return;const x=S.q[id]||{n:1,ok:0},wrong=x.n-x.ok,hard=isH(id),t=Date.now()-K.last;let a=null;
  if(ok){if(G.combo&&G.combo%5===0||G.combo===3)a=['p','combo',1];else if(wrong&&x.box===1)a=['p','fix',1];else if(t>45e3&&Math.random()<.22)a=['p','yes']}
  else if(hard)a=['s','hard'];else if(wrong>1)a=['s','rep',0];else if(x.ok)a=['s','easy',0];else if((S.c[id]?.iv||0)>=1&&G.rated[id]!==0)a=['s','easy',0];else if(t>25e3&&Math.random()<.5)a=['s','no'];
  if(a){clearTimeout(K.wait);const g=G,i=G.i;K.wait=setTimeout(()=>{if(G===g&&G.i===i)meet(...a)},ok?650:520)}
}
const catEnd=(ok,n)=>{if(!n)return;const r=ok/n,a=r===1&&n>4?['p','perfect',1]:r>=.6?null:['s','meh'];if(a)setTimeout(()=>{if(G?.done)meet(...a)},1500)};
const catDuel=r=>{if(r!=='d')setTimeout(()=>{if(D?.phase==='end')meet(r==='w'?'p':'s',r==='w'?'win':'loss')},2600)};
/* random visits: never while a question waits for an answer */
setInterval(()=>{const open=document.querySelector('dialog[open]');
  if(K.on&&(quiet())){khide(1);return}if(document.hidden||open||!kmode())return;
  if(kmode()===2&&!K.on&&!S.kt?.mn){idle();return}
  if(S.kt?.mn){if($('kitty').hidden)kfold();return}
  if(quiet()||D||G&&at()[0]==='q'&&G.pick===null)return;if(Date.now()-K.last>(K.first?75e3:14e3)&&Math.random()<.12){K.first=1;meet('i','i')}},2e3);
/* drag, tap, minimise */
{const e=$('kitty');let d=null;
 const trick=()=>{if(!K.p)return;clearTimeout(K.off);const m=Math.random()<.5?'i':'p',i=nextAn(m,K.p.i);K.p.play(i,again_);meow(bid(),m==='p'?'p':'i');buzz('purr');const b=$('kbub');b.className='glass i';b.textContent=AN[i][0];b.hidden=false;K.off=setTimeout(()=>khide(),5e3)};
 e.addEventListener('pointerdown',v=>{if(v.target.closest('#kmin'))return;const r=e.getBoundingClientRect();d={x:v.clientX-r.left,y:v.clientY-r.top,sx:v.clientX,sy:v.clientY,m:0};e.setPointerCapture(v.pointerId);clearTimeout(K.off)});
 e.addEventListener('pointermove',v=>{if(!d)return;if(!d.m&&Math.hypot(v.clientX-d.sx,v.clientY-d.sy)<7)return;if(!d.m){d.m=1;e.classList.add('held');$('kbub').hidden=true;buzz('lock')}
  const sz=S.kt?.mn?52:116,w=innerWidth-sz-12,top=70,mh=innerHeight-sz-(G||D?16:100)-top;S.kt={m:1,mn:0,...S.kt,x:Math.max(0,Math.min(1,(v.clientX-d.x-6)/w)),y:Math.max(0,Math.min(1,(v.clientY-d.y-top)/mh))};kplace()});
 const up=v=>{if(!d)return;const m=d.m;d=null;e.classList.remove('held');if(m){kset({});if(!S.kt.mn){meow(bid(),'i');K.off=setTimeout(()=>khide(),4e3)}buzz('tap')}else if(v.type==='pointerup'){if(S.kt?.mn){kset({mn:0});K.last=0;meet('p','i')}else trick()}};
 e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
 e.addEventListener('keydown',v=>{if(v.key!=='Enter'&&v.key!==' '||v.target.id==='kmin')return;v.preventDefault();v.stopPropagation();if(S.kt?.mn){kset({mn:0});meet('p','i')}else trick()});
 $('kmin').addEventListener('click',()=>{kset({mn:1});clearTimeout(K.off);K.on=0;kfold()});addEventListener('resize',kplace)}
/* store: every kitten on the shelf moves, and the playroom lets you pet, feed, tease and hear them */
const catLook=i=>`<span class="sw_ kt" data-cat="${i.id}">${catSvg(i.id)}</span>`;
const playroom=(id,own)=>`<div class="kroom dark" data-room="${id}"><div class="kstage" data-kt="${id}" role="button" tabindex="0" aria-label="${BREED[id].n}. Tap for a trick, stroke to pet"></div><p class="kq glass" role="status" hidden></p><b class="kn"></b></div><div class="kv">${[['pet','Pet'],['eat','Feed'],['toy','Play'],['s','Scold me'],['p','Praise me']].map(([k,n])=>`<button class="soft" data-kv="${k}">${n}</button>`).join('')}</div><p class="mut">${own?'':'Try before you win it. '}Stroke the kitten to pet it. Tap it to go through its 50 tricks.</p>`;
const catDemo=i=>playroom(i.id,has(i));
const an=n=>AN.findIndex(a=>a[0]===n),TOYS={eat:['Eats a fish','Drinks milk'],toy:['Plays with yarn','Chases a red dot','Butterfly nose','Pounces'],pet:['Purrs','Belly up','Head bump','Slow blink']};
const rooms=new Map();
function roomOf(el){const s=el.closest('[data-room]')||el.closest('.kv')?.parentElement.querySelector('[data-room]');return s&&rooms.get(s)}
function openRoom(s){const st=s.querySelector('.kstage'),id=s.dataset.room,R={id,st,name:s.querySelector('.kn'),q:s.querySelector('.kq'),k:-1,o:puppet(st,id),rest:()=>{const i=nextAn('i',R.o.i);R.o.play(i,R.rest);R.name.textContent=AN[i][0]},
   act(i,mood,say,txt){R.o.play(i,R.rest);R.name.textContent=txt||AN[i][0];if(mood)meow(id,mood);buzz(mood==='s'?'swat':mood==='i'?'tap':'purr');clearTimeout(R.t);R.q.hidden=!say;if(say){R.q.textContent=say;R.t=setTimeout(()=>{R.q.hidden=true},4500)}}};rooms.set(s,R);R.rest();
  let d=null,run=0,lx=0,busy=0;
  const look=v=>{const r=st.getBoundingClientRect();R.o.gx=Math.max(-1,Math.min(1,(v.clientX-r.left-r.width/2)/(r.width/2)));R.o.gy=Math.max(-1,Math.min(1,(v.clientY-r.top-r.height*.38)/(r.height/2)));clearTimeout(R.g);R.g=setTimeout(()=>{R.o.gx=null},1500)};
  st.addEventListener('pointerdown',v=>{d=1;run=0;lx=v.clientX;look(v);st.setPointerCapture(v.pointerId)});
  st.addEventListener('pointermove',v=>{look(v);if(!d)return;run+=Math.abs(v.clientX-lx);lx=v.clientX;if(run>70&&Date.now()>busy){busy=Date.now()+1900;run=71;R.act(an('Heart eyes'),'r','','Being petted')}});
  st.addEventListener('pointerup',()=>{if(d&&run<12)R.trick();d=null});st.addEventListener('pointercancel',()=>{d=null});
  st.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();v.stopPropagation();R.trick()}});
  R.trick=()=>{const i=R.k=(R.k+1)%50;R.act(i,AN[i][1],'',`${i+1} of 50: ${AN[i][0]}`)}}
/* one clock for all shelf kittens, and only those in view */
const herd=new Map();let hr=0,hl=0;
const seen_=new IntersectionObserver(L=>{for(const e of L){const h=herd.get(e.target);if(h)h.v=e.isIntersecting}if(!hr&&!still.matches)hr=requestAnimationFrame(graze)});
function graze(n){hr=0;let any=0;for(const[s,h]of herd){if(!s.isConnected){herd.delete(s);seen_.unobserve(s);continue}if(h.v&&!document.hidden&&!s.closest('[hidden]'))any=1}
  if(any&&n-hl>48){hl=n;for(const[s,h]of herd)if(h.v){let t=(n-h.t0)/1e3;if(h.i<0||t>AN[h.i][2]){h.i=nextAn('i',h.i);h.t0=n;t=0;kprops(h.p,h.i)}kdraw(h.p,h.i,t)}}
  if(any)hr=requestAnimationFrame(graze)}
function catFill(){document.querySelectorAll('.sw_.kt>svg:not([data-ok])').forEach(s=>{s.dataset.ok=1;const p=parts(s);pose(p,{});herd.set(s,{p,i:-1,t0:0,v:0});seen_.observe(s)});
  for(const[s,R]of rooms)if(!s.isConnected){R.o.stop();rooms.delete(s)}
  document.querySelectorAll('[data-room]').forEach(s=>{if(!rooms.has(s))openRoom(s)})}
let cq=0;new MutationObserver(()=>{if(!cq){cq=1;queueMicrotask(()=>{cq=0;catFill()})}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const t=e.target.closest('[data-kv],[data-km]');if(!t)return;
  if(t.dataset.kv){const R=roomOf(t),k=t.dataset.kv;if(!R)return;const b=BREED[R.id];
    if(TOYS[k]){const L=TOYS[k],n=R[k]=((R[k]??-1)+1)%L.length;R.act(an(L[n]),k==='toy'?'i':'r');return}
    const L=[...SAY[k==='s'?Math.random()<.5?'easy':'rep':'combo'][b.h],b.say[k==='s'?0:1]].filter(x=>x!==R.said);R.said=L[Math.floor(Math.random()*L.length)];R.act(nextAn(k,R.o.i),k,R.said)}
  else{kset({m:+t.dataset.km,mn:0});kmodes();if(!kmode())khide(1);else{K.last=0;meet('i','i')}}});
function kmodes(){const e=$('kmB');if(e)e.innerHTML=`<div class="seg">${[[0,'Off'],[1,'Visits'],[2,'Always here']].map(([v,n])=>`<button data-km="${v}" aria-pressed="${kmode()===v}">${n}</button>`).join('')}</div>`}
