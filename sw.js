/* Keeps the last good copy so the page opens without a connection. Shared data is cached by the page itself. */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open('japan'),k=u.pathname.endsWith('/japan')?u.origin+'/japan/':u.origin+u.pathname+u.search,old=await c.match(k);if(old&&u.search)return old;
try{const r=await fetch(e.request,old?{signal:AbortSignal.timeout(5000)}:{});if(r.ok){await c.put(k,r.clone());if(u.search)for(const q of await c.keys()){const o=new URL(q.url);if(o.pathname==u.pathname&&o.search!=u.search)c.delete(q)}}return r}catch(x){if(old)return old;throw x}})())});
