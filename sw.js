const C='nur-v10';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C)
 .then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'}))))
 .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(k=>Promise.all(k.filter(n=>n.startsWith('nur-')&&n!==C).map(n=>caches.delete(n))))
 .then(()=>clients.claim())));
// Saved copy first (instant, works offline); refresh it quietly when online
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
 const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{
  if(r.ok&&!r.redirected)await (await caches.open(C)).put(q.url.split('?')[0],r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(h=>h||net));
});
