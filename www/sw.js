// Web app only: newest version when online, last saved copy when offline or when the network has not answered in 2.5 seconds
const C='wardrush';let slow=0; // when the network was last too slow: other files then wait only a moment
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','config.js','manifest.webmanifest','icon-180.png','three.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json'))return; // the version check must never come from the saved copy
  // sound files carry their version in the name, so the saved copy is always right and nobody waits for the network
  if(u.pathname.includes('/snd/')){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})));return}
  const net=fetch(e.request,u.pathname.endsWith('/config.js')?{cache:'no-cache'}:undefined).then(async r=>{if(r.ok&&r.status===200){const k=r.clone();await(await caches.open(C)).put(e.request,k).catch(()=>{})}return r}),old=()=>caches.match(e.request,{ignoreSearch:true});
  e.waitUntil(net.catch(()=>{}));
  if(e.request.cache==='reload'||e.request.cache==='no-store'){e.respondWith(net.catch(async x=>await old()||Promise.reject(x)));return} // the Update button wants the new page, however slow
  e.respondWith(new Promise((y,n)=>{let done=0;const t=setTimeout(async()=>{const r=await old();if(r&&!done){done=1;slow=Date.now();y(r)}},Date.now()-slow<3e4?250:2500);
    net.then(r=>{clearTimeout(t);if(!done){done=1;y(r)}},async x=>{clearTimeout(t);const r=await old();if(!done){done=1;r?y(r):n(x)}})}))});
