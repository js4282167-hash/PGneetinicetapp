/* App version and the Update button. Raise VER for every release: build.sh writes it to www/version.json, and older copies of the app see the change there.
   Web app: updates itself. Phone apps: can only point to the new file. On claude.ai the page is always the newest one. */
const VER='2.1.2',HOME='https://js4282167-hash.github.io/PGneetinicetapp/',UP={v:'',at:0};
const newerV=(a,b)=>{const x=String(a).split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0}return false};
const upPaint=()=>{const on=!!UP.v;for(const b of document.querySelectorAll('.upB'))b.classList.toggle('on',on);$('upH').hidden=!on;$('verT').textContent=on?`Version ${UP.v} is ready. You have ${VER}`:`You have version ${VER}`;$('upBt').textContent=on?'Update now':'Check for updates'};
async function upCheck(){if(!OWN)return'claude';if(!navigator.onLine)return'off';
  try{const r=await fetch((NAT?HOME:'')+'version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return'off';const j=await r.json();UP.at=Date.now();UP.v=/^\d+(\.\d+){1,2}$/.test(j?.v)&&newerV(j.v,VER)?j.v:'';upPaint();return UP.v?'new':'same'}catch(e){return'off'}}
async function upGo(){ // progress is saved first, then the newest page is fetched past every cache
  save();$('sheet').close();toast('Updating');if(NAT){return}
  try{const c=await caches.open('wardrush'),r=await fetch('./',{cache:'reload'});if(!r.ok)throw 0;await c.put('./',r);await(await navigator.serviceWorker?.getRegistration())?.update()}catch(e){if(!navigator.onLine){toast('No internet. Try again later');return}}
  location.reload()}
Object.assign(act,{upgo:upGo,reload(){save();location.reload()},async up(){const b=document.querySelectorAll('.upB,#upBt');b.forEach(x=>x.classList.add('spin'));const r=UP.v?'new':await upCheck();b.forEach(x=>x.classList.remove('spin'));
  if(r==='new')sheet(NAT?`<h2>Version ${UP.v} is out</h2><p>You have ${VER}. Install the new file the same way you installed this one. Your progress stays on this phone.</p><a class="go upL" href="${HOME}" target="_blank" rel="noopener">Open the web app now</a><button class="soft" data-a="hide">Later</button>`:`<h2>Version ${UP.v} is ready</h2><p>You have ${VER}. Updating takes a few seconds and keeps your progress.</p><button class="go" data-a="upgo">Update now</button><button class="soft" data-a="hide">Later</button>`);
  else if(r==='claude')sheet(`<h2>Version ${VER}</h2><p>On claude.ai you always get the newest version. If something looks old, reload the page. Your progress is kept.</p><button class="go" data-a="reload">Reload</button><button class="soft" data-a="hide">Close</button>`);
  else toast(r==='same'?`You have the newest version, ${VER}`:'Could not check. Try again when you are online')}});
const home2=home;home=function(){home2();if(OWN&&innerWidth<560)for(const n of $('chip').childNodes)if(n.nodeType===3)n.data=n.data.replace(/,.*/,'')}; // room for the account and update buttons
upPaint();if(OWN){setTimeout(upCheck,4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-UP.at>18e5)upCheck()})}
