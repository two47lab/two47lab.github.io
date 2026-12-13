/* 2:47 Lab offline support for plan pages.
   Pages: network first (live updates show at once when online), cached copy when offline.
   Fonts, icons, scripts: served from cache, refreshed in the background.
   Bump V when this file changes; old caches are deleted on activate. */
var V='two47-v7';
var CORE=['/demo.html','/pwa.js','/units.js','/plan-app.css?v=4','/plan-app.js?v=4','/share.js?v=1','/fonts/inter.woff2','/apple-touch-icon.png','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('two47-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
function put(req,res){if(res&&res.ok&&res.type==='basic'){var c=res.clone();caches.open(V).then(function(x){x.put(req,c)})}return res}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(new Promise(function(ok){
      var done=false,fall=function(){caches.match(r,{ignoreSearch:true}).then(function(m){if(!done&&m){done=true;ok(m)}})};
      var t=setTimeout(fall,4000);
      fetch(r).then(function(res){clearTimeout(t);put(r,res);if(!done){done=true;ok(res)}})
      .catch(function(){clearTimeout(t);caches.match(r,{ignoreSearch:true}).then(function(m){if(!done){done=true;ok(m||Response.error())}})});
    }));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){
    var net=fetch(r).then(function(res){return put(r,res)}).catch(function(){return m});
    return m||net;
  }));
});
