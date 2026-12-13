const CACHE='planet-nova-v1';
const CORE=['./','./index.html','./style.css','./game.js','./manifest.json'];
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE);try{await cache.add(THREE_URL)}catch(e){}await self.skipWaiting()})())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;event.respondWith((async()=>{const cached=await caches.match(req);if(cached)return cached;try{const response=await fetch(req);if(response.ok&&(new URL(req.url).origin===location.origin||req.url===THREE_URL)){const cache=await caches.open(CACHE);cache.put(req,response.clone())}return response}catch(e){return cached||Response.error()}})())});
