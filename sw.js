const CACHE='aceify-v1';
const CORE=['./','./index.html','./content.js','./sounds.js','./manifest.json','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const put=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
  if(r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('content.js')||r.url.endsWith('sounds.js')){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)));
});
