const C='sur-v2',
F=['./','index.html','manifest.webmanifest','icon.svg','admin.html','admin.webmanifest','admin-192.png','admin-512.png','admin-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();
e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(
caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(u.origin!==location.origin||e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{
if(r.ok&&r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x)).catch(()=>{})}
return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
