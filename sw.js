const prefix='optical-lab:'+self.registration.scope+':';
const cacheName=prefix+'v4-apple-3d';
const shell=['index.html','apple-ui.css','logo-fotonika.png','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 const entry=u.href.split('?')[0];
 const isNav=e.request.mode==='navigate';
 const key=isNav&&(entry===self.registration.scope||entry===shell[0])?shell[0]:entry;
 if(isNav||shell.includes(key)){
  e.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   try{
    const fresh=await fetch(e.request);
    if(fresh&&fresh.ok)cache.put(key,fresh.clone()).catch(()=>{});
    return fresh;
   }catch{
    const cached=await cache.match(key);
    if(cached)return cached;
    throw new Error('Offline');
   }
  })());
 }
});
