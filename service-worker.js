const PREFIX='policia2027andre-'+self.registration.scope+'-';
const CACHE=PREFIX+'v32';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon.svg','./icon-192.png?v=23','./icon-512.png?v=23','./icon-maskable-512.png','./icon-maskable-512.png?v=24','./banner-topo-pc.webp?v=28','./banner-topo-mobile.webp?v=28'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('./index.html'):undefined)||Response.error()}))});
