/* Turns on offline support for a 2:47 Lab plan page (only the page that loads this file). */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
  addEventListener('load',function(){
    var p=location.pathname,scope=p.indexOf('/p/')===0?p.replace(/[^/]*$/,''):p;
    navigator.serviceWorker.register('/sw.js',{scope:scope}).catch(function(){});
  });
}
