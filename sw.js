/* Physics DE Review — offline-first, no external resources. */
const CACHE="physics-de-review-0154742c7b3b-pwa1";
const ROOT=new URL('./',self.location.href).href;
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys()){if(name.startsWith('physics-de-review-')&&name!==CACHE)await caches.delete(name)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;const url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(ROOT))||(await cache.match(new URL('index.html',ROOT)))||fetch(req)})());return;
 }
 if(ASSETS.includes(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);const match=await cache.match(req,{ignoreSearch:false});if(match)return match;const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response})());
});
