// Web app only: newest version when online, last saved copy when offline
const C='wardrush';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','config.js','manifest.webmanifest','icon-180.png','three.min.js','gsap.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json'))return; // the version check must never come from the saved copy
  e.respondWith(fetch(e.request,u.pathname.endsWith('/config.js')?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
