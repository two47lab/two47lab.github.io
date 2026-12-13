/* 2:47 Lab plan app, Dec 13 2026 design: four tabs (Run, Fuel, AI Recharge, Progress) built from a plan page's own sections.
   Load last, after the page's inline scripts. It only moves and adds markup; logging, KM|MI, offline,
   coach emails and the recorded voice briefs keep running from the page's own code. */
(function(){
var $i=function(id){return document.getElementById(id)},W0=document.querySelector('.w');if(!W0||typeof W==='undefined')return;
var H=function(t,c,html){var e=document.createElement(t);if(c)e.className=c;if(html!=null)e.innerHTML=html;return e};
var e2=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
document.body.classList.remove('fuel','rec');document.body.classList.add('app2');
var NW=W.length;
/* ---------- header + tabs ---------- */
var h1=W0.querySelector('h1'),goalTxt=h1&&h1.querySelector('span')?h1.querySelector('span').textContent.trim():'',raceTxt=h1?h1.childNodes[0].textContent.trim():'';
var top=H('div','a2top','<span class="a2l">2:47 LAB</span><span class="wk" id="a2Wk"></span>');
var u=document.querySelector('[data-units]');if(u)top.querySelector('.a2l').appendChild(u);
W0.insertBefore(top,W0.firstChild);
var TABS=[['run','Run','<path d="M13 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 21l3-6 3 2v5M10 15l1-5 4 2 3-1M8 9l3-1"/>'],['fuel','Fuel','<path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-2 6 0 8v10"/>'],['rec','AI Recharge','<path d="M3 9h15v6H3zM21 11v2M7 11v2M10 11v2"/>'],['prog','Progress','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>']];
var P={};TABS.forEach(function(t){P[t[0]]=H('section','a2tab');P[t[0]].id='a2-'+t[0]});
TABS.slice().reverse().forEach(function(t){W0.insertBefore(P[t[0]],top.nextSibling)});
var bar=H('nav','a2bar','<div>'+TABS.map(function(t){return'<button type="button" data-t="'+t[0]+'"><svg viewBox="0 0 24 24">'+t[2]+'</svg>'+t[1]+'</button>'}).join('')+'</div>');
document.body.appendChild(bar);
function mv(tab){for(var i=1;i<arguments.length;i++){var a=arguments[i],el=typeof a==='string'?(a.charAt(0)==='#'?$i(a.slice(1)):W0.querySelector(a)):a;if(el)P[tab].appendChild(el)}}
/* Run */
var dt=H('p','a2date');dt.id='a2Date';mv('run',dt,h1,'.core','#calfAlert','#chk','.dials','#recap','#brief','#week','#log');
var pc=$i('paces');if(pc)mv('run',pc);
mv('run','#qNext','.qh','#qGuides');
var gp=document.querySelector('#qGuides [data-open="paces"]');if(gp)gp.remove();
/* Fuel */
P.fuel.appendChild(H('div','','<div class="a2h">Fuel</div><p class="a2s">Linked to today\u2019s run.</p>'));
var fh=H('div','a2fh');fh.id='a2FuelH';P.fuel.appendChild(fh);
var fu=$i('fuel');if(fu){var fl=$i('fLink');mv('fuel',fu);var gel=H('div','a2gel');gel.id='a2Gel';var det=fu.querySelector('details.more');var gh=H('h3','h3','Race fuel practice');fu.insertBefore(gh,det||null);fu.insertBefore(gel,det||null);
 var h2f=fu.querySelector('h2');if(h2f)h2f.innerHTML='This week';var st=$i('fStrip');if(st&&fl)fu.insertBefore(st,fl)}
/* Recharge */
P.rec.appendChild(H('div','','<div class="a2h">AI Recharge</div><p class="a2s">How you feel shapes today\u2019s run.</p>'));
var rc=$i('rec');if(rc){mv('rec',rc);var h2r=rc.querySelector('h2');if(h2r)h2r.innerHTML='Today'}
var db2=H('div','');db2.id='a2Deb';P.rec.appendChild(db2);
try{if(typeof RC!=='undefined'&&RC.kit&&!RC.kit.some(function(k){return/Tired/.test(k[1])}))RC.kit.push(['i-moon','What Tired changes','Tap Tired and the plan turns a hard session into an easy 30\u201340 min or rest. Easy days get shorter. The voice brief says the same.'])}catch(e){}
/* Progress */
P.prog.appendChild(H('div','','<div class="a2h">Progress</div><p class="a2s">'+e2(raceTxt)+(goalTxt?' \u00b7 '+e2(goalTxt):'')+'</p>'));
P.prog.appendChild(H('div','a2c','<div class="a2k">Predicted finish</div><div id="a2Pred"></div>'));
P.prog.appendChild(H('div','a2c a2ch','<div class="a2k">Plan vs actual \u00b7 '+NW+' weeks</div><div id="a2Chart"></div><div class="a2lg"><span><i style="background:#1d2a3a;border:1px solid #3d5a73"></i>Plan</span><span><i style="background:#a493ff"></i>You</span></div>'));
P.prog.appendChild(H('div','a2c a2wk','<div class="a2k" id="a2WkT">This week</div><div id="a2Week"></div>'));
var sb=$i('sendBtn');if(sb&&getComputedStyle(sb).display!=='none'){var tp=sb.nextElementSibling;var sc=H('div','a2c');sc.appendChild(sb);if(tp&&tp.classList.contains('tip'))sc.appendChild(tp);sb.style.marginTop='0';P.prog.appendChild(sc)}
mv('prog','#hOpen');
var fp=H('button','hcard','<svg><use href="#i-road"/></svg><b>Full plan</b><span>All '+NW+' weeks, day by day</span><i>\u203a</i>');fp.type='button';fp.setAttribute('data-open','plan');P.prog.appendChild(fp);
mv('prog','#blk','.note','.small');
/* ---------- tab switching ---------- */
var KEY='two47-tab';
function show(t){if(!P[t])t='run';TABS.forEach(function(x){P[x[0]].classList.toggle('on',x[0]===t)});[].forEach.call(bar.querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.t===t)});try{localStorage.setItem(KEY,t)}catch(e){}window.scrollTo(0,0)}
bar.onclick=function(e){var b=e.target.closest('button');if(!b)return;try{if(typeof qClose==='function')qClose()}catch(x){}show(b.dataset.t)};
try{window.setMode=function(m){show(m==='fuel'?'fuel':m==='rec'?'rec':'run')};setMode=window.setMode}catch(e){}
var t0='run';try{t0=localStorage.getItem(KEY)||'run'}catch(e){}show(t0);
/* ---------- voice labels: big "Start pre-run brief" / "Play run debrief" buttons ---------- */
try{if(typeof vbox==='function'){var _vb=vbox;vbox=function(k){return _vb(k).replace('>Pre-run brief<','>Start pre-run brief<').replace('>Run debrief<','>Play run debrief<')}}}catch(e){}
try{if(typeof paintR==='function'){paintR=function(kind){[].forEach.call(document.querySelectorAll('.vbx[data-k="'+kind+'"]'),function(el){var on=SPK===kind,b=el.querySelector('.vplay');el.classList.toggle('on',on);b.textContent=on?'\u25a0':'\u25b6'})}}}catch(e){}
document.addEventListener('click',function(e){var t=e.target.closest('.vtop');if(!t||e.target.closest('.vplay'))return;var b=t.querySelector('.vplay');if(b)b.click()});
var DEBK=null;db2.addEventListener('click',function(){if(DEBK)try{DEB=DEBK}catch(e){}},true);
/* ---------- renderers ---------- */
var dn=function(d){return['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(d.getDay()+6)%7]};
var U=function(x){return window.T47U?T47U.d(x):Math.round(x)},UN=function(){return window.T47U?T47U.unit:'km'};
function wkAct(){var a=[];for(var i=0;i<NW;i++)a.push(0);Object.keys(RUNS).forEach(function(k){var r=RUNS[k],w=r.week||(wOf(new Date(r.date+'T12:00:00'))+1);if(w>=1&&w<=NW&&r.km)a[w-1]+=+r.km});return a}
function hms(s){return Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')}
function head(){var pre=mid(now)<PSTART;$i('a2Wk').textContent=pre?'STARTS '+fmt(PSTART).toUpperCase():cur>=NW?'RACE DONE':'WEEK '+(cur+1)+' OF '+NW;
 $i('a2Date').textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}
var FH={key:['Hard day: more carbs','Carbs before and after, and more at lunch and dinner.'],long:['Long run day: fuel up','Carbs before, practise your fuel on the run, recover with carbs and protein.'],easy:['Easy day: normal meals','No special fuel. Protein, veg and a fist of carbs.'],rest:['Rest day: lighter on carbs','Protein and veg first. Catch up on water and sleep.'],carb:['Carb-up day: carbs at every meal','Simple, familiar food. Less fibre and fat.'],race:['Race day: the plan you practised','Breakfast 2\u20133 h before, gels on the course.']};
function fuel(){if(typeof fuelType!=='function')return;var d=mid(now)<PSTART?PSTART:mid(now),t=fuelType(d),f=(typeof FU!=='undefined'&&FU[t])||{c:'#a493ff'},s=session(d),x=FH[t]||FH.easy;
 fh.style.setProperty('--z',f.c);fh.innerHTML='<b>'+x[0]+'</b><span>'+(mid(now)<PSTART?'First plan day, '+fmt(PSTART)+': ':'Today: ')+e2(s&&s.run?s.text:'Rest')+'. '+x[1]+'</span>';
 var g=$i('a2Gel');if(!g)return;var first=-1,rows=[];W.forEach(function(w,i){w[4].forEach(function(e){if(/gel/i.test(e[1])){if(first<0)first=i;rows.push([i,e[1]])}})});
 var wi=Math.max(0,cur),hh='';
 if(first<0){g.innerHTML='<p class="tip">Practise your race-day drink and any gels on long runs over 75 minutes.</p>';return}
 hh+='<div class="g'+(wi>=first?' on':'')+'"><i>Week '+(first+1)+'</i><div>First gel on the long run'+(wi<first?' \u00b7 in '+(first-wi)+(first-wi>1?' weeks':' week'):'')+'. Same brand you\u2019ll race with, with water.</div></div>';
 rows.slice(1).forEach(function(r){hh+='<div class="g'+(wi===r[0]?' on':'')+'"><i>Week '+(r[0]+1)+'</i><div>'+e2(r[1])+'</div></div>'});
 var rd=typeof FU!=='undefined'&&FU.race&&FU.race.r.filter(function(r){return r[0]==='During'})[0];if(rd)hh+='<div class="g"><i>Race</i><div>'+e2(rd[1])+'</div></div>';
 g.innerHTML=hh}
function deb(){var el=$i('a2Deb');if(!el)return;var k=null;try{if(DEB&&RUNS[DEB]&&RUNS[DEB].eff)k=DEB}catch(e){}
 if(!k){Object.keys(RUNS).sort().forEach(function(d){var r=RUNS[d];if(r.eff&&r.status!=='skipped')k=d})}
 DEBK=k;
 if(typeof vbox!=='function'){el.innerHTML='';return}
 if(!k){el.innerHTML='<div class="vbx a2off"><div class="a2btn">\u25b6 Play run debrief</div><p class="vtx" style="color:var(--mu)">Log a run and tap how hard it felt. Your spoken debrief shows up here.</p></div>';return}
 var sv=DEB;try{DEB=k}catch(e){}var h=vbox('post');try{DEB=sv}catch(e){}
 el.innerHTML=h.replace('<p class="vtx">','<p class="vtx"><span style="color:var(--mu)">'+e2(new Date(k+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}))+' \u00b7 </span>')}
function pred(){var el=$i('a2Pred');if(!el||typeof predict!=='function')return;var list=Object.keys(RUNS).map(function(k){return RUNS[k]}).sort(function(a,b){return a.date<b.date?-1:1});
 var p=predict(list),gm=/(\d:\d\d(?::\d\d)?)/.exec(goalTxt),tt=list.filter(function(r){return/5K test|time trial/i.test(r.planned||'')&&r.time}).pop();
 var tw=-1,tg='';W.forEach(function(w,i){w[4].forEach(function(e){if(tw<0&&/time trial|5K test/i.test(e[1])){tw=i;var m=/on track: ([\d:]+)/.exec(e[1]);tg=m?m[1]:''}})});
 el.innerHTML='<div class="a2pred"><div class="p"><b>'+(p.n<3?'~':'')+hms(p.pred)+'</b><span>Predicted</span><small>\u00b1'+Math.max(1,Math.round(p.rng/60))+' min</small></div><div><b>'+(gm?gm[1]:'\u2013')+'</b><span>Goal</span><small>'+e2(goalTxt)+'</small></div><div><b>'+(tt?e2(tt.time):tg||'\u2013')+'</b><span>5K test</span><small>'+(tt?'Your result':tw>=0?'Week '+(tw+1)+' target':'')+'</small></div></div>'+
  '<p class="a2st" style="--z:'+p.col+'"><b>'+e2(p.st)+'.</b> '+e2(p.tip)+'</p>'}
function chart(){var el=$i('a2Chart');if(!el)return;var a=wkAct(),mx=10;W.forEach(function(w,i){mx=Math.max(mx,w[2],a[i])});mx=Math.ceil(mx/10)*10;
 var X0=8,BW=(324-X0)/NW,Y=function(v){return 118-v/mx*104},g='',PHN=['','Base','Build','Sharpen','Race'];
 [mx/2,mx].forEach(function(v){g+='<line x1="'+X0+'" x2="332" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="rgba(255,255,255,.06)"/><text x="332" y="'+(Y(v)-3)+'" fill="#8b93a7" font-size="8" text-anchor="end">'+U(v)+' '+UN()+'</text>'});
 W.forEach(function(w,i){var x=X0+i*BW+2,bw=BW-4,c=i===cur;g+='<rect x="'+x+'" y="'+Y(w[2])+'" width="'+bw+'" height="'+(118-Y(w[2]))+'" rx="3" fill="#1d2a3a" stroke="'+(c?'#f3f5fa':'#3d5a73')+'" stroke-width="'+(c?1.2:.8)+'"/>';
  if(a[i]>0)g+='<rect x="'+(x+2)+'" y="'+Y(Math.min(a[i],mx))+'" width="'+(bw-4)+'" height="'+(118-Y(Math.min(a[i],mx)))+'" rx="2" fill="#a493ff"/>';
  g+='<text x="'+(x+bw/2)+'" y="129" fill="'+(c?'#f3f5fa':'#8b93a7')+'" font-size="7.5" text-anchor="middle"'+(c?' font-weight="700"':'')+'>'+(i+1)+'</text>'});
 var s=0;for(var i=1;i<=NW;i++){if(i===NW||W[i][1]!==W[s][1]){var x1=X0+s*BW+2,x2=X0+i*BW-2,ph=W[s][1];g+='<line x1="'+x1+'" x2="'+x2+'" y1="137" y2="137" stroke="'+(['','#3d5a73','#6a98bd','#9fd8ff','#a493ff'][ph]||'#6a98bd')+'" stroke-width="3" stroke-linecap="round"/><text x="'+((x1+x2)/2)+'" y="149" fill="#8b93a7" font-size="8" text-anchor="middle">'+(PHN[ph]||'')+'</text>';s=i}}
 el.innerHTML='<svg viewBox="0 0 340 152" role="img" aria-label="Planned and actual distance for each week">'+g+'</svg>'}
function week(){var el=$i('a2Week');if(!el)return;var pre=mid(now)<PSTART,wi=Math.max(0,Math.min(NW-1,pre?0:cur)),a=new Date(start.getTime()+wi*7*DAY),tk=dkey(now),act=wkAct()[wi]||0,h='',n=0,d0=0;
 $i('a2WkT').textContent='This week \u00b7 week '+(wi+1)+' \u00b7 '+W[wi][0];
 for(var i=0;i<7;i++){var d=new Date(a.getTime()+i*DAY+3600e3),s=session(mid(d)),L=RUNS[dkey(mid(d))],run=s&&s.run&&!s.opt;if(run)n++;if(run&&L&&L.status!=='skipped')d0++;
  var mk=L?(L.status==='done'?'<u class="d">\u2713 done</u>':L.status==='partial'?'<u class="p">\u25d0 partly</u>':'<u>\u2715 skipped</u>'):run&&mid(d)<mid(now)?'<u>not logged</u>':'';
  h+='<div class="row'+(dkey(mid(d))===tk?' t':'')+'"><i>'+dn(d)+'</i><span>'+e2(s?s.text.replace(/\s*\(.*$/,''):'Rest')+'</span>'+mk+'</div>'}
 el.innerHTML='<div class="a2wh"><span>'+d0+' of '+n+' runs</span><b>'+U(act)+' / '+U(W[wi][2])+' '+UN()+'</b></div><div class="a2bar2"><i style="width:'+Math.min(100,Math.round(act/W[wi][2]*100))+'%"></i></div>'+h}
function a2(){[head,fuel,deb,pred,chart,week].forEach(function(f){try{f()}catch(e){if(window.console)console.warn('plan-app',f.name,e)}})}
try{if(typeof renderVoice==='function'){var _rv=renderVoice;renderVoice=function(){_rv();try{deb()}catch(e){}}}}catch(e){}
try{var _ra=renderAll;renderAll=function(){_ra();a2()}}catch(e){}
try{renderAll()}catch(e){a2()}
})();
