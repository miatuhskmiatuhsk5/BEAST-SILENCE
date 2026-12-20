var C='bsm-v1';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(['index.html','manifest.webmanifest','17826.png'])}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  var key=r.mode==='navigate'?'index.html':r;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(key).then(function(hit){
      var net=fetch(r.mode==='navigate'?'index.html':r).then(function(res){if(res&&res.ok)c.put(key,res.clone());return res}).catch(function(){return null});
      return hit||net.then(function(res){return res||new Response('OFFLINE',{status:503})});
    });
  }));
});
