/* Keeps the last good copy so the page opens without a connection. Shared data is cached by the page itself. */
const V='9',ALL=['./','boot.js?v='+V,'page.bin?v='+V,'icon.png'];
const ok=(p,r)=>r.ok&&!((p.endsWith('.bin')||p.endsWith('.js'))&&(r.headers.get('content-type')||'').toLowerCase().includes('text/html'));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('japan').then(c=>Promise.all(ALL.map(async u=>{try{const r=await fetch(u);if(ok(u.split('?')[0],r))await c.put(new URL(u,self.registration.scope).href,r)}catch(x){}}))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open('japan');for(const q of await c.keys()){const o=new URL(q.url);if(o.search&&!(+o.searchParams.get('v')>=V-1))await c.delete(q)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open('japan'),sc=new URL(self.registration.scope).pathname,root=u.pathname==sc||u.pathname+'/'==sc,k=root?self.registration.scope:u.origin+u.pathname+u.search,old=await c.match(k);if(old&&!root&&u.search)return old;
try{const r=await fetch(e.request,old?{signal:AbortSignal.timeout(5000)}:{});if(!ok(u.pathname,r))return old||r;await c.put(k,r.clone());if(!root&&u.search)for(const q of await c.keys()){const o=new URL(q.url);if(o.pathname==u.pathname&&o.search!=u.search)c.delete(q)}return r}catch(x){if(old)return old;throw x}})())});
