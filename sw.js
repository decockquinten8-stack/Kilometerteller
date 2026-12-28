const C='km-1',F=['./', 'barlow-400.woff2', 'barlow-500.woff2', 'barlow-600.woff2', 'barlow-condensed-600.woff2', 'barlow-condensed-700.woff2', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('km-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Eerst de bewaarde versie (werkt offline), intussen een nieuwe ophalen voor de volgende keer
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./'):null);
  const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
