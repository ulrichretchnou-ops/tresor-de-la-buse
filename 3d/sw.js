// Réseau d'abord : toujours la version à jour. Copie gardée pour jouer sans internet.
const C='dodo3d';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icone.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const chezNous=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(e.request,chezNous?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
