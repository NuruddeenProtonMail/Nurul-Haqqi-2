const C='nur-v1';
async function keep(c,u){try{const r=await fetch(u,{mode:'cors'});if(r.ok){await c.put(u,r.clone());return r}}catch(e){}}
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(C);await c.addAll(['./']);
 const l=await (await caches.open(C)).match('./');
 const m=(await l.text()).match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/);
 if(m){const r=await keep(c,m[0]);if(r){const urls=(await r.text()).match(/https:\/\/fonts\.gstatic\.com[^)]+/g)||[];await Promise.all(urls.map(u=>keep(c,u)))}}
 await self.skipWaiting();
})())});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;
 e.respondWith((async()=>{const c=await caches.open(C);
  if(q.mode=='navigate'){try{const r=await fetch(q);if(r.ok)c.put('./',r.clone());return r}catch(x){return (await c.match('./'))||Response.error()}}
  const hit=await c.match(q.url);if(hit)return hit;
  const r=await fetch(q);if(/fonts\.(gstatic|googleapis)/.test(q.url)&&r.ok)c.put(q.url,r.clone());return r;
 })());
});
