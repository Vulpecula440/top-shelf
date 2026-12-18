const V='ts-v7',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>0)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='covers'&&x!='fonts'&&x!='details'&&x!='photos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const nf=(r,key)=>new Promise(res=>{const t=setTimeout(()=>caches.match(key,{ignoreSearch:true}).then(m=>m&&res(m)),3000);
fetch(r).then(n=>{clearTimeout(t);if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(key,k))}res(n)}).catch(()=>{clearTimeout(t);caches.match(key,{ignoreSearch:true}).then(m=>res(m||Response.error()))})});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
const store=(u.host=='image.tmdb.org'||u.host=='media.rawg.io'||u.host=='coverartarchive.org'||u.host=='covers.openlibrary.org'||u.host.endsWith('anilist.co'))?'covers':(u.host.includes('fonts.g')?'fonts':null);
if(store){e.respondWith(caches.open(store).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);c.put(r,n.clone());return n}));return}
if(u.origin==location.origin&&u.pathname.includes('/__p/')){e.respondWith(caches.open('photos').then(c=>c.match(r.url,{ignoreSearch:true})).then(m=>m||new Response('',{status:404})));return}
if(u.origin==location.origin)e.respondWith(r.mode=='navigate'?nf(r,'index.html'):nf(r,r.url))});
