// Tae. Studio service worker — offline cache
const V='tae-3f4be231';
const ASSETS=['./','index.html','manifest.webmanifest','luts.json','luts.bin','demo.jpg','logo.png','apple-touch-icon.png','icon-512.png','favicon.png','shutter.mp3','fonts/ChenYuluoyan-2.0-Thin.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 // Google Fonts: cache on demand (for custom fonts chosen online); everything else same-origin cache-first
 if(u.origin===location.origin){
  e.respondWith(caches.match(r).then(c=>c||fetch(r).then(resp=>{const cp=resp.clone();caches.open(V).then(ca=>ca.put(r,cp));return resp}).catch(()=>r.mode==='navigate'?caches.match('index.html'):undefined)));
 }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.match(r).then(c=>c||fetch(r).then(resp=>{const cp=resp.clone();caches.open(V).then(ca=>ca.put(r,cp));return resp}).catch(()=>c)));
 }
});
