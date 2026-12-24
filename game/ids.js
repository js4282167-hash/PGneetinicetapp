/* Player IDs. Used only in the phone apps and the web app, and only once config.js names a server. Progress still lives on the phone;
   this keeps a copy under the player's ID and brings it to their other devices */
const API=OWN&&window.WR?.url&&window.WR?.key?window.WR:null,IDK='wr-id';
let A=null,busyId=0,idT=0,idMsg='';
try{A=JSON.parse(localStorage.getItem(IDK))}catch(e){}
const keepA=()=>{const v=JSON.stringify(A);try{localStorage.setItem(IDK,v)}catch(e){}if(NAT)nat('Preferences','set',{key:IDK,value:v})};
async function call(fn,args){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15e3);
  try{const h={'Content-Type':'application/json',apikey:API.key};if(API.key.startsWith('eyJ'))h.Authorization='Bearer '+API.key;
    const r=await fetch(API.url.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args),signal:c.signal});if(!r.ok)return{error:'net'};return await r.json()||{error:'net'}}
  catch(e){return{error:'net'}}finally{clearTimeout(t)}
}
const packS=()=>{const{hist,sub,topic,snd,hap,mus,vol,sfx,hs,kt,dr,lp,bd,calm,...d}=S;return JSON.stringify(d)};
const sum=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){a=a*33^s.charCodeAt(i);b=b*31^s.charCodeAt(i)}return(a>>>0)+'.'+(b>>>0)+'.'+s.length};
const blank=()=>!S.tot.ans&&!S.xp&&!Object.keys(S.c).length&&!S.own.length;
function useS(n){S=n;roll();won=[];award();won=[];save();dress();show()}
/* both devices moved on since they last agreed: keep the best of each */
function blend(a,b){
  const o=structuredClone(a.xp>=b.xp?a:b),z=o.xp===a.xp?b:a,max=(x,y)=>Math.max(x||0,y||0);
  for(const[k,v]of Object.entries(z.c))if(!o.c[k]||v.due>o.c[k].due)o.c[k]=v;for(const[k,v]of Object.entries(z.q))if(!o.q[k]||v.n>o.q[k].n)o.q[k]=v;
  for(const f of['xl','log','qlog','tot','best','duel'])for(const[k,v]of Object.entries(z[f]))o[f][k]=max(o[f][k],v);
  for(const k of['xp','spent','cred','goalDay'])o[k]=max(o[k],z[k]);
  for(const k of['own','bad','sold','lbc','noq'])if(o[k]||z[k])o[k]=[...new Set([...(o[k]||[]),...(z[k]||[])])];for(const[k,v]of Object.entries(z.got))o.got[k]=o.got[k]?Math.min(o.got[k],v):v;
  for(const[k,v]of Object.entries(z.ev)){const t=max(o.ev[k]?.t,v.t);if(!o.ev[k]||v.d>o.ev[k].d)o.ev[k]={...v};if(t)o.ev[k].t=t}exBlend(o,z);if(!o.pm&&z.pm)o.pm=z.pm;if(z.fl)o.fl=[...new Set([...(o.fl||[]),...z.fl])];return o;
}
/* bring this phone and the ID into step. Returns true when they agree */
async function sync(){
  if(!API||!A?.t||busyId)return false;busyId=1;let ok=false;const who=A.t;
  try{for(let i=0;i<4;i++){
    const d=packS(),h=sum(d),dirty=h!==A.h,r=dirty?await call('wr_store',{p_token:A.t,p_base:A.rev,p_data:d}):await call('wr_load',{p_token:A.t});
    if(A?.t!==who)break;
    if(r.error==='session'){A=null;keepA();idMsg='You were logged out. Log in again to keep saving. Your progress is still on this phone.';break}
    if(r.error&&r.error!=='behind'){idMsg='Not saved yet. It will try again when you are online.';break}
    if(!r.error&&dirty){A.rev=r.rev;A.h=h;ok=true;break}
    if(!dirty&&r.rev===A.rev){ok=true;break}
    if(G||D&&D.phase!=='lobby'){later(8e3);break} // never swap progress in the middle of a round
    const n=r.data?parse(r.data):fresh();A.rev=r.rev;
    if(dirty)useS(blend(parse(d),n));else{useS(n);A.h=sum(packS());ok=true;break}
  }}catch(e){idMsg='Not saved yet. It will try again when you are online.'}
  busyId=0;if(ok){A.at=Date.now();idMsg='';sendXp();sendPic();if(!B_.pz||Date.now()-B_.pz>18e5){B_.pz=Date.now();prizes()}}if(A)keepA();idView();return ok;
}
const later=(t=5e3)=>{if(API&&A?.t){clearTimeout(idT);idT=setTimeout(sync,t)}};
const IDERR={name:'The ID needs 3 to 14 letters or numbers, with no symbols.',pass:'The password is too short. Use at least 8 characters.',taken:'That ID is taken. Try another, or use Log in if it is yours.',wrong:'That ID and password do not match.',locked:'Too many wrong tries. Wait 15 minutes.',busy:'Too many new players right now. Try again in an hour.',net:"Can't reach the server. Check your internet.",blocked:"You are online, but the game's server can't be reached. Your network may be blocking it. Switch between Wi-Fi and mobile data, then try again."};
/* one form, two tabs: log in with an ID you have, or make a new one */
const IDF={j:0,first:0};
const idForm=(j=0,first=0,nm='',pw='')=>{Object.assign(IDF,{j,first});sheet(`<h2>${j?'Make a player ID':'Log in'}</h2><div class="seg" role="group" aria-label="Log in or make an ID"><button data-a="idtl" aria-pressed="${!j}">Log in</button><button data-a="idtj" aria-pressed="${!!j}">Make an ID</button></div><form id="idF" novalidate><p id="idM" class="mut" role="alert">${j?"Saves your progress, so you can carry on from any phone. Write your password down. It can't be reset.":'Brings your saved progress to this phone.'}</p><label>ID${j?'<small>A nickname, 3 to 14 letters or numbers</small>':''}<input id="idN" maxlength="14" autocorrect="off" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(nm)}"></label><label>Password${j?'<small>At least 8 characters</small>':''}<input id="idP" type="password" maxlength="72" autocomplete="${j?'new':'current'}-password"></label><button class="eye" type="button" data-a="ideye">Show password</button><button class="go" type="submit" data-a="idgo">${j?'Make ID':'Log in'}</button></form><button class="soft" data-a="hide">${first?'Not now':'Close'}</button>`);$('idP').value=pw};
const idTab=j=>{if(IDF.j!==j&&busyId!==2)idForm(j,IDF.first,$('idN').value,$('idP').value)};
async function idGo(join){
  const n=$('idN').value.trim().replace(/[\s.-]+/g,'_'),p=$('idP').value,say=(m,ok)=>{const e=$('idM');if(!e)return;e.textContent=m;e.className=ok?'mut':'bad';if(!ok)e.scrollIntoView({block:'center'})};if(busyId===2)return;$('idN').value=n;
  if(!/^\w{3,14}$/.test(n)||/[^A-Za-z0-9_]/.test(n))return say(IDERR.name);if(p.length<8||new TextEncoder().encode(p).length>72)return say(IDERR.pass);
  if(busyId)return say('Still saving. Try again in a few seconds.');busyId=2;const bs=[...document.querySelectorAll('#idF button')];bs.forEach(b=>b.disabled=true);say('One moment',1);
  const r=await call(join?'wr_join':'wr_login',{p_name:n,p_pass:p});let got=null;if(!r.error&&!join)got=await call('wr_load',{p_token:r.token});busyId=0;bs.forEach(b=>b.disabled=false);
  if(r.error||got?.error){const k=r.error||got.error;return say(k==='net'&&navigator.onLine?IDERR.blocked:IDERR[k]||IDERR.net)}
  A={t:r.token,n:r.name,rev:0,h:''};if(!S.nick||S.nick==='Player'){S.nick=r.name}
  if(got?.data){A.rev=got.rev;if(blank()){useS(parse(got.data));A.h=sum(packS())}
    else{A.pend=got.data;keepA();sheet(`<h2>Welcome back, ${esc(A.n)}</h2><p>This phone already has progress on it. What should happen to it?</p><button class="go" data-a="idmix">Add it to my ID</button><button class="soft" data-a="iduse">Use only my ID's progress</button>`);return}}
  keepA();$('sheet').close();toast(join?`${A.n} is ready. Progress is saving`:`Logged in as ${A.n}`);sync();
}
const idPick=mix=>{const o=parse(A.pend);delete A.pend;useS(mix?blend(parse(packS()),o):o);A.h=mix?'':sum(packS());keepA();$('sheet').close();toast(`Logged in as ${A.n}`);sync()};
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'just now':m<60?`${m} min ago`:m<1440?`${Math.floor(m/60)} h ago`:`${Math.floor(m/1440)} days ago`};
const idCard=()=>A?.t?`<div class="acc"><button class="avB" data-a="pfp" aria-label="Change profile picture">${pfC(pfMine())}</button><span><b>${esc(A.n)}</b><small role="status">${idMsg||(A.at?`Progress saved ${ago(A.at)}`:'Saving progress')}</small></span></div><div class="line"><button class="soft" style="flex:1" data-a="idsave">Save now</button><button class="soft" style="flex:1" data-a="idout">Log out</button></div><button class="eye" data-a="iddel">Delete this ID</button>`
  :`<p class="mut">${idMsg||'You are not logged in. Log in to save your progress, join the leaderboards and play on any phone.'}</p><div class="line"><button class="go" style="flex:1" data-a="idform">Log in</button><button class="soft" style="flex:1" data-a="idmake">Make an ID</button></div>`;
function idView(){const e=$('idb'),b=$('acB');if(!e)return;e.hidden=b.hidden=!API;if(!API)return;const on=!!A?.t;b.hidden=on;
  e.innerHTML=`<h2>Account</h2>${idCard()}`;if($('idS')&&on)$('idS').innerHTML=idCard();
  b.textContent='Log in';{const m=document.querySelector('#chip .nm');if(m)m.textContent=pfNick()||'Add name'}b.setAttribute('aria-label','Log in or make an ID');
  $('where').textContent=on?'under your player ID':NAT?'on this phone':'in this browser'}
function idOff(){phKeep(null);A=null;keepA();useS({...fresh(),snd:S.snd,hap:S.hap,mus:S.mus,vol:S.vol,sfx:S.sfx,hs:S.hs,kt:S.kt,dr:S.dr,rs:S.rs,day:today()});$('sheet').close();idView()}
Object.assign(act,{idform:()=>idForm(0),idmake:()=>idForm(1),idtl:()=>idTab(0),idtj:()=>idTab(1),idgo:()=>idGo(IDF.j),account:()=>{if(!A?.t)return idForm(0);sheet(`<h2>Account</h2><div id="idS">${idCard()}</div><button class="soft" data-a="hide">Close</button>`)},async idsave(){toast(await sync()?'Progress saved':'Not saved yet. Check your internet')},ideye(){const p=$('idP'),h=p.type==='password';p.type=h?'text':'password';document.querySelector('[data-a=ideye]').textContent=h?'Hide password':'Show password'},idmix:()=>idPick(1),iduse:()=>idPick(0),
  idout:()=>sheet(`<h2>Log out of ${esc(A.n)}?</h2><p>Your progress is saved under your ID first, then cleared from this phone. Log in again to get it back. You need your password, and it can't be reset.</p><button class="r0" style="color:#fff;min-height:56px" data-a="idout2">Log out</button><button class="soft" data-a="hide">Stay logged in</button>`),
  async idout2(){sheet('<h2>Logging out</h2><p role="status">Saving your progress first.</p>');if(await sync()){call('wr_leave',{p_token:A.t});idOff();toast('Logged out')}else sheet(`<h2>Your progress is not saved</h2><p>If you log out now, anything since the last save is lost.</p><button class="r0" style="color:#fff;min-height:56px" data-a="idforce">Log out anyway</button><button class="soft" data-a="hide">Stay logged in</button>`)},
  idforce(){if(A)call('wr_leave',{p_token:A.t});idOff()},
  iddel:()=>sheet(`<h2>Delete ${esc(A.n)}?</h2><p>This deletes the ID and its saved progress from the server for good. The progress on this phone stays.</p><button class="r0" style="color:#fff;min-height:56px" data-a="idkill">Delete ID</button><button class="soft" data-a="hide">Keep it</button>`),
  async idkill(){const r=await call('wr_delete',{p_token:A.t});if(r.error&&r.error!=='session'){toast(IDERR.net);return}A=null;keepA();if(S.pm){delete S.pm.id;delete S.pm.w}delete S.pd;save();$('sheet').close();idView();toast('ID deleted')}});
document.addEventListener('submit',e=>{if(e.target.id==='idF')e.preventDefault()});
if(API){onSave=()=>later();addEventListener('online',()=>later(500));document.addEventListener('visibilitychange',()=>{if(A?.t)document.hidden?sync():later(400)})}
/* after the opening screen */
function idStart(){if(!API)return;if(A?.pend){delete A.pend;A.h=''}idView();if(A?.t)sync();else if(!S.asked){const w=setInterval(()=>{if(A?.t||S.asked)clearInterval(w);else if(!G&&!D&&!won.length&&!document.querySelector('dialog[open]')){clearInterval(w);S.asked=1;save();idForm(1,1)}},900)}}
