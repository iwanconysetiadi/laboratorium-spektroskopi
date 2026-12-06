const prefix='optical-lab:'+self.registration.scope+':';
const cacheName=prefix+'f7bbcd1b593a';
const shell=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const u=new URL(e.request.url);const entry=u.href.split('?')[0];
const key=e.request.mode==='navigate'&&(entry===self.registration.scope||entry===shell[0])?shell[0]:entry;
if(shell.includes(key))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(e.request)))});
