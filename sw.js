// Service worker: de app werkt ook zonder internet.
// Zelfde origin als je andere apps op GitHub Pages: ruim dus alleen eigen caches op.
const APP='rex-',CACHE=APP+'3db112cd';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(APP)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const bewaar=res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(r,c)))}return res};
  // pagina: eerst internet, zodat een nieuwe versie meteen komt; anders de bewaarde versie
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(bewaar).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
  // eigen bestanden en het lettertype: eerst bewaard, anders internet
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(m=>m||fetch(r).then(bewaar)));
});
