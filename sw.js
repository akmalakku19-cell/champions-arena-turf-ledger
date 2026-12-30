/* Turf Ledger cache-first shell v27. Sync/API POST + cross-origin untouched. Data in localStorage/Drive. */
var CACHE="turf-v29";
var CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./turf-logo.jpg","./hero-1.jpg","./hero-2.jpg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;if(u.search.indexOf("check=")>-1||u.search.indexOf("fresh=")>-1)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){var net=fetch(e.request).then(function(r){if(r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)})}return r}).catch(function(){return hit});return hit||net}))});
