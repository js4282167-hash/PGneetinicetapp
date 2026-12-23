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
function boot(skip,then){
  const b=$('boot');if(!b||skip){b?.remove();then();return}
  let t;try{t=bootTheme()}catch(e){b.remove();then();return}
  t.c.forEach((v,i)=>b.style.setProperty('--k'+'abcd'[i],v));
  if(t.sc)b.style.backgroundImage=`linear-gradient(${t.c[0]}cc,${t.c[0]}f2 60%),${pic(t.sc)}`;
  else if(P[t.g])$('bootM').innerHTML=[...Array(16)].map((_,i)=>{const s=18+i*37%34;return`<svg viewBox="-1 -1 26 26" style="left:${(i*61+7)%97}%;top:${(i*43+5)%92}%;width:${s}px;height:${s}px;animation-delay:${-i*.7}s"><path ${t.g==='pulse'?'fill="none" stroke="currentColor" stroke-width="2.3"':'fill-rule="evenodd"'} d="${P[t.g]}"/></svg>`}).join('');
  $('bootN').textContent=t.n;$('bootN').hidden=!t.n;b.classList.add('go');
  if(NAT)setTimeout(()=>{buzz('beat');sound('heart')},650);
  let done=0;const end=()=>{if(done)return;done=1;b.classList.add('out');setTimeout(()=>{b.remove();then()},still.matches?0:380)};
  b.addEventListener('click',end);setTimeout(end,still.matches?1200:2500);
}
