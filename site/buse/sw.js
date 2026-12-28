// Réseau d'abord : toujours la version à jour. Copie gardée pour jouer sans internet.
const C='buse',L=["./", "manifest.json", "icone.png", "i192.png", "i512.png", "pix.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const ici=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(e.request,ici?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
