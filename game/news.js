/* Updates: what changed in guidelines and treatment, in a few lines each, with the source. The list is super/news.txt and arrives with super.json, so it grows without an app update */
let nwS='',nwSeen=null;
const nwAll=()=>(Array.isArray(SUP.news)?SUP.news:SUPER0.news||[]).filter(n=>Array.isArray(n)&&n.length===9&&n[0]>0&&n.slice(1).every(x=>typeof x==='string')&&/^https:\/\//.test(n[8])).sort((a,b)=>b[1].localeCompare(a[1])||b[0]-a[0]),
 nwDate=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{month:'short',year:'numeric',timeZone:'UTC'});
const nwDot=()=>{$('nwD').hidden=!nwAll().some(n=>n[0]>(S.nw||0))};
function newsTab(){
  const L=nwAll(),top=L.reduce((m,n)=>Math.max(m,n[0]),0);if(nwSeen===null)nwSeen=S.nw||0;if(top>(S.nw||0)){S.nw=top;save()}nwDot();
  const C={};L.forEach(n=>C[n[2]]=(C[n[2]]||0)+1);if(nwS&&!C[nwS])nwS='';
  $('nwH').textContent=`Guideline changes and new treatments that matter for NEET PG and INI-CET, in short. Last added ${L.length?nwDate(L[0][1]):'never'}.`;
  $('nwF').innerHTML=[['','All'],...Object.keys(C).sort((a,b)=>C[b]-C[a]||a.localeCompare(b)).map(s=>[s,s])].map(([v,n])=>`<button data-nws="${xe(v)}" aria-pressed="${v===nwS}">${xe(n)} ${v?C[v]:L.length}</button>`).join('');
  $('nwL').innerHTML=L.filter(n=>!nwS||n[2]===nwS).map(([id,d,s,h,was,now,ex,src,url])=>`<article class="glass nw"><div class="ln"><b>${xe(s)}</b><span>${nwDate(d)}</span>${id>nwSeen?'<span class="new">New</span>':''}</div><h2>${xe(h)}</h2>${was?`<p class="old"><b>Before:</b> ${xe(was)}</p>`:''}<p><b>Now:</b> ${xe(now)}</p><p class="ex"><b>For the exam:</b> ${xe(ex)}</p><a class="rd" href="${xe(url)}" target="_blank" rel="noopener">Read more<small>${xe(src)}</small></a></article>`).join('');
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-nws]');if(!t)return;nwS=t.dataset.nws;const x=$('nwF').scrollLeft;buzz('tap');newsTab();$('nwF').scrollLeft=x});
addEventListener('hashchange',()=>{if(location.hash!=='#news')nwSeen=null});
const showN=show;show=function(){showN();if(!G&&!D)nwDot()};
