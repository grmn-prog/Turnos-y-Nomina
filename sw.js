// Service worker: guarda la app en el dispositivo para que funcione sin conexión.
// Al publicar una versión nueva, cambia el número de VERSION.
const VERSION='turnos-v1';
const ARCHIVOS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>{
const red=fetch(q).then(res=>{if(res&&res.ok&&new URL(q.url).origin===location.origin){const cp=res.clone();caches.open(VERSION).then(c=>c.put(q,cp))}return res}).catch(()=>null);
return hit||red.then(r=>r||caches.match('index.html'))}))});
