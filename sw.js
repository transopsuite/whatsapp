var CACHE='prankchat-v10';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
  './icons/camera.svg','./icons/new-chat.svg','./icons/chats.svg','./icons/updates.svg','./icons/communities.svg','./icons/calls.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}));self.clients.claim()});
/* Online: always fetch the newest file (so replaced icons show up) and keep a copy.
   Offline: use the saved copy. */
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(res){
    if(res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)})}
    return res;
  }).catch(function(){return caches.match(e.request)}));
});
