// Web app only: newest version when online, last saved copy when offline or when the network has not answered in 2.5 seconds
const C='wardrush',ROOT=new URL('./',self.location).href;let slow=0; // when the network was last too slow: other files then wait only a moment
// The page is only saved once all its parts (a/...) are saved, so the saved copy always opens offline. Parts older than the version before are dropped then
const parts=t=>[...new Set(t.match(/\ba\/[a-z]+-[0-9a-f]{10}\.(?:js|webp)/g)||[])].map(u=>ROOT+u);
async function keepPage(r){const c=await caches.open(C),P=parts(await r.clone().text()),was=await c.match(ROOT),Q=was?parts(await was.text()):[];await Promise.all(P.map(async u=>{if(!await c.match(u)){const x=await fetch(u);if(!x.ok)throw Error('part');await c.put(u,x)}}))
  await c.put(ROOT,r);for(const k of await c.keys()){const a=k.url;if(a.startsWith(ROOT+'a/')&&!P.includes(a)&&!Q.includes(a)||a.startsWith(ROOT+'?')||a.startsWith(ROOT+'index.html'))await c.delete(k)}}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(['config.js','manifest.webmanifest','icon-180.png','three.min.js','super.json']),fetch(ROOT).then(r=>{if(!r.ok)throw Error('page');return keepPage(r)})])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json'))return; // the version check must never come from the saved copy
  // sounds and parts carry their version in the name, so the saved copy is always right and nobody waits for the network
  if(u.pathname.includes('/snd/')||u.href.startsWith(ROOT+'a/')){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}))}return r})));return}
  const page=(u.origin+u.pathname===ROOT||u.origin+u.pathname===ROOT+'index.html');
  const net=fetch(e.request,u.pathname.endsWith('/config.js')?{cache:'no-cache'}:undefined).then(async r=>{if(r.ok&&r.status===200){const k=r.clone();/* with a saved copy at hand the new page counts only once its parts are here too: until then, or if one fails, the saved copy opens */if(page){if(await caches.match(ROOT))await keepPage(k).catch(x=>{if(x?.name!=='QuotaExceededError')throw x});else e.waitUntil(keepPage(k).catch(()=>{}))}else await(await caches.open(C)).put(e.request,k).catch(()=>{})}return r}),old=()=>page?caches.match(ROOT):caches.match(e.request,{ignoreSearch:true});
  e.waitUntil(net.catch(()=>{}));
  if(e.request.cache==='reload'||e.request.cache==='no-store'){e.respondWith(net.catch(async x=>await old()||Promise.reject(x)));return} // the Update button wants the new page, however slow
  e.respondWith(new Promise((y,n)=>{let done=0;const t=setTimeout(async()=>{const r=await old();if(r&&!done){done=1;slow=Date.now();y(r)}},Date.now()-slow<3e4?250:2500);
    net.then(r=>{clearTimeout(t);if(!done){done=1;y(r)}},async x=>{clearTimeout(t);const r=await old();if(!done){done=1;r?y(r):n(x)}})}))});
