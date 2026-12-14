const V='ts-v1',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='covers'&&x!='fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
const store=u.host=='image.tmdb.org'?'covers':(u.host.includes('fonts.g')?'fonts':null);
if(store){e.respondWith(caches.open(store).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);c.put(r,n.clone());return n}));return}
if(u.origin==location.origin){e.respondWith(fetch(r).then(n=>{const k=n.clone();caches.open(V).then(c=>c.put(r,k));return n}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))}});
