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
  for(const e of[$('bootA'),$('bootM')])t.c.forEach((v,i)=>e.style.setProperty('--k'+'abcd'[i],v));
  $('bootA').style.backgroundImage=t.sc?`linear-gradient(${t.c[0]}d9,${t.c[0]}f2 60%),${pic(t.sc)}`:`linear-gradient(${t.c[0]},${t.c[0]})`;requestAnimationFrame(()=>requestAnimationFrame(()=>$('bootA')?.classList.add('on'))); // the day's theme fades in over the first frame
  if(!t.sc&&P[t.g])$('bootM').innerHTML=[...Array(16)].map((_,i)=>{const s=18+i*37%34;return`<svg viewBox="-1 -1 26 26" style="left:${(i*61+7)%97}%;top:${(i*43+5)%92}%;width:${s}px;height:${s}px;animation-delay:${-i*.7}s"><path ${t.g==='pulse'?'fill="none" stroke="currentColor" stroke-width="2.3"':'fill-rule="evenodd"'} d="${P[t.g]}"/></svg>`}).join('');
  $('bootN').textContent=t.n;
  if(NAT)setTimeout(()=>{buzz('beat');sound('heart')},650);
  /* the medal glides to its place on the Play tab while everything else fades, then the tab's panels rise in */
  let done=0;const end=()=>{if(done)return;done=1;if(still.matches||!b.animate){b.remove();then();return}
    const m=b.querySelector('.bmd'),g=$('gl3'),r=m.getBoundingClientRect(),q=!$('play').hidden&&!$('ses').offsetParent&&g?.getBoundingClientRect(),o={duration:620,easing:'cubic-bezier(.5,0,.15,1)',fill:'forwards'};
    for(const e of b.children)if(!e.contains(m))e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration:e.className==='b0'||e.id==='bootA'?560:240,easing:'ease-in-out',fill:'forwards'});
    for(const e of m.parentNode.children)if(e!==m)e.animate([{opacity:getComputedStyle(e).opacity,transform:'none'},{opacity:0,transform:'translateY(14px)'}],{duration:240,easing:'ease-in',fill:'forwards'});
    const s=q&&q.height?Math.min(q.height*.8,q.width*.8)/r.width:1.25;m.animate([{transform:'none',opacity:1},{opacity:1,offset:.72},{transform:q&&q.height?`translate(${q.left+q.width/2-r.left-r.width/2}px,${q.top+q.height/2-r.top-r.height/2}px) scale(${s})`:`scale(${s})`,opacity:0}],o);
    const v=$(['play','cards','store','me','setup'].find(x=>!$(x).hidden)||'play');[...(v.querySelector('.col')?.children||[])].filter(e=>e.getBoundingClientRect().top<innerHeight).forEach((e,i)=>e.id!=='hero'&&e.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:620,delay:160+i*45,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
    $('hero')?.querySelector('.glass')?.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:640,delay:170,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});b.style.pointerEvents='none';setTimeout(()=>{b.remove();then()},640)};
  b.addEventListener('click',end);setTimeout(end,still.matches?1200:2300);
}
