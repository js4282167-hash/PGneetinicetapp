/* Super Test: two full papers in the current exam patterns, open on Saturday and Sunday. The bank comes from super.json, which is updated every week */
const XM={ini:{n:'INI-CET paper',sec:4,per:50,min:45,ok:1,no:1/3},neet:{n:'NEET PG paper',sec:5,per:36,min:42,ok:4,no:1}},SITE='https://js4282167-hash.github.io/PGneetinicetapp/';
// how many of every 200 questions come from each subject. Our own split: neither exam publishes one
const MIXS={Medicine:27,Surgery:23,OBG:18,PSM:16,Pathology:14,Pharmacology:14,Pediatrics:13,Microbiology:12,Anatomy:10,Physiology:9,Biochemistry:9,'Forensic Medicine':7,Ophthalmology:7,ENT:7,Orthopaedics:7,Dermatology:6,Psychiatry:5,Anaesthesia:4,Radiology:5};
const xe=s=>String(s).replace(/&(?!(?:quot|amp|#39);)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let SUP=SUPER0,sqm=null,sclk=0;
const okSup=d=>d&&typeof d.v==='string'&&Array.isArray(d.q)&&d.q.length>=200&&d.q.every(q=>Array.isArray(q)&&typeof q[0]==='string'&&ART[q[1]]&&typeof q[2]==='string'&&Array.isArray(q[3])&&q[3].length===4&&typeof q[4]==='string'),supD=d=>d.v.split('-').slice(1).join('-');
const useSup=d=>{if(okSup(d)&&supD(d)>=supD(SUP)&&d.v!==SUP.v){SUP=d;sqm=null;return true}};
if(OWN){try{useSup(JSON.parse(localStorage.getItem('wr-super')))}catch(e){}
  setTimeout(()=>fetch((NAT?SITE:'')+'super.json',{cache:'no-cache'}).then(r=>r.ok?r.json():0).then(d=>{if(useSup(d)){try{localStorage.setItem('wr-super',JSON.stringify(d))}catch(e){}if(!G&&!D)show()}}).catch(()=>{}),2500)}
/* one shape for both kinds of question: the weekly bank, and clinical cases from the main bank */
const CASE=/\b(year|month|week|day)s?[ -]old\b|\bpresents\b|\bprimigravida\b|\b(patient|man|woman|boy|girl|child|newborn|farmer) (with|has|is|who|develops|on|cannot|presents)\b/i;
function sq(){if(sqm)return sqm;sqm=new Map();for(const[id,s,q,o,w,r,f]of SUP.q)sqm.set(id,{id,s,q:xe(q),o:o.map(xe),w:xe(w),r,f,x:1,t:0});
  /* t = how close to exam style: 0 new for this test, 1 a case, 2 a written question, 3 a one-line question from the decks */
  for(const q of QS)if(!q.u&&q.id[0]!=='H'&&q.o.length===4&&ART[q.s]&&!/____|\b(image|picture|shown|figure|marrow)\b|\baka\b/i.test(q.q)){
    const c=q.q.length>62&&CASE.test(q.q);if(!c&&q.k&&!(/\?\s*$/.test(q.q)&&q.q.length>28&&q.o.every(o=>o.length>1&&o.length<90)&&!q.o.some(o=>/^(yes|no|true|false|none|all of)\b/i.test(o))))continue;
    sqm.set(q.id,{id:q.id,s:q.s,q:q.q,o:q.o,w:q.w,t:c?1:q.k?3:2})}
  return sqm}
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},mixUp=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wkNo=(d=today())=>Math.floor((d-2)/7),isWk=(d=today())=>d%7===2||d%7===3,ordO=(id,w)=>mixUp([0,1,2,3],rng(hsh(id+w)));
/* Each player's own paper. A question already seen (S.xs = question: weekend) comes back only when no unseen one is left in any subject, oldest first.
   SHR = the share of each kind in a subject, so the new cases are spread over many weekends */
const SHR=[.5,.12,.13,.25];
function paper(k,w){
  const M=XM[k],N=M.sec*M.per,tot=Object.values(MIXS).reduce((a,b)=>a+b),P=[],used=new Set(),xs=S.xs||{},r=rng(hsh(w+k+Math.random())),n={};
  const all=[...sq().values()].map(q=>({q,k:(xs[q.id]||0)*4+r()})).sort((a,b)=>a.k-b.k).map(x=>x.q),put=q=>{P.push(q);used.add(q.id);n[q.s]=(n[q.s]||0)+1};
  const pics=all.filter(q=>q.f),np=pics.filter(q=>!xs[q.id]).length;(np?pics.filter(q=>!xs[q.id]):pics).slice(0,np?Math.min(20,Math.max(10,Math.ceil(np/6))):10).forEach(put);
  for(const s in MIXS){const need=Math.round(MIXS[s]*N/tot),L=all.filter(q=>q.s===s&&!q.f),F=L.filter(q=>!xs[q.id]),n0=need-(n[s]||0);
    SHR.forEach((h,t)=>{let c=Math.round(h*n0);for(const q of F)if(c>0&&q.t===t&&n[s]!==need&&P.length<N){put(q);c--}});
    for(const q of F.sort((a,b)=>a.t-b.t))if((n[s]||0)<need&&P.length<N&&!used.has(q.id))put(q)}
  for(const q of all)if(P.length<N&&!used.has(q.id)&&!q.f)put(q);
  return mixUp(P.slice(0,N),r).map(q=>q.id)}
const seenX=(ids,w)=>{S.xs||={};for(const i of ids)S.xs[i]=w;for(const i in S.xs)if(!sq().has(i)||S.xs[i]<w-52)delete S.xs[i]};
/* state: S.ex[kind] = {w weekend, ids, sec, end (0 = section not started), a answers by place, m marked, v seen, i place, done} */
const EX=k=>S.ex?.[k],exOn=k=>{const x=EX(k);return x&&!x.done&&x.ids.length===XM[k].sec*XM[k].per&&x.ids.every(i=>sq().has(i))?x:null};
const res=(k,x)=>{let ok=0,no=0;x.ids.forEach((_,i)=>{if(i in x.a)x.a[i]===0?ok++:no++});const M=XM[k],n=x.ids.length;return{ok,no,sk:n-ok-no,sc:Math.round((ok*M.ok-no*M.no)*100)/100,max:n*M.ok}};
const mmss=t=>{t=Math.max(0,Math.ceil(t/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`},opens=()=>{const d=(9-today()%7)%7;return d===1?'Opens tomorrow':`Opens Saturday, in ${d} days`};
function supTile(){const e=$('supT');if(!e)return;const on=['ini','neet'].find(exOn),w=wkNo(),dn=['ini','neet'].filter(k=>EX(k)?.done&&EX(k).w===w).length;
  e.classList.toggle('lock',!on&&!isWk());e.innerHTML=`<span><b>Super Test</b><small>${on?`${XM[on].n} in progress. Tap to go on`:isWk()?dn===2?'Both papers done. See your results':`Open now, until Sunday midnight`:opens()}</small></span>${ico(on||isWk()?'M5 12h14M13 6l6 6-6 6':'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z')}`}
function supOpen(){G={mode:'super',i:0,steps:[['s']],res:{},xp:0,combo:0,top:0,rated:{},pick:null,p:'home'};draw()}
const top_=(t,r='',b='close')=>`<div class="hud"><button data-a="${b}" aria-label="Close">${ico(I.x)}</button><b style="flex:1">${t}</b>${r}</div>`;
function sview(){
  const el=$('ses'),p=G.p,k=G.k,x=EX(k),M=XM[k];clearInterval(sclk);
  if(p==='home'){const w=wkNo();
    el.innerHTML=top_('Super Test')+`<div class="glass supH"><h2>Full papers, real clock</h2><p>${isWk()?'Open until Sunday midnight.':opens()+'. It stays open until Sunday midnight.'} A paper you have started can be finished later.</p></div>`+['ini','neet'].map(e=>{const m=XM[e],y=EX(e),on=exOn(e),d=y?.done&&y.w===w,r=y?.done?res(e,y):0,n=m.sec*m.per;
      return`<div class="glass supP"><h3>${m.n}</h3><p class="mut">${n} questions in ${m.sec} sections of ${m.per}, ${m.min} minutes each. +${m.ok} right, ${e==='ini'?'−⅓':'−1'} wrong.</p>${r?`<p>${d?'This weekend':'Last paper'}: <b>${r.sc} of ${r.max}</b></p>`:''}${on?`<button class="go" data-sx="go:${e}">Go on with section ${'ABCDE'[on.sec]}</button>`:!d&&isWk()?`<button class="go" data-sx="new:${e}">Start paper</button>`:''}${r?`<button class="soft" data-sx="see:${e}">See result and answers</button>`:!on&&!isWk()?`<button class="soft" disabled>${opens()}</button>`:''}</div>`}).join('')
      +(S.exh?.length?`<div class="glass supP"><h3>Your papers so far</h3>${S.exh.slice(-6).reverse().map(h=>`<div class="line"><span>${XM[h.k].n}<small class="mut" style="display:block">${new Date(h.d).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</small></span><b>${h.sc} of ${h.max}</b></div>`).join('')}</div>`:'')
      +`<div class="glass supP"><h3>What is new in the bank</h3>${SUP.log.slice(-3).reverse().map(([d,t])=>`<p>${xe(t)}<small class="mut" style="display:block">${xe(d)}</small></p>`).join('')}<p class="mut">Questions are original and written in exam style. They are not leaked or copied papers. Some one-line questions come from the card decks. A question repeats only after you have seen the whole bank. The number from each subject is our own estimate.</p></div>`}
  if(p==='ready')el.innerHTML=top_(M.n)+`<div class="glass end"><h2>Section ${'ABCDE'[x.sec]}</h2><div class="big">${M.min}:00</div><p>${M.per} questions. The clock keeps running if you leave the app.</p><p class="mut">When time ends, or you submit, this section closes and you cannot come back to it.</p><button class="go" data-sx="run">Start section ${'ABCDE'[x.sec]}</button><button class="soft" data-sx="home">Not yet</button></div>`;
  if(p==='q'){const b=x.sec*M.per,i=x.i,q=sq().get(x.ids[i]),o=ordO(q.id,x.w),a=x.a[i];if(!x.v.includes(i))x.v.push(i);
    el.innerHTML=top_(`Section ${'ABCDE'[x.sec]}`,'<span class="pill" id="stm" role="timer"></span>','sleave')+`<div class="supQ"><div class="line"><b>Question ${i-b+1} of ${M.per}</b><button class="soft sm_" data-sx="grid">All questions</button></div><div class="qq glass" style="animation:none">${q.q}${q.f?supPic(q.f):''}</div>${o.map((n,j)=>`<label class="opt ${a===n?'mine':''}" style="--oan:none"><input type="radio" name="so" data-so="${n}" ${a===n?'checked':''}><i>${LET[j]}</i><span>${q.o[n]}</span></label>`).join('')}<div class="line sup3"><button class="soft" data-sx="clear" ${a===undefined?'disabled':''}>Clear</button><button class="soft ${x.m.includes(i)?'on':''}" aria-pressed="${x.m.includes(i)}" data-sx="mark">${x.m.includes(i)?'Marked':'Mark for review'}</button></div><div class="line sup3"><button class="soft" data-sx="prev" ${i===b?'disabled':''}>Back</button><button class="go" data-sx="${i===b+M.per-1?'grid':'next'}">${i===b+M.per-1?'Check and submit':'Next'}</button></div></div>`;
    stick();sclk=setInterval(stick,250)}
  if(p==='end'){const r=res(k,x),by={};x.ids.forEach((id,i)=>{const s=sq().get(id)?.s;if(!s)return;const b=by[s]||=[0,0];b[1]++;if(x.a[i]===0)b[0]++});
    el.innerHTML=top_(M.n,'','shome')+`<div class="glass end"><h2>${G.just?'Paper finished':'Your result'}</h2><div><div class="big">${r.sc}</div>out of ${r.max}</div><div class="line" style="justify-content:center;flex-wrap:wrap"><span class="pill">${r.ok} right</span><span class="pill">${r.no} wrong</span><span class="pill">${r.sk} left blank</span>${x.xp?`<span class="pill">+${x.xp} XP</span>`:''}</div>${lootBtn((G.loot||[]).filter(c=>S.cr[c]>0))}<button class="go" data-sx="rev:no">Review wrong answers</button><button class="soft" data-sx="rev:all">Review the whole paper</button></div><div class="glass supP"><h3>By subject</h3>${Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([s,[a,n]])=>`<div class="bar"><span>${s}</span><u style="width:${a/n*100}%"></u><span>${a}/${n}</span></div>`).join('')}<p class="mut">Weakest first.</p></div>`}
  if(p==='rev'){const L=G.L,i=L[G.j],q=i===undefined?null:sq().get(x.ids[i]),a=x.a[i];
    el.innerHTML=top_(`Review ${L.length?G.j+1:0} of ${L.length}`,'','sres')+(q?`<div class="supQ"><div class="qq glass" style="animation:none"><small>${q.s}, section ${'ABCDE'[Math.floor(i/M.per)]}</small>${q.q}${q.f?supPic(q.f,1):''}</div>${ordO(q.id,x.w).map((n,j)=>`<div class="opt ${n===0?'ok':n===a?'no':'off'}" style="--oan:none;animation:none"><i>${n===0?'✓':n===a?'✕':LET[j]}</i><span>${q.o[n]}</span></div>`).join('')}<div class="glass why" style="animation:none"><h3>${a===0?'You were right':a===undefined?'You left this blank':'Answer: '+q.o[0]}</h3><p>${q.w}</p>${q.r?`<a class="src" href="https://pubmed.ncbi.nlm.nih.gov/${xe(q.r[0])}/" target="_blank" rel="noopener">Read more: ${xe(q.r[1])}<small>${xe(q.r[2])}, ${xe(q.r[3])}. PMID ${xe(q.r[0])}</small></a>`:source(q.id)}</div><div class="line sup3"><button class="soft" data-sx="rp" ${G.j?'':'disabled'}>Back</button><button class="go" data-sx="rn">${G.j===L.length-1?'Done':'Next'}</button></div></div>`:`<div class="glass end"><h2>${L.length?'This question has left the bank':'Nothing to review'}</h2><button class="go" data-sx="${L.length?'rn':'res'}">${L.length?'Next':'Back'}</button></div>`)}
  if(p!=='q'||G.li!==x?.i){el.scrollTop=0;G.li=x?.i}
}
// during the paper the credit leaves out the caption, because it would give the answer away
const supPic=(f,open)=>{const[id,a,j,y,pmc,lic,w,h,c]=f.map(z=>typeof z==='string'?xe(z):+z||z);return`<figure class="supF"><img src="fig/${id}.jpg" width="${w}" height="${h}" alt="${open?c:'Exam picture'}" ${NAT?`onerror="this.onerror=null;this.src='${SITE}fig/${id}.jpg'"`:''}><figcaption>${open?`${c}. `:''}${a}, ${j}, ${y}. ${open?`<a href="https://pmc.ncbi.nlm.nih.gov/articles/${pmc}/" target="_blank" rel="noopener">Article</a>. `:''}${lic[0]==='l'?'CC BY '+lic.slice(12):'CC0'}</figcaption></figure>`};
function stick(){const x=EX(G?.k),e=$('stm');if(G?.p!=='q'||!x){clearInterval(sclk);return}const t=x.end-Date.now();if(e&&e.textContent!==mmss(t)){e.textContent=mmss(t);e.classList.toggle('hot',t<3e5)}if(t<=0){toast(`Time is up for section ${'ABCDE'[x.sec]}`);endSec()}}
function endSec(){const k=G.k,x=EX(k),M=XM[k];clearInterval(sclk);if($('sheet').open)$('sheet').close();x.end=0;x.sec++;x.i=x.sec*M.per;if(x.sec<M.sec){save();G.p='ready';draw();return}
  x.sec=M.sec-1;x.done=Date.now();const r=res(k,x);roll();x.ids.forEach((id,i)=>{if(i in x.a&&QM.has(id))mark(id,x.a[i]===0)});x.xp=r.ok*3;gain(x.xp);(S.exh||=[]).push({k,w:x.w,d:x.done,sc:r.sc,max:r.max,ok:r.ok,no:r.no});S.exh=S.exh.slice(-30);
  if(r.ok+r.no>=x.ids.length/2)grant('g','full paper finished');G.p='end';G.just=1;save();sound('win');buzz('win');draw()}
function supGo(k){const x=exOn(k);G.k=k;if(x.end&&x.end<=Date.now()){toast(`Time ran out for section ${'ABCDE'[x.sec]} while you were away`);endSec();return}G.p=x.end?'q':'ready';draw()}
function supGrid(){const x=EX(G.k),M=XM[G.k],b=x.sec*M.per,L=[...Array(M.per)].map((_,j)=>b+j),n=L.filter(i=>i in x.a).length,m=L.filter(i=>x.m.includes(i)).length;
  sheet(`<h2>Section ${'ABCDE'[x.sec]}</h2><p>${n} answered, ${M.per-n} blank, ${m} marked for review.</p><div class="supG">${L.map((i,j)=>`<button data-sx="to:${i}" class="${i in x.a?'a':x.v.includes(i)?'s':''} ${x.m.includes(i)?'m':''}" aria-label="Question ${j+1}, ${i in x.a?'answered':'blank'}${x.m.includes(i)?', marked':''}">${j+1}</button>`).join('')}</div><button class="go" data-sx="sub">Submit section ${'ABCDE'[x.sec]}</button><button class="soft" data-a="hide">Back to the question</button>`)}
const SXA={go:supGo,home(){G.p='home';draw()},
  new(k){if(!isWk()||exOn(k))return;(S.ex||={})[k]={w:wkNo(),ids:paper(k,wkNo()),sec:0,end:0,a:{},m:[],v:[],i:0,done:0,xp:0};seenX(S.ex[k].ids,wkNo());save();supGo(k)},
  see(k){G.k=k;G.just=0;G.p='end';draw()},res(){G.p='end';draw()},
  run(){const x=EX(G.k);x.end=Date.now()+XM[G.k].min*6e4;x.i=x.sec*XM[G.k].per;G.p='q';save();draw()},
  next(){EX(G.k).i++;save();draw()},prev(){EX(G.k).i--;save();draw()},to(i){EX(G.k).i=+i;$('sheet').close();save();draw()},
  clear(){const x=EX(G.k);delete x.a[x.i];save();draw()},mark(){const x=EX(G.k);x.m=x.m.includes(x.i)?x.m.filter(i=>i!==x.i):[...x.m,x.i];save();draw()},grid:supGrid,
  sub(){const x=EX(G.k),M=XM[G.k],b=x.sec*M.per,n=[...Array(M.per)].filter((_,j)=>!(b+j in x.a)).length;sheet(`<h2>Submit section ${'ABCDE'[x.sec]}?</h2><p>${n?`${n} ${n===1?'question is':'questions are'} still blank. `:''}You have ${mmss(x.end-Date.now())} left. You cannot come back to this section, and the time does not carry over.</p><button class="go" data-sx="subY">Submit</button><button class="soft" data-sx="grid">Keep working</button>`)},subY:()=>endSec(),
  rev(w){const x=EX(G.k);G.L=x.ids.map((_,i)=>i).filter(i=>w==='all'||i in x.a&&x.a[i]!==0);G.j=0;G.p='rev';draw()},rn(){if(G.j>=G.L.length-1)G.p='end';else G.j++;draw()},rp(){G.j--;draw()}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-sx]');if(!t||t.disabled||G?.mode!=='super')return;const[f,v]=t.dataset.sx.split(':');SXA[f]?.(v)});
document.addEventListener('change',e=>{const n=e.target.dataset?.so;if(n===undefined||G?.mode!=='super'||G.p!=='q')return;const x=EX(G.k);if(Date.now()>=x.end)return;x.a[x.i]=+n;buzz('tap');save();draw()});
Object.assign(act,{sup:supOpen,shome(){G.p='home';draw()},sres(){G.p='end';draw()},sleave:()=>sheet('<h2>Leave the paper?</h2><p>Your answers are saved, but the clock for this section keeps running.</p><button class="go" data-a="hide">Stay</button><button class="soft" data-a="sout">Leave</button>'),sout(){$('sheet').close();close()}});
/* checks a saved paper before it is trusted */
function exParse(o,out){const num=x=>Number.isFinite(x)&&x>=0;for(const k in XM){const x=o.ex?.[k],n=XM[k].sec*XM[k].per;if(!x||!Array.isArray(x.ids)||x.ids.length!==n||!x.ids.every(i=>/^[\w.-]{2,24}$/.test(i))||![x.w,x.sec,x.end,x.i,x.done].every(num)||x.sec>=XM[k].sec||x.i>=n)continue;
    const L=a=>(Array.isArray(a)?a:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<n);(out.ex||={})[k]={w:x.w,ids:x.ids,sec:Math.floor(x.sec),end:x.end,a:Object.fromEntries(Object.entries(x.a||{}).filter(([i,v])=>+i>=0&&+i<n&&[0,1,2,3].includes(v))),m:L(x.m),v:L(x.v),i:Math.floor(x.i),done:x.done,xp:num(x.xp)?Math.min(600,x.xp):0}}
  for(const[i,w]of Object.entries(o.xs||{}).slice(0,5e3))if(/^[\w.-]{2,24}$/.test(i)&&num(w))(out.xs||={})[i]=w;
  if(Array.isArray(o.exh))out.exh=o.exh.filter(h=>h&&XM[h.k]&&[h.w,h.d,h.max,h.ok,h.no].every(num)&&Number.isFinite(h.sc)).map(({k,w,d,sc,max,ok,no})=>({k,w,d,sc,max,ok,no})).slice(-30)}
// two phones: the later weekend wins, then the finished paper, then the one with more answers
function exBlend(o,z){for(const k in XM){const a=o.ex?.[k],b=z.ex?.[k],n=x=>x.w*1e4+(x.done?5e3:0)+Object.keys(x.a).length;if(b&&(!a||n(b)>n(a)))(o.ex||={})[k]=b}
  for(const[i,w]of Object.entries(z.xs||{}))if(!(o.xs?.[i]>=w))(o.xs||={})[i]=w;
  const m=new Map([...(o.exh||[]),...(z.exh||[])].map(h=>[h.k+h.d,h]));if(m.size)o.exh=[...m.values()].sort((a,b)=>a.d-b.d).slice(-30)}
