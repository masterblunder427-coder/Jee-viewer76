const C='jee-viewer-app';
const CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png',CDN+'pdf.min.js',CDN+'pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Network first, so your updates show up; saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true,ignoreVary:true})))});
