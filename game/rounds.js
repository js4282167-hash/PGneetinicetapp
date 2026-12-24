/* ---- round length, where cards come from, and settings ---- */
function lim_(v,a,b,d){return typeof v==='number'&&Number.isFinite(v)?Math.max(a,Math.min(b,Math.round(v))):d}
function RS(){const r=S.rs||{};return{c:lim_(r.c,3,50,5),q:lim_(r.q,5,100,10),s:lim_(r.s,5,105,105),src:['mine','app'].includes(r.src)?r.src:'mix'}} // s over 100 means no limit
function setRS(o){S.rs={...RS(),...o};clearTimeout(setRS.t);setRS.t=setTimeout(save,200)}
function srcF(L){const k=RS().src;if(k==='mix')return L;const m=L.filter(x=>k==='mine'?x.u:!x.u);return m.length?m:L}
function halfNew(L){if(RS().src!=='mix')return L;const m=L.filter(x=>x.u),a=L.filter(x=>!x.u);return m.length&&a.length?Math.random()<.5?m:a:L}
/* bonus for a round: n is how many questions were not already right today */
function bonus(n,all,mode){if(mode==='sprint')return{p:all&&n>4?20:0,l:0};return{p:all&&n>4?n*4:0,l:n>=50?120:n>=30?60:n>=20?30:n>=10?10:0}}
function crateFor(n){return n>=50?'g':n>=20?'w':''}
function topXp(n,cards){let x=cards*2;for(let i=0;i<n;i++)x+=10+Math.min(i,5)*2;const b=bonus(n,true);return x+b.p+b.l}
function endBonus(ok,n){const m=G.mode;if(m==='super'||!n)return;const f=G.fr||0,b=bonus(f,ok===n,m);if(ok/n<.6)b.l=0;G.bon=b.p+b.l;gain(G.bon);
  const c=m==='sprint'?'':crateFor(f);if(c&&ok/n>=.8&&S.lr!==today()){S.lr=today();grant(c,`${n}-question round`)}}
function sessionBonus(){const n=G.cnt||0,b=n>=80?60:n>=40?25:n>=20?10:0;if(b&&S.sb!==today()){S.sb=today();gain(b);toast(`Session bonus, +${b} XP`)}sound('win');save()}
const rangeP=e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%'),slide_=(k,lab,min,max,st,v,txt)=>`<div class="sl"><div class="line"><label for="rs_${k}">${lab}</label><b class="sn" data-n="${k}">${txt}</b></div><input class="rg" type="range" data-rs="${k}" min="${min}" max="${max}" step="${st}" value="${v}" aria-label="${lab}" style="--p:${(v-min)/(max-min)*100}%"></div>`;
const srcSeg=(L,what)=>{const m=L.filter(x=>x.u).length,a=L.length-m,k=m?RS().src:'app';return`<div class="srcs" role="group" aria-label="Where ${what} come from">${[['mine','My import',m?nf(m)+' '+what:'None yet'],['mix','Mixed','Half and half'],['app','App only',nf(a)+' '+what]].map(([v,n,d])=>`<button data-src="${v}" aria-pressed="${v===k}" ${v!=='app'&&!m||v!=='mine'&&!a?'disabled':''}>${n}<small>${d}</small></button>`).join('')}</div>${m?'':`<button class="soft" data-dk="open">${DK.list.length?'No imported cards here. Manage decks':'Import your own deck'}</button>`}`};
const PRE=[['Quick',5,10],['Standard',10,20],['Long',20,50],['Marathon',50,100]];
const earn=()=>{const r=RS(),x=(n,c)=>{const b=crateFor(n);return`<b>${nf(topXp(n,c))} XP</b>${b?`and a ${BOX[b].n}`:'for full marks'}`};return`<div>Round<br>${x(r.c,r.c)}</div><div>Quiz<br>${x(r.q,0)}</div>`};
const preB=()=>{const r=RS();return PRE.map(([n,c,q])=>`<button data-pre="${c},${q}" aria-pressed="${r.c===c&&r.q===q}">${n}<small>${c} / ${q}</small></button>`).join('')};
const roundPanel=()=>{const r=RS();return`<div class="rp"><div class="pre" role="group" aria-label="Round length">${preB()}</div>${slide_('c','Cards, then questions, in a round',3,50,1,r.c,r.c)}${slide_('q','Questions in a quiz',5,100,5,r.q,r.q)}<div class="earn">${earn()}</div><p class="mut">Longer rounds earn bonus XP at 10, 20, 30 and 50 questions. Get 80% right in 20 or more for one extra crate a day. Questions you already got right today earn less.</p><h3>Questions from</h3>${srcSeg(QS,'questions')}</div>`};
const rsText=()=>{const r=RS();return`${r.c} cards, then ${r.c} questions`};
const rsPaint=()=>{document.querySelectorAll('.rp').forEach(p=>{const r=RS();p.querySelector('.pre').innerHTML=preB();p.querySelector('.earn').innerHTML=earn();for(const k of['c','q']){const i=p.querySelector(`[data-rs=${k}]`);if(+i.value!==r[k])i.value=r[k];rangeP(i);p.querySelector(`[data-n=${k}]`).textContent=r[k]}});homeBits()};
function homeBits(){if($('heroH'))$('heroH').textContent=rsText();const r=RS(),own=QS.some(q=>q.u);if($('rsB'))$('rsB').innerHTML=`<span>Round length</span><span class="mut">Up to ${nf(topXp(r.c,r.c))} XP${own?{mine:', my import',mix:', mixed',app:', app only'}[r.src]:''}</span>`;const q=document.querySelector('#modes [data-play=quiz] small');if(q)q.textContent=r.q+' questions'}
/* the sheet that opens before a subject review */
let revS='All';
const reviewSheet=s=>{revS=s;const L=CARDS.filter(c=>inT(c,s)),r=RS(),one=s==='My decks',P=one?L:srcF(L),due=P.filter(isDue).length,nw=Math.max(0,Math.min(S.lim-(S.day===today()?S.newDone:0),P.filter(c=>!S.c[c.id]).length));
  sheet(`<h2>${deckName(s)}</h2><div class="earn"><div>Due today<b>${nf(due)}</b></div><div>New today<b>${nf(nw)}</b></div></div>${one?'':`<h3>What do you want to review?</h3>${srcSeg(L,'cards')}`}${slide_('s','Cards this session',5,105,5,r.s,r.s>100?'All':r.s)}<p class="mut">Finish 20 or more for a daily session bonus of up to 60 XP.</p><button class="go" data-a="rev">Start review</button><button class="soft" data-a="hide">Cancel</button>`)};
Object.assign(act,{rev(){S.sub=revS;save();$('sheet').close();play('cards')},rsheet(){sheet(`<h2>Round length</h2>${roundPanel()}<button class="go" data-a="hide">Done</button>`)},more(){if(!G)return;G.cap=0;G.capd=0;G.steps=[['c',pick()]];step()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-src],[data-pre]');if(!t||t.disabled)return;
  if(t.dataset.pre){const[c,q]=t.dataset.pre.split(',').map(Number);setRS({c,q});rsPaint();return}
  setRS({src:t.dataset.src});if(t.closest('#sheet')&&document.querySelector('#sheet [data-a=rev]'))reviewSheet(revS);else{document.querySelectorAll('.srcs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.src===RS().src));homeBits();if($('heroT'))$('heroT').textContent=`${bank().filter(q=>S.q[q.id]).length} of ${bank().length} questions tried`}});
let lastV='';document.addEventListener('input',e=>{const t=e.target;if(t.type!=='range')return;if(t.classList.contains('rg'))rangeP(t);const v=t.id+t.dataset.rs+t.value;if(v===lastV)return;lastV=v;
  if(t.id==='lim'){$('limN').textContent=t.value;buzz('detent')}
  if(t.dataset.rs){const k=t.dataset.rs;setRS({[k]:+t.value});buzz('detent');t.closest('.sl').querySelector('.sn').textContent=k==='s'&&+t.value>100?'All':t.value;if(k!=='s')rsPaint()}});
document.addEventListener('change',e=>{if(e.target.closest?.('#setup'))document.querySelectorAll('#setup .rg').forEach(rangeP)});
addEventListener('pagehide',()=>{if(setRS.t)save()});
function setv(){khide(1);scene(topicArt());$('rsP').innerHTML=roundPanel();$('lim').value=S.lim;$('limN').textContent=S.lim;$('snd').checked=S.snd;$('hap').checked=S.hap;$('mus').checked=S.mus;bgSet();$('vol').value=S.mus?S.vol*100:0;$('sfx').value=S.snd?S.sfx*100:0;$('hsB').innerHTML=hseg();kmodes();$('kpv').innerHTML=catSvg(bid());catFill();document.querySelectorAll('#setup .rg').forEach(rangeP)}
