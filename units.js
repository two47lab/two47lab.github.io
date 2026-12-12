/* 2:47 Lab miles / km toggle for plan pages.
   Plans are written and stored in km. With miles on, this converts what the page shows
   (distances, paces, labels) and gives the page helpers to convert what the runner types.
   Choice is kept on the phone; first visit defaults to miles for US phones (…-US language). */
(function(){
  var KEY='two47-units',K=1.609344,mi;
  try{mi=localStorage.getItem(KEY);}catch(e){}
  if(mi!=='mi'&&mi!=='km')mi=/-US$/i.test(navigator.language||'')?'mi':'km';
  mi=mi==='mi';
  function f1(x){if(x>=20)return String(Math.round(x));var r=Math.round(x*10)/10;return String(r%1?r:Math.round(r));}
  function sec(m,s){return (+m)*60+(+s);}
  function mmss(t){t=Math.round(t);return Math.floor(t/60)+':'+('0'+t%60).slice(-2);}
  function pc(m,s){return mmss(sec(m,s)*K);}
  function pr(a,b,c,d){return pc(a,b)+(c?'–'+pc(c,d):'');}
  function conv(t){
    if(!mi||!t||!/km|Km|KM|kilomet|\d:\d\d|last \d/.test(t))return t;
    return t
      .replace(/(\d{1,2}):(\d\d)(?:\s?[–-]\s?(\d{1,2}):(\d\d))?\s?\/\s?km\b/g,function(_,a,b,c,d){return pr(a,b,c,d)+'/mi';})
      .replace(/(\d+)(?:\s?[–-]\s?(\d+))?\s?s\/km\b/g,function(_,a,b){return Math.round(a*K)+(b?'–'+Math.round(b*K):'')+' s/mi';})
      .replace(/\b(at|@|then|them to) (\d):(\d\d)(?:\s?[–-]\s?(\d):(\d\d))?(?![\d:\/–-]|\s?\/|\s?[AaPp]\.?[Mm]\b)/g,function(_,w,a,b,c,d){return w+' '+pr(a,b,c,d)+'/mi';})
      .replace(/^(\s*)(\d):(\d\d)[–-](\d):(\d\d)(\s*)$/,function(_,s1,a,b,c,d,s2){return s1+pr(a,b,c,d)+'/mi'+s2;})
      .replace(/\b(\d):(\d\d) race pace/g,function(_,a,b){return pc(a,b)+'/mi race pace';})
      .replace(/(\d+) seconds per km\b/g,function(_,a){return Math.round(a*K)+' seconds per mi';})
      .replace(/\blast (\d+)(?= at)/g,function(_,a){return 'last '+f1(a/K)+' mi';})
      .replace(/(\d+(?:\.\d+)?)\s?[–-]\s?(\d+(?:\.\d+)?)\s?km\b/g,function(_,a,b){return Math.round(a/K/10)*10+'–'+Math.round(b/K/10)*10+' mi';})
      .replace(/(\d+(?:\.\d+)?)\s?km\b/g,function(_,a){return f1(a/K)+' mi';})
      .replace(/\b([Kk])m (\d+)(?:–(\d+))?/g,function(_,k,a,b){return (k==='K'?'Mile ':'mile ')+Math.max(1,Math.round(a/K))+(b?'–'+Math.max(1,Math.round(b/K)):'');})
      .replace(/\bKM\b/g,'MI').replace(/\bKm\b/g,'Mi').replace(/\bkm\b/g,'mi')
      .replace(/\b[Kk]ilomet(?:re|er)s\b/g,'miles').replace(/\b[Kk]ilomet(?:re|er)\b/g,'mile');
  }
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1};
  function walk(n){
    if(n.nodeType===3){var v=n.nodeValue,c=conv(v);if(c!==v)n.nodeValue=c;return;}
    if(n.nodeType!==1||SKIP[n.nodeName]||(n.closest&&n.closest('[data-units-skip]')))return;
    for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
  }
  window.T47U={
    mi:mi,
    unit:mi?'mi':'km',
    /* typed distance -> km for storage */
    toKm:function(x){return x==null||isNaN(x)?x:(mi?Math.round(x*K*100)/100:x);},
    /* typed pace "m:ss" -> per-km "m:ss" for storage */
    paceToKm:function(p){var m=/^(\d{1,2}):(\d\d)$/.exec((p||'').trim());return mi&&m?mmss(sec(m[1],m[2])/K):p;},
    /* km number -> rounded number in the chosen unit, for dials and charts */
    d:function(x){return mi?Math.round(x/K):Math.round(x);},
    conv:conv
  };
  var css='.t47u{display:inline-flex;gap:0;margin-right:8px;border:1px solid rgba(159,216,255,.35);border-radius:999px;overflow:hidden;vertical-align:middle}'+
    '.t47u button{all:unset;cursor:pointer;font:inherit;font-size:10px;letter-spacing:.08em;padding:2px 7px;color:#7f8fb5}'+
    '.t47u button.on{background:rgba(159,216,255,.18);color:#9fd8ff;font-weight:700}';
  function set(u){try{localStorage.setItem(KEY,u);}catch(e){}location.reload();}
  function mount(){
    document.querySelectorAll('[data-units]').forEach(function(h){
      if(h.querySelector('.t47u'))return;
      var w=document.createElement('span');w.className='t47u';w.setAttribute('data-units-skip','');w.setAttribute('role','group');w.setAttribute('aria-label','Distance units');
      ['km','mi'].forEach(function(u){var b=document.createElement('button');b.type='button';b.textContent=u.toUpperCase();if((u==='mi')===mi){b.className='on';b.setAttribute('aria-pressed','true');}b.onclick=function(){if((u==='mi')!==mi)set(u);};w.appendChild(b);});
      h.appendChild(w);
    });
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    if(!mi)return;
    document.querySelectorAll('input[placeholder]').forEach(function(i){var m=/^(\d{1,2}):(\d\d)$/.exec(i.placeholder);if(m&&/pace/i.test(i.id))i.placeholder=pc(m[1],m[2]);});
    walk(document.body);
    new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk);});})
      .observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
