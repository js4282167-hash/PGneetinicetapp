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
  for(const[k,v]of Object.entries(z.ev))if(!o.ev[k]||v.d>o.ev[k].d)o.ev[k]=v;return o;
}
/* bring this phone and the ID into step. Returns true when they agree */
async function sync(){
  if(!API||!A?.t||busyId)return false;busyId=1;let ok=false;const who=A.t;
  try{for(let i=0;i<4;i++){
    const d=packS(),h=sum(d),dirty=h!==A.h,r=dirty?await call('wr_store',{p_token:A.t,p_base:A.rev,p_data:d}):await call('wr_load',{p_token:A.t});
    if(A?.t!==who)break;
    if(r.error==='session'){A=null;keepA();idMsg='You were signed out. Sign in again to keep saving. Your progress is still on this phone.';break}
    if(r.error&&r.error!=='behind'){idMsg='Not saved yet. It will try again when you are online.';break}
    if(!r.error&&dirty){A.rev=r.rev;A.h=h;ok=true;break}
    if(!dirty&&r.rev===A.rev){ok=true;break}
    if(G||D&&D.phase!=='lobby'){later(8e3);break} // never swap progress in the middle of a round
    const n=r.data?parse(r.data):fresh();A.rev=r.rev;
    if(dirty)useS(blend(parse(d),n));else{useS(n);A.h=sum(packS());ok=true;break}
  }}catch(e){idMsg='Not saved yet. It will try again when you are online.'}
  busyId=0;if(ok){A.at=Date.now();idMsg='';sendXp();if(!B_.pz||Date.now()-B_.pz>18e5){B_.pz=Date.now();prizes()}}if(A)keepA();idView();return ok;
}
const later=(t=5e3)=>{if(API&&A?.t){clearTimeout(idT);idT=setTimeout(sync,t)}};
const IDERR={name:'The ID needs 3 to 14 letters or numbers, with no symbols.',pass:'The password is too short. Use at least 8 characters.',taken:'That ID is taken. Try another.',wrong:'That ID and password do not match.',locked:'Too many wrong tries. Wait 15 minutes.',busy:'Too many new players right now. Try again in an hour.',net:"Can't reach the server. Check your internet.",blocked:"You are online, but the game's server can't be reached. Your network may be blocking it. Switch between Wi-Fi and mobile data, then try again."};
const idForm=(first,nm='',m='')=>sheet(`<h2>${first?'Make a player ID':'Player ID'}</h2><p>Saves your progress, so you can carry on from any phone.</p><form id="idF" novalidate><p id="idM" class="${m?'bad':'mut'}" role="alert">${m||"Write your password down. It can't be reset. Use a nickname, not your real name."}</p><label>ID<small>3 to 14 letters or numbers</small><input id="idN" maxlength="14" autocorrect="off" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(nm)}"></label><label>Password<small>At least 8 characters</small><input id="idP" type="password" maxlength="72" autocomplete="current-password"></label><button class="eye" type="button" data-a="ideye">Show password</button><button class="go" type="submit" data-a="idnew">Make ID</button><button class="soft" type="button" data-a="idin">I have an ID, sign in</button></form><button class="soft" data-a="hide">${first?'Not now':'Close'}</button>`);
async function idGo(join){
  const n=$('idN').value.trim().replace(/[\s.-]+/g,'_'),p=$('idP').value,say=(m,ok)=>{const e=$('idM');if(!e)return;e.textContent=m;e.className=ok?'mut':'bad';if(!ok)e.scrollIntoView({block:'center'})};if(busyId===2)return;$('idN').value=n;
  if(!/^\w{3,14}$/.test(n)||/[^A-Za-z0-9_]/.test(n))return say(IDERR.name);if(p.length<8||new TextEncoder().encode(p).length>72)return say(IDERR.pass);
  if(busyId)return say('Still saving. Try again in a few seconds.');busyId=2;const bs=[...document.querySelectorAll('#idF button')];bs.forEach(b=>b.disabled=true);say('One moment',1);
  const r=await call(join?'wr_join':'wr_login',{p_name:n,p_pass:p});let got=null;if(!r.error&&!join)got=await call('wr_load',{p_token:r.token});busyId=0;bs.forEach(b=>b.disabled=false);
  if(r.error||got?.error){const k=r.error||got.error;return say(k==='net'&&navigator.onLine?IDERR.blocked:IDERR[k]||IDERR.net)}
  A={t:r.token,n:r.name,rev:0,h:''};if(!S.nick||S.nick==='Player'){S.nick=r.name}
  if(got?.data){A.rev=got.rev;if(blank()){useS(parse(got.data));A.h=sum(packS())}
    else{A.pend=got.data;keepA();sheet(`<h2>Welcome back, ${esc(A.n)}</h2><p>This phone already has progress on it. What should happen to it?</p><button class="go" data-a="idmix">Add it to my ID</button><button class="soft" data-a="iduse">Use only my ID's progress</button>`);return}}
  keepA();$('sheet').close();toast(join?`${A.n} is ready. Progress is saving`:`Signed in as ${A.n}`);sync();
}
const idPick=mix=>{const o=parse(A.pend);delete A.pend;useS(mix?blend(parse(packS()),o):o);A.h=mix?'':sum(packS());keepA();$('sheet').close();toast(`Signed in as ${A.n}`);sync()};
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'just now':m<60?`${m} min ago`:m<1440?`${Math.floor(m/60)} h ago`:`${Math.floor(m/1440)} days ago`};
function idView(){const e=$('idb');if(!e)return;e.hidden=!API;if(!API)return;
  e.innerHTML=A?.t?`<h3>Player ID: ${esc(A.n)}</h3><p class="mut" role="status">${idMsg||(A.at?`Progress saved ${ago(A.at)}`:'Saving progress')}</p><div class="line"><button class="soft" style="flex:1" data-a="idout">Sign out</button><button class="soft" style="flex:1" data-a="iddel">Delete ID</button></div>`:`<h3>Player ID</h3><p class="mut">${idMsg||'Make an ID to save your progress and use it on any phone.'}</p><button class="go" data-a="idform">Make an ID or sign in</button>`}
function idOff(){A=null;keepA();useS({...fresh(),snd:S.snd,hap:S.hap,mus:S.mus,vol:S.vol,sfx:S.sfx,hs:S.hs,kt:S.kt,dr:S.dr,day:today()});$('sheet').close();idView()}
Object.assign(act,{idform:()=>idForm(0),idnew:()=>idGo(1),ideye(){const p=$('idP'),h=p.type==='password';p.type=h?'text':'password';document.querySelector('[data-a=ideye]').textContent=h?'Hide password':'Show password'},idin:()=>idGo(0),idmix:()=>idPick(1),iduse:()=>idPick(0),
  async idout(){sheet('<h2>Signing out</h2><p role="status">Saving your progress first.</p>');if(await sync()){call('wr_leave',{p_token:A.t});idOff();toast('Signed out')}else sheet(`<h2>Your progress is not saved</h2><p>If you sign out now, anything since the last save is lost.</p><button class="r0" style="color:#fff;min-height:56px" data-a="idforce">Sign out anyway</button><button class="soft" data-a="hide">Stay signed in</button>`)},
  idforce(){if(A)call('wr_leave',{p_token:A.t});idOff()},
  iddel:()=>sheet(`<h2>Delete ${esc(A.n)}?</h2><p>This deletes the ID and its saved progress from the server for good. The progress on this phone stays.</p><button class="r0" style="color:#fff;min-height:56px" data-a="idkill">Delete ID</button><button class="soft" data-a="hide">Keep it</button>`),
  async idkill(){const r=await call('wr_delete',{p_token:A.t});if(r.error&&r.error!=='session'){toast(IDERR.net);return}A=null;keepA();$('sheet').close();idView();toast('ID deleted')}});
document.addEventListener('submit',e=>{if(e.target.id==='idF')e.preventDefault()});
if(API){onSave=()=>later();addEventListener('online',()=>later(500));document.addEventListener('visibilitychange',()=>{if(A?.t)document.hidden?sync():later(400)})}
/* after the opening screen */
function idStart(){if(!API)return;if(A?.pend){delete A.pend;A.h=''}idView();if(A?.t)sync();else if(!S.asked){const w=setInterval(()=>{if(A?.t||S.asked)clearInterval(w);else if(!G&&!D&&!won.length&&!document.querySelector('dialog[open]')){clearInterval(w);S.asked=1;save();idForm(1)}},900)}}
