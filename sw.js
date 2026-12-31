var CACHE='bsd321-v1.9.2-pn1220-gn1220bc-pn1222-bg1224-xc1224-eco1230-hub1230-td1230-gp1230-tp1230-srch1231';
var FILES=['./','index.html','manifest.json','config.js','bgm321.js','data/gen.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/cover.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k.indexOf('bsd321-')===0&&k!==CACHE){return caches.delete(k);}}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/audio/')>=0||/\.mp3$/.test(u.pathname)){return;}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.status===200){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html');});}));
});

self.addEventListener('message',function(e){if(e.data==='skip'){self.skipWaiting();}});
