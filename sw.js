/* Service worker du Planning CDM : garde une copie de l'application (pas des données)
   pour qu'elle s'ouvre même sans connexion. Stratégie « réseau d'abord » : en ligne,
   on reçoit toujours la dernière version ; hors ligne, la dernière copie enregistrée. */
const CACHE='planning-cdm-v2';
const CORE=['./','index.html','app.css','app.js','cite.js','guard.js','icone.js','manifest.webmanifest',
  'vendor/supabase-2.119.2.js','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Supabase et polices : jamais mis en cache ici
  if(u.pathname.includes('/tutos/')||r.headers.has('range'))return; // vidéos : jamais gardées en mémoire
  e.respondWith(fetch(r).then(res=>{
    if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
