/* 2:47 Lab share tiles (Dec 13 2026). Draws a 1080x1350 image in the plan-app look (black, violet + blues,
   Inter) and opens the phone's share sheet (Instagram, Messages, Save image). If the phone can't share files,
   it shows the image to press-and-hold and save. Used by plan-app.js (week done, challenge) and challenge.html.
   T47Tile.share({top, ringLabel, big, sub, frac, stats:[[value,label],...], line, foot, file}) */
(function(){
var VI='#a493ff',BL='#6e96ff',FB='#96aad7',MU='#8c92a8',TX='#eceef6',TRK='#1e1f2e',BG='#06070b',F='Inter,-apple-system,system-ui,sans-serif';
function fit(c,t,size,w,weight){c.font=(weight||600)+' '+size+'px '+F;while(c.measureText(t).width>w&&size>20){size-=2;c.font=(weight||600)+' '+size+'px '+F}return size}
function draw(o){var cv=document.createElement('canvas'),W=1080,H=1350;cv.width=W;cv.height=H;var c=cv.getContext('2d');
 c.fillStyle=BG;c.fillRect(0,0,W,H);
 var g=c.createRadialGradient(W/2,520,0,W/2,520,760);g.addColorStop(0,'rgba(40,32,80,.95)');g.addColorStop(1,'rgba(6,7,11,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.textBaseline='middle';
 /* header: 2:47 LAB + kicker */
 c.textAlign='left';c.fillStyle=TX;c.font='700 44px '+F;c.fillText('2:47 LAB',84,112);
 c.textAlign='right';c.fillStyle=MU;c.font='500 32px '+F;c.fillText((o.top||'').toUpperCase(),W-84,112);
 /* ring */
 var cx=W/2,cy=520,r=300,f=Math.max(0,Math.min(1,o.frac==null?1:o.frac));
 c.lineWidth=24;c.strokeStyle=TRK;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.stroke();
 if(f>0){c.strokeStyle=VI;c.lineCap='round';c.beginPath();c.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*f);c.stroke();c.lineCap='butt'}
 c.textAlign='center';c.fillStyle=MU;c.font='500 34px '+F;c.fillText((o.ringLabel||'').toUpperCase(),cx,cy-120);
 c.fillStyle=TX;var bs=fit(c,o.big||'',150,480,700);c.fillText(o.big||'',cx,cy-10);
 if(o.sub){c.fillStyle=VI;fit(c,o.sub,52,470,500);c.fillText(o.sub,cx,cy+105)}
 /* stats */
 var st=(o.stats||[]).slice(0,3),n=st.length,cw=912/(n||1);
 st.forEach(function(s,i){var x=84+cw*i+cw/2,col=i===n-1?VI:TX;c.fillStyle='#12131c';rr(c,84+cw*i+(i?8:0),900,cw-(n>1?8:0)-(i?0:0),170,30);c.fill();
  c.fillStyle=col;fit(c,String(s[0]),66,cw-40,700);c.fillText(String(s[0]),x,965);c.fillStyle=MU;c.font='400 28px '+F;c.fillText(s[1],x,1025)});
 /* line + footer */
 c.fillStyle=TX;fit(c,o.line||'',54,912,600);c.fillText(o.line||'',W/2,1160);
 c.fillStyle=VI;c.font='600 36px '+F;c.fillText(o.foot||'Trained with 2:47 Lab',W/2,1238);
 c.fillStyle=MU;c.font='400 28px '+F;c.fillText('two47lab.github.io',W/2,1290);
 return cv}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function sheet(url,name){var old=document.getElementById('t47ts');if(old)old.remove();
 var d=document.createElement('div');d.id='t47ts';d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(6,7,11,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;font-family:'+F;
 d.innerHTML='<img src="'+url+'" alt="Your share tile" style="max-width:100%;max-height:70vh;border-radius:14px"><p style="color:'+TX+';font-size:14px;margin:16px 0 4px;text-align:center">Press and hold the image to save it, then share it on Instagram.</p>'+
  '<a href="'+url+'" download="'+name+'" style="color:'+VI+';font-size:14px;margin:6px 0 14px">Download image</a><button type="button" style="background:none;border:1px solid '+VI+';color:'+VI+';border-radius:13px;padding:11px 28px;font:600 14px '+F+'">Close</button>';
 d.querySelector('button').onclick=function(){d.remove()};document.body.appendChild(d)}
function blobOf(u){var p=u.split(','),bin=atob(p[1]),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:'image/png'})}
/* draws and shares in the same tap (Safari needs that), so fonts are loaded ahead of time */
try{if(document.fonts&&document.fonts.load){document.fonts.load('700 40px Inter');document.fonts.load('500 40px Inter');document.fonts.load('400 40px Inter')}}catch(e){}
function share(o){var name=(o.file||'two47-tile')+'.png',u=draw(o).toDataURL('image/png'),b=blobOf(u),file=null;
 try{file=new File([b],name,{type:'image/png'})}catch(e){}
 if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(function(e){if(e&&e.name!=='AbortError')sheet(u,name)})}
 else sheet(u,name)}
window.T47Tile={draw:draw,share:share};
})();
