/* 2:47 Lab plan pages: offline support + automatic updates for the home-screen app.
   - Registers sw.js scoped to the page that loads this file (/demo.html or /p/<id>/).
   - Each time the app is opened or brought back, checks the site for a newer version of
     the page or its shared files. If there is one, it reloads by itself; if the runner is
     typing, it shows a small "Updated, tap to refresh" bar instead.
   - Logs live in localStorage, which a reload never clears. */
(function(){
if(!('serviceWorker' in navigator)||!(location.protocol==='https:'||location.hostname==='localhost'))return;
var p=location.pathname,scope=p.indexOf('/p/')===0?p.replace(/[^/]*$/,''):p,reg=null;
addEventListener('load',function(){
  navigator.serviceWorker.register('/sw.js',{scope:scope,updateViaCache:'none'}).then(function(r){reg=r}).catch(function(){});
  setTimeout(check,1500);
});
/* document.lastModified is "MM/DD/YYYY hh:mm:ss" in local time (from the page's Last-Modified header). */
function docTime(){var m=/(\d+)\/(\d+)\/(\d+) (\d+):(\d+):(\d+)/.exec(document.lastModified||'');return m?new Date(+m[3],m[1]-1,+m[2],+m[4],+m[5],+m[6]).getTime():0}
var page=docTime(),base=0,last=0,shown=false;
var FILES=[location.pathname,'/plan-app.js','/plan-app.css','/units.js'];
function head(u){return fetch(u,{method:'HEAD',cache:'no-store'}).then(function(r){return r.ok?Date.parse(r.headers.get('last-modified'))||0:0}).catch(function(){return 0})}
function check(){
  var now=Date.now();if(now-last<30000||!navigator.onLine)return;last=now;
  if(reg)reg.update().catch(function(){});
  Promise.all(FILES.map(head)).then(function(t){
    if(!t[0])return;
    var newest=Math.max.apply(null,t);
    var stale=page&&t[0]>page+2000;          /* the page itself was opened from an old copy */
    if(!base){base=newest;if(!stale)return}  /* first check: remember what this open is running */
    if(!stale&&newest<=base)return;
    var tag=String(newest);
    try{if(sessionStorage.getItem('two47-upd')===tag)return;}catch(e){}
    update(tag);
  });
}
function busy(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)}
function reload(tag){try{sessionStorage.setItem('two47-upd',tag)}catch(e){}location.reload()}
function update(tag){
  if(!busy()){reload(tag);return}
  if(shown)return;shown=true;
  var b=document.createElement('button');
  b.textContent='Updated, tap to refresh';
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:99999;padding:10px 18px;border:0;border-radius:999px;background:#a493ff;color:#06070b;font:600 14px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.45)';
  b.onclick=function(){reload(tag)};
  document.body.appendChild(b);
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')check()});
addEventListener('pageshow',function(e){if(e.persisted)check()});
addEventListener('online',check);
})();
