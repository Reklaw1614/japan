/* Unlocks the page with the key in the private link (the part after #, which browsers never send to the server). */
(async()=>{if(location.protocol=='http:'&&!/^(localhost|127\.)/.test(location.hostname))return location.replace('https:'+location.href.slice(5));const v=document.currentScript?.dataset.v||'0',lock=t=>{if(t)document.getElementById('why').textContent=t;document.getElementById('lock').hidden=false};
try{navigator.serviceWorker?.register('sw.js').catch(()=>{})}catch(e){}
const h=new URLSearchParams(location.hash.slice(1)),hk=h.get('k');let k=hk;if(!k)try{k=localStorage.getItem('japan-link')}catch(e){}
if(!k)return lock();const[key,me,token]=k.split('.');if(!/^[wb]$/.test(me||'')||!token)return lock('This link looks cut off. Copy the whole link and try again.');
if(!hk){h.set('k',k);history.replaceState(null,'','#'+h)}
let raw;try{const r=await fetch('page.bin?v='+v);if(!r.ok||(r.headers.get('content-type')||'').toLowerCase().includes('text/html'))throw 0;raw=new Uint8Array(await r.arrayBuffer())}catch(e){return lock('The page couldn’t load. Check your connection and reload.')}
let p;try{const b=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),c=await crypto.subtle.importKey('raw',b,'AES-GCM',false,['decrypt']);p=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},c,raw.slice(12))))}
catch(e){return lock(hk?'This link doesn’t work any more. Ask for a new one.':'The page couldn’t load. Check your connection and reload.')}
try{if(hk)localStorage.setItem('japan-link',k)}catch(e){}
document.title=p.title;const s=document.createElement('style');s.textContent=p.css;document.head.querySelector('style').replaceWith(s);document.body.innerHTML=p.html;
window.TRIP={api:p.api,token,me,v:p.v};const j=document.createElement('script');j.src=URL.createObjectURL(new Blob([p.js],{type:'text/javascript'}));document.body.append(j)})();
