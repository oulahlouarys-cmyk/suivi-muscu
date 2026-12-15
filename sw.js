const C='suivi-v1';
const FILES=['./','./index.html','./icon-180.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Cache d'abord (ça marche sans réseau à la salle), mise à jour en arrière-plan.
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
  const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res})
   .catch(()=>m||(r.mode==='navigate'?c.match('./index.html'):Response.error()));
  if(m){e.waitUntil(f.catch(()=>{}));return m}
  return f;
 })));
});
