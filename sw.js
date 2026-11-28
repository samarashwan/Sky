const CACHE='sky-0abae727';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONTS=["https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700&family=Tajawal:wght@400;500;700&family=Amiri&display=swap", "https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Changa:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Marhey:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Lemonada:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Kufam:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Markazi+Text:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Lalezar&display=swap", "https://fonts.googleapis.com/css2?family=Rakkas&display=swap"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{
 await c.addAll(FILES);
 await Promise.all(FONTS.map(async u=>{try{const r=await fetch(u);if(!r.ok)return;await c.put(u,r.clone());
  const files=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.all(files.map(f=>c.add(f).catch(()=>{})));}catch(_){}}));
 await self.skipWaiting();})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sky-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:u.origin===location.origin,ignoreVary:true});
  const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res;});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
  return net;}));
});
