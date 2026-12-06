// Pozisyon Atölyesi çevrimdışı önbellek.
// Uygulama kabuğu kurulumda önbelleğe alınır; BT ve 3D dosyaları ilk açıldıklarında saklanır.
const V='pa-v0.8.4';
const SHELL=['./','./index.html','./three.min.js','./manifest.webmanifest',
 './fig/body_m.png','./fig/body_f.png','./fig/skel_m.png','./fig/skel_f.png',
 './icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==location.origin){ // yazı tipleri: önbellekten, yoksa ağdan
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
  return}
 if(r.mode==='navigate'||u.pathname.endsWith('.html')){ // sayfa: önce ağ (güncel sürüm), çevrimdışıysa önbellek
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
