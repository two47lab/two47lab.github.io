/* 2:47 Lab offline support for plan pages.
   Pages, scripts, styles: network first (fresh copy, revalidated past the browser cache), cached copy when offline or slow.
   Fonts, icons, images, voice clips: cache first, filled on first use.
   Bump V when this file changes; old caches are deleted on activate.
   Runners' logs live in localStorage, which this file never touches. */
var V='two47-v8';
var CORE=['/demo.html','/pwa.js','/units.js','/config.js','/plan-app.css','/plan-app.js','/share.js','/fonts/inter.woff2','/apple-touch-icon.png','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return fetch(u,{cache:'no-cache'}).then(function(res){if(res.ok)return c.put(u,res)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('two47-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
function key(u){u=new URL(u);u.search='';u.hash='';return u.href}
function put(k,res){if(res&&res.ok&&res.type==='basic'&&!res.redirected){var c=res.clone();caches.open(V).then(function(x){x.put(k,c)})}return res}
function fresh(e,ms){
  var r=e.request,k=key(r.url),nav=r.mode==='navigate';
  return new Promise(function(ok){
    var done=false,give=function(m){if(!done&&m){done=true;ok(m)}};
    var t=setTimeout(function(){caches.match(k).then(give)},ms);
    fetch(nav?r.url:r,{cache:'no-cache',credentials:'same-origin'}).then(function(res){
      clearTimeout(t);put(k,res);
      give(nav&&res.redirected?Response.redirect(res.url,302):res);
    }).catch(function(){clearTimeout(t);caches.match(k).then(function(m){give(m||Response.error())})});
  });
}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(u.pathname==='/sw.js')return;
  if(r.mode==='navigate'){e.respondWith(fresh(e,4000));return}
  if(/\.(js|css|json|webmanifest)$/.test(u.pathname)){e.respondWith(fresh(e,3000));return}
  e.respondWith(caches.match(r).then(function(m){
    return m||fetch(r).then(function(res){return put(r,res)});
  }));
});
