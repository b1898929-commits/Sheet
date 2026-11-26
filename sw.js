const V='sheet-v2',CDN=['https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all([...SHELL,...CDN].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='share').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method==='POST'&&u.pathname.endsWith('/share-target')){e.respondWith((async()=>{try{const fd=await r.formData(),f=fd.get('file');if(f){const c=await caches.open('share');await c.put(new URL('shared-file',self.registration.scope).href,new Response(f,{headers:{'x-name':f.name||'shared.xlsx'}}))}}catch(_){}
return Response.redirect(new URL('./index.html?shared=1',self.registration.scope).href,303)})());return}
if(r.method!=='GET')return;
const put=n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n};
if(u.origin===location.origin){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))))}
else e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)))});
