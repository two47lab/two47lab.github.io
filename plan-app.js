/* 2:47 Lab plan app v2 (Dec 13 2026). Draws Jorge's approved mockups (Run, Fuel, Recharge, Progress) from the
   plan page's own data, and moves the page's working parts (logging, week, guides, units, history) below them.
   Load last, after the page's inline scripts. Logging, KM|MI, offline, coach emails and recorded voice keep
   running from the page's own code. Spec: agents/scout/ship/SCOUT-011/app2/mockup-spec.md */
(function(){
var $i=function(id){return document.getElementById(id)},W0=document.querySelector('.w');if(!W0||typeof W==='undefined')return;
var H=function(t,c,html){var e=document.createElement(t);if(c)e.className=c;if(html!=null)e.innerHTML=html;return e};
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
document.body.classList.remove('fuel','rec');document.body.classList.add('app2');
var NW=W.length,VI='#a493ff',BL='#6e96ff',FB='#96aad7',MU='#8c92a8',TX='#eceef6',TRK='#1e1f2e',PLN='#24263a';
var ZCOL={green:VI,yellow:BL,red:FB},ZN={green:'Good',yellow:'OK',red:'Tired'};
var h1=W0.querySelector('h1'),goalTxt=h1&&h1.querySelector('span')?h1.querySelector('span').textContent.trim():'',raceTxt=h1?h1.childNodes[0].textContent.trim():'';
var phl=[].map.call(document.querySelectorAll('.phl span'),function(s){return s.textContent.trim()});if(phl.length<4)phl=['Base','Build','Race-specific','Taper'];
/* ---------- skeleton ---------- */
var TABS=[['run','Run'],['fuel','Fuel'],['rec','Recharge'],['prog','Progress']],P={};
TABS.forEach(function(t){var s=H('section','a2tab');s.id='a2-'+t[0];P[t[0]]=s;W0.appendChild(s)});
function hdr(tab,glowY,glowA){return'<div class="a2glow" style="background:radial-gradient(circle at 50% '+glowY+'px,rgba('+glowA+') 0,rgba(6,7,11,0) '+(glowY>250?230:250)+'px)"></div><div class="a2hd"><div class="a2hl"><b>2:47 LAB</b><span data-units></span></div><span class="a2wk"></span></div>'}
P.run.innerHTML=hdr('run',320,'40,32,80,.85')+'<p class="a2d a2date"></p><h1 class="a2t">'+E(raceTxt)+'</h1><p class="a2t v">'+E(goalTxt)+'</p>'+
 '<svg class="a2ring" id="a2Ring" viewBox="-119 -119 238 238"></svg><p class="a2q">How do you feel today?</p><div class="a2feel" id="a2Feel">'+
 [['green','Good',VI],['yellow','OK',BL],['red','Tired',FB]].map(function(x){return'<button type="button" data-z="'+x[0]+'" style="--c:'+x[2]+'">'+x[1]+'</button>'}).join('')+'</div>'+
 '<div class="a2stats"><div><b id="a2Km">–</b><span>km this week</span></div><div><b id="a2Str">0</b><span>day streak</span></div><div class="v"><b id="a2Pr">–</b><span>predicted</span></div></div>'+
 '<a class="a2z" data-open="paces"><p>Pace zones</p><div class="bars"><i style="background:#3c466e"></i><i style="background:#5069be"></i><i style="background:#6e96ff"></i><i style="background:#8c8cff"></i><i style="background:#a493ff"></i></div><div class="lab"><span>Easy</span><span>Steady</span><span>Race</span><span>Threshold</span><span>Intervals</span></div></a>'+
 '<button type="button" class="a2go" id="a2Brief" data-a2v="pre" style="margin-top:26px">Start pre-run brief</button><p class="a2vs" id="a2BriefT"></p><div class="a2more" id="a2MoreRun"><h4>Log a run, your week and guides</h4></div>';
P.fuel.innerHTML=hdr('fuel',200,'34,28,70,.8')+'<p class="a2d a2date"></p><h1 class="a2t">Fuel</h1><p class="a2t v" id="a2FuelH"></p><div class="a2chips" id="a2Chips"></div>'+
 '<div class="a2c" style="margin-top:23px;min-height:140px" id="a2FuelC"></div>'+
 '<div class="a2c" style="margin-top:17px;min-height:167px"><h3 class="b">Every day</h3><div class="a2r"><i>Protein</i><span>A palm-sized portion each meal</span></div><div class="a2r"><i>Drink</i><span>Pale yellow is the goal</span></div><div class="a2r"><i>Plate</i><span>Half veg and fruit</span></div><div class="a2r"><i>Tonight</i><span>Familiar food, easy on fibre</span></div></div>'+
 '<div class="a2c" style="margin-top:20px;min-height:83px"><h3>Race fuel practice</h3><p id="a2Gel"></p></div><p class="a2foot">General sports-nutrition guidance, not a medical diet.</p>';
P.rec.innerHTML=hdr('rec',200,'34,28,70,.8')+'<p class="a2d a2date"></p><h1 class="a2t">AI Recharge</h1><svg class="a2rr" id="a2RRing" viewBox="-85 -85 170 170" style="margin-top:28px"></svg>'+
 '<p class="a2fl" style="margin-top:12px">Last 7 days · how you felt</p><div class="a2fb" id="a2FB" style="height:90px"></div><div class="a2fd" id="a2FD"></div>'+
 '<div class="a2lgd" style="margin-top:14px"><span style="--c:'+VI+'">Good</span><span style="--c:'+BL+'">OK</span><span style="--c:'+FB+'">Tired</span></div>'+
 '<div class="a2c" style="margin-top:17px;min-height:137px"><h3>Your recharge toolkit</h3><div class="a2r"><i>Sleep</i><span>7+ hours tonight</span></div><div class="a2r"><i>Legs</i><span>20 min calf + hamstring care</span></div><div class="a2r"><i>Feel Tired?</i><span>Today turns easy, not fast</span></div></div>'+
 '<button type="button" class="a2go" id="a2Deb" data-a2v="post" style="margin-top:16px">Play run debrief</button><p class="a2vs" id="a2DebT"></p><div class="a2more" id="a2MoreRec"><h4>Today, linked to your plan</h4></div>';
P.prog.innerHTML=hdr('prog',200,'34,28,70,.8')+'<p class="a2d" id="a2Left"></p><h1 class="a2t">Progress</h1><div class="a2tiles"><div><b id="a2P1">–</b><span>predicted</span></div><div><b id="a2P2">–</b><span>goal</span></div><div><b id="a2P3">–</b><span id="a2P3l">5K test</span></div></div>'+
 '<p class="a2pk">Plan km vs your km</p><svg class="a2ch" id="a2Chart" viewBox="0 0 342 228"></svg>'+
 '<div class="a2c" style="margin-top:16px;min-height:167px"><h3>This week</h3><div id="a2Wk"></div></div><a class="a2go o" id="a2Send" href="#" style="margin-top:19px">Send this week to coach</a><div class="a2more" id="a2MoreProg"><h4>History and full plan</h4></div>';
var bar=H('nav','a2bar','<div>'+TABS.map(function(t){return'<button type="button" data-t="'+t[0]+'"><span>'+t[1]+'</span></button>'}).join('')+'</div>');document.body.appendChild(bar);
/* ---------- move the page's working parts below the mockup content ---------- */
function mv(box){for(var i=1;i<arguments.length;i++){var a=arguments[i],el=typeof a==='string'?(a.charAt(0)==='#'?$i(a.slice(1)):W0.querySelector(a)):a;if(el)box.appendChild(el)}}
var mr=$i('a2MoreRun'),units=document.querySelector('[data-units]');
mv(mr,'#calfAlert','#log','#week','#qNext','.qh','#qGuides');
if(units){var ur=H('div','a2units','<span>Distances in</span>');ur.appendChild(units);mr.appendChild(ur)}
mv($i('a2MoreRec'),'#rCards');
mv($i('a2MoreProg'),'#hOpen');
var fp=H('button','hcard','<b>Full plan</b><span>All '+NW+' weeks, day by day</span><i>›</i>');fp.type='button';fp.setAttribute('data-open','plan');$i('a2MoreProg').appendChild(fp);
mv($i('a2MoreProg'),'#blk','.note','.small');
/* ---------- share tiles + monthly challenge (Dec 13) ---------- */
var shx=H('div','a2more a2share','<h4>Share and challenge</h4><div class="a2c" id="a2Ch"></div><button type="button" class="hcard" id="a2WkTile"><b id="a2WkTileB">Share your week</b><span id="a2WkTileS"></span><i>›</i></button>');P.prog.appendChild(shx);
var sb=$i('sendBtn');if(!sb||getComputedStyle(sb).display==='none')$i('a2Send').style.display='none';
/* ---------- tabs ---------- */
var KEY='two47-tab';
function show(t){if(!P[t])t='run';TABS.forEach(function(x){P[x[0]].classList.toggle('on',x[0]===t)});[].forEach.call(bar.querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.t===t)});try{localStorage.setItem(KEY,t)}catch(e){}window.scrollTo(0,0)}
bar.onclick=function(e){var b=e.target.closest('button');if(!b)return;try{if(typeof qClose==='function')qClose()}catch(x){}show(b.dataset.t)};
try{setMode=function(m){show(m==='fuel'?'fuel':m==='rec'?'rec':'run')}}catch(e){}
var t0='run';try{t0=localStorage.getItem(KEY)||'run'}catch(e){}show(t0);
/* ---------- feel + voice ---------- */
$i('a2Feel').onclick=function(e){var b=e.target.closest('button');if(!b||typeof saveChk!=='function')return;saveChk(b.dataset.z,null)};
var VL={pre:'Start pre-run brief',post:'Play run debrief'},VT={pre:'a2BriefT',post:'a2DebT'};
try{if(typeof paintR==='function'){var _pr=paintR;paintR=function(kind){try{_pr(kind)}catch(e){}[].forEach.call(document.querySelectorAll('[data-a2v="'+kind+'"]'),function(b){b.textContent=SPK===kind?'■  Stop':VL[kind]})}}}catch(e){}
var VK='pre';try{if(typeof vToast==='function')vToast=function(t){var el=$i(VT[VK]);if(el)el.textContent=t}}catch(e){}
function lastDeb(){var k=null;Object.keys(RUNS).sort().forEach(function(d){var r=RUNS[d];if(r.eff&&r.status!=='skipped')k=d});return k}
function play(kind){VK=kind;var el=$i(VT[kind]);if(typeof say!=='function'){if(el)el.textContent='Voice is not on this page.';return}
 if(kind==='post'){var k=null;try{k=DEB&&RUNS[DEB]&&RUNS[DEB].eff?DEB:lastDeb()}catch(e){k=lastDeb()}if(!k){if(el)el.textContent='Log a run and tap how hard it felt. Your debrief plays here.';return}try{DEB=k}catch(e){}}
 var r=null;try{r=compose(kind)}catch(e){}if(el)el.textContent=r&&r.text?r.text:'';say(kind)}
$i('a2Brief').onclick=function(){play('pre')};$i('a2Deb').onclick=function(){play('post')};
/* ---------- helpers ---------- */
var DNL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],DN3=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
var di=function(d){return(d.getDay()+6)%7};
var U=function(x){return window.T47U?T47U.d(x):Math.round(x)};
var KL={flame:'Tempo',bolt:'Intervals',road:'Long run',wave:'Steady',target:'Race pace',clock:'5K test',easy:'Easy run',calf:'Calf + hamstring',moon:'Rest',flag:'Race day'};
function kname(t,w){if(!t)return'Rest';if(/^Rest/.test(t))return'Rest';var k=kind(t);if(k==='target'&&/sim/i.test(t))return'Race sim';if(k==='bolt'){w=w||'';return/Threshold/i.test(w)?'Threshold':/HM Pace|Race Week/i.test(w)?'Race pace':'Intervals'}return KL[k]||'Run'}
function parts(s){var t=s?s.text:'';if(!s||!s.run&&!s.opt){var r=(t||'').replace(/^Rest\.?\s*/,'').replace(/^Day 1:\s*/,'');return{k:'Rest',m:'Rest',p:'',s:r?r.charAt(0).toUpperCase()+r.slice(1):''}}
 if(/^RACE/.test(t))return{k:'Race day',m:'Race day',p:'',s:raceTxt+(goalTxt?' · '+goalTxt:'')};
 if(s.opt)return{k:'Calf + hamstring',m:'Care day',p:'',s:t.replace(/^Calf and hamstring care,\s*/i,'').replace(/^plus /,'Plus ')};
 var x=t.replace(/^(Tempo|Race sim):\s*/,'').replace(/^(Easy|Steady|Long run|Tempo|Shakeout)\s+/,''),note='',pm=/\s*\(([^)]*)\)\s*$/.exec(x);if(pm){note=pm[1];x=x.slice(0,pm.index)}
 var seg=x.split(/,\s*/),m=seg[0],rest=seg.slice(1),p='',am=/^(.*?)\s+at\s+(.*)$/.exec(m);if(am){m=am[1];p='at '+am[2]}
 var pl=/^(.*?)\s*(\+.*)$/.exec(m);if(pl){m=pl[1];rest.unshift(pl[2])}
 if(!p){for(var i=0;i<rest.length;i++)if(/ at \d/.test(rest[i])){p=rest.splice(i,1)[0];break}}
 if(/\d:\d\d$/.test(p))p+=' /km';
 rest=rest.map(function(r){return r.replace(/^(\d+ (?:min|s)) easy$/,'$1 easy between')});
 return{k:kname(t,s.watch),m:m,p:p,s:rest.concat(note?[note]:[]).join(' · ')}}
function today(){var d=mid(now),pre=d<PSTART;if(pre){for(var i=0;i<10;i++){var x=new Date(PSTART.getTime()+i*DAY+3600e3),s=session(mid(x));if(s&&s.run)return{d:mid(x),s:s,pre:true}}}return{d:d,s:session(d),pre:false}}
function wkIdx(){return Math.max(0,Math.min(NW-1,mid(now)<PSTART?0:cur))}
function wkDays(wi){var a=[],s0=new Date(start.getTime()+wi*7*DAY);for(var i=0;i<7;i++)a.push(mid(new Date(s0.getTime()+i*DAY+3600e3)));return a}
function kmOf(wi){var t=0;Object.keys(RUNS).forEach(function(k){var r=RUNS[k],w=r.week||(wOf(new Date(r.date+'T12:00:00'))+1);if(w===wi+1&&r.km)t+=+r.km});return t}
function hms(s){return Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')}
function sz(str,base,max){var n=String(str).length;return n<=max?base:Math.max(base*.62,base*max/n)}
/* ---------- renderers ---------- */
function head(){var pre=mid(now)<PSTART,wl=pre?'STARTS '+fmt(PSTART).toUpperCase():cur>=NW?'RACE DONE':'WEEK '+(cur+1)+' OF '+NW,dl=DNL[di(now)]+', '+now.toLocaleDateString('en-US',{month:'short',day:'numeric'});
 [].forEach.call(document.querySelectorAll('.a2wk'),function(e){e.textContent=wl});[].forEach.call(document.querySelectorAll('.a2date'),function(e){e.textContent=dl});
 var n=Math.ceil((mid(race)-mid(now))/(7*DAY)),rd=race.toLocaleDateString('en-US',{month:'short',day:'numeric'});$i('a2Left').textContent=mid(now)>mid(race)?'Race done':n<=1?'Race week · '+rd:n+' weeks to '+rd}
function run(){var T=today(),p=parts(T.s),wi=wkIdx(),pk=W[wi][2],km=kmOf(wi),f=Math.max(.12,Math.min(1,km/pk)),C=2*Math.PI*110;
 var lab=(T.pre?'FIRST RUN':'TODAY')+' · '+p.k.toUpperCase(),g='<circle r="110" fill="none" stroke="'+TRK+'" stroke-width="8.67"/><circle r="110" fill="none" stroke="'+VI+'" stroke-width="8.67" stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90)"/>'+
  '<text y="-50" text-anchor="middle" dominant-baseline="middle" fill="'+MU+'" font-size="10.67">'+E(lab)+'</text>'+
  '<text y="-13" text-anchor="middle" dominant-baseline="middle" fill="'+TX+'" font-size="'+sz(p.m,30.67,10).toFixed(1)+'" font-weight="600">'+E(p.m)+'</text>'+
  (p.p?'<text y="20" text-anchor="middle" dominant-baseline="middle" fill="'+VI+'" font-size="'+sz(p.p,14.67,22).toFixed(1)+'">'+E(p.p)+'</text>':'')+
  (p.s?'<text y="'+(p.p?43:22)+'" text-anchor="middle" dominant-baseline="middle" fill="'+MU+'" font-size="'+sz(p.s,10.67,30).toFixed(1)+'">'+E(p.s)+'</text>':'');
 $i('a2Ring').innerHTML=g;
 var c=CHK[dkey(now)],z=c?c.zone:null,fe=$i('a2Feel');fe.classList.toggle('set',!!z);[].forEach.call(fe.children,function(b){b.classList.toggle('on',b.dataset.z===z)});
 $i('a2Km').textContent=mid(now)<PSTART?'0 / '+U(pk):U(km)+' / '+U(pk);var st=$i('cStreak');$i('a2Str').textContent=st?st.textContent:'0';
 try{var P2=predict(Object.keys(RUNS).map(function(k){return RUNS[k]}).sort(function(a,b){return a.date<b.date?-1:1}));$i('a2Pr').textContent=hms(P2.pred)}catch(e){}}
var FH={key:'Hard day: more carbs',long:'Long run day: fuel up',easy:'Easy day: normal meals',rest:'Rest day: lighter carbs',carb:'Carb-up day',race:'Race day'};
var FC={rest:['Rest','Rest'],key:['Hard','Hard'],easy:['Easy','Easy'],long:['Long','Long'],carb:['Carbs','Carbs'],race:['Race','Race']};
var FR={key:[['Before','Toast, banana or oats, 2 h before'],['During',"Water; it's under an hour"],['After','Protein + carbs within an hour']],
 long:[['Before','Toast or a bagel with honey, 1–2 h before'],['During','Water, and a gel if over 75 min'],['After','Carbs + protein within 30 min']],
 easy:[['Before','Water or coffee; half a banana if hungry'],['During','Nothing needed; water if hot'],['After','Normal breakfast within an hour']],
 rest:[['Meals','Protein and veg, lighter on carbs'],['Snack','Yogurt and berries, or nuts'],['Drink','Water through the day']],
 carb:[['Meals','Carbs at every meal and snack'],['Snack','Pretzels, rice cakes, bananas'],['Avoid','Anything new, spicy or high fibre']],
 race:[['Wake-up','Bagel, honey, banana, 2–2.5 h before'],['Start','One gel 15 min before'],['During','Gels at about 30, 60 and 85 min']]};
function fcol(t){return t==='easy'?BL:t==='rest'?FB:VI}
function fuel(){if(typeof fuelType!=='function')return;var T=today(),t=fuelType(T.d);$i('a2FuelH').textContent=FH[t]||FH.easy;
 var wi=wkIdx(),tk=dkey(T.d);$i('a2Chips').innerHTML=wkDays(wi).map(function(d){var ft=fuelType(d),c=fcol(ft);return'<div class="'+(dkey(d)===tk?'t':'')+'" style="--c:'+c+'"><i>'+DN3[di(d)]+'</i><b>'+FC[ft][1]+'</b></div>'}).join('');
 var ttl=t==='rest'?'Rest day eating':t==='carb'?'Carb-up day':t==='race'?'Race morning':'Around '+(T.pre?'your first ':'today\u2019s ')+kname(T.s&&T.s.text).toLowerCase();
 $i('a2FuelC').innerHTML='<h3>'+E(ttl)+'</h3>'+(FR[t]||FR.easy).map(function(r){return'<div class="a2r"><i>'+r[0]+'</i><span>'+r[1]+'</span></div>'}).join('');
 var first=-1;W.forEach(function(w,i){w[4].forEach(function(e){if(first<0&&/gel/i.test(e[1]))first=i})});
 $i('a2Gel').textContent=(first>=0?'First gel in your long run in week '+(first+1)+'. ':'Practise your drink on long runs. ')+'On race day: about 30, 60 and 85 minutes.'}
function rec(){var T=today(),c=CHK[dkey(now)],R=null;try{R=c?rScore(c):null}catch(e){}var z=R?zoneOf(R.s):null,C=2*Math.PI*77,f=R?Math.max(.08,R.s/100):0,col=z?ZCOL[z]:MU,kn=kname(T.s&&T.s.text).toLowerCase(),rest=!(T.s&&T.s.run);
 var sub=!z?'Tap Good, OK or Tired on Run':z==='green'?(rest?'Enjoy the rest day':'Ready for the '+kn):z==='yellow'?(rest?'Rest and recharge':'Run it, keep it relaxed'):(rest?'Sleep is training today':'Today turns easy');
 $i('a2RRing').innerHTML='<circle r="77" fill="none" stroke="'+TRK+'" stroke-width="8"/>'+(z?'<circle r="77" fill="none" stroke="'+col+'" stroke-width="8" stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90)"/>':'')+
  '<text y="-13" text-anchor="middle" dominant-baseline="middle" fill="'+col+'" font-size="'+(z?28:18)+'" font-weight="600">'+(z?ZN[z]:'How do you feel?')+'</text><text y="17" text-anchor="middle" dominant-baseline="middle" fill="'+TX+'" font-size="12">'+E(sub)+'</text>';
 var b='',l='';for(var i=6;i>=0;i--){var d=mid(new Date(mid(now).getTime()-i*DAY+3600e3)),x=CHK[dkey(d)],v=x?{green:3,yellow:2,red:1}[x.zone]:0;
  b+=v?'<i style="height:'+v*30+'px;background:'+ZCOL[x.zone]+'"></i>':'<i style="height:3px;background:'+PLN+'"></i>';l+='<span>'+DNL[di(d)].charAt(0)+'</span>'}
 $i('a2FB').innerHTML=b;$i('a2FD').innerHTML=l}
function prog(){var list=Object.keys(RUNS).map(function(k){return RUNS[k]}).sort(function(a,b){return a.date<b.date?-1:1}),p=null;try{p=predict(list)}catch(e){}
 if(p)$i('a2P1').textContent=hms(p.pred);var gm=/(\d:\d\d(?::\d\d)?)/.exec(goalTxt);$i('a2P2').textContent=gm?gm[1]:'–';
 var tw=-1,tg='',tt=list.filter(function(r){return/5K test|time trial/i.test(r.planned||'')&&r.time}).pop();W.forEach(function(w,i){w[4].forEach(function(e){if(tw<0&&/time trial|5K test/i.test(e[1])){tw=i;var m=/on track: ([\d:]+)/.exec(e[1]);tg=m?m[1]:''}})});
 $i('a2P3').textContent=tt?tt.time:tg||'–';$i('a2P3l').textContent='5K test'+(tw>=0?', wk '+(tw+1):'');
 /* chart: bars like the mockup, base y 187, 16 bars */
 var mx=0;W.forEach(function(w){mx=Math.max(mx,w[2])});var sc=Math.min(8/3,168/mx),bw=(342-(NW-1)*4)/NW,g='',wi=wkIdx();
 W.forEach(function(w,i){var x=i*(bw+4),h=w[2]*sc,a=kmOf(i),ah=Math.min(168,a*sc);g+='<rect x="'+x.toFixed(1)+'" y="'+(187-h).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="3.33" fill="'+PLN+'"/>';
  if(a>0)g+='<rect x="'+x.toFixed(1)+'" y="'+(187-ah).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+ah.toFixed(1)+'" rx="3.33" fill="'+VI+'"/>';
  if(i===0||(i+1)%4===0||i===NW-1&&(i+1)%4)g+='<text x="'+(x+bw/2).toFixed(1)+'" y="200" text-anchor="middle" dominant-baseline="middle" fill="'+MU+'" font-size="8.67">'+(i+1)+'</text>'});
 [0,51,82,159].forEach(function(x,i){g+='<text x="'+x+'" y="219" dominant-baseline="middle" fill="'+MU+'" font-size="9.33">'+E(phl[i]||'')+'</text>'});
 $i('a2Chart').innerHTML=g;
 /* this week card */
 var days=wkDays(wi),km=kmOf(wi),keys=[],zc={},nx='';days.forEach(function(d){var s=session(d),L=RUNS[dkey(d)],c=CHK[dkey(d)];if(c)zc[c.zone]=(zc[c.zone]||0)+1;
  if(s&&s.run&&(isKey(s.text)&&!/^Steady/.test(s.text)||/^Long run/.test(s.text)))keys.push(kname(s.text,s.watch)+(L?(L.status==='done'?' ✓':L.status==='partial'?' ◐':' ✕'):''))});
 for(var j=1;j<=14&&!nx;j++){var d=mid(new Date(mid(now).getTime()+j*DAY+3600e3)),s=session(d);if(s&&s.run&&isKey(s.text)&&!/^Long run|^Steady/.test(s.text)){var q=parts(s);nx=q.k+' '+q.m}}
 var top=Object.keys(zc).sort(function(a,b){return zc[b]-zc[a]})[0];
 $i('a2Wk').innerHTML=[['Done',U(km)+' of '+U(W[wi][2])+' km'],['Key runs',keys.join('\u00a0\u00a0')||'–'],['Felt',top?'Mostly '+ZN[top]:'–'],['Next',nx||'Race day']].map(function(r){return'<div class="a2r"><i>'+r[0]+'</i><span>'+E(r[1])+'</span></div>'}).join('');
 if(sb)$i('a2Send').href=sb.getAttribute('href')}
$i('a2Send').onclick=function(){if(sb&&typeof renderProgress==='function')try{renderProgress();this.href=sb.getAttribute('href')}catch(e){}};
/* share tiles: loads share.js on first use so plan pages need no new script tag */
function tile(o){if(window.T47Tile)return T47Tile.share(o);var sc=document.createElement('script');sc.src='/share.js?v=1';sc.onload=function(){T47Tile.share(o)};document.head.appendChild(sc)}
(function(){var sc=document.createElement('script');sc.src='/share.js?v=1';sc.async=true;document.head.appendChild(sc)})();
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],CGOAL=12;
function runsDone(fn){return Object.keys(RUNS).filter(function(k){var r=RUNS[k];return r&&(r.status==='done'||r.status==='partial')&&fn(r.date||k)})}
function shareWk(){var wi=wkIdx(),days=wkDays(wi),plan=0,done=0;days.forEach(function(d){var s=session(d),L=RUNS[dkey(d)];if(s&&s.run){plan++;if(L&&(L.status==='done'||L.status==='partial'))done++}});
 var full=plan>0&&done>=plan,w=full?wi:wi-1;if(mid(now)<PSTART||w<0)return null;
 var dd=wkDays(w),n=0,pk=W[w][2];dd.forEach(function(d){var L=RUNS[dkey(d)];if(L&&(L.status==='done'||L.status==='partial'))n++});if(!n)return null;
 return{w:w,km:kmOf(w),pk:pk,n:n}}
function chal(){var y=now.getFullYear(),m=now.getMonth(),pre=('0'+(m+1)).slice(-2),key=y+'-'+pre,n=runsDone(function(d){return String(d).slice(0,7)===key}).length,mn=MON[m],ul=window.T47U?T47U.unit:'km';
 var f=Math.min(1,n/CGOAL),el=$i('a2Ch');
 el.innerHTML='<h3>'+mn+' challenge · '+CGOAL+' runs</h3><p>Any run counts, any pace. '+(n>=CGOAL?'Done! You ran '+n+' times in '+mn+'.':(CGOAL-n)+' to go this month.')+'</p>'+
  '<div class="a2cb"><i style="width:'+(f*100).toFixed(0)+'%"></i></div><p class="a2cn"><b>'+Math.min(n,99)+'</b> / '+CGOAL+' runs</p>'+
  (n>=CGOAL?'<button type="button" class="a2go" id="a2ChT" style="margin-top:12px">Share your finish tile</button>':'')+
  '<a class="a2cl" href="/challenge.html">Friends can join free</a>';
 var b=$i('a2ChT');if(b)b.onclick=function(){tile({top:mn+' challenge',ringLabel:mn,big:n+' / '+CGOAL,sub:'runs this month',frac:1,stats:[[n,'runs'],[U(runsDone(function(d){return String(d).slice(0,7)===key}).reduce(function(t,k){return t+(+RUNS[k].km||0)},0)),ul+' in '+mn.slice(0,3)],[$i('a2Str').textContent||'0','day streak']],line:'Challenge done · '+CGOAL+' runs in '+mn,file:'two47-'+mn.toLowerCase()+'-challenge'})};
 var x=shareWk(),wb=$i('a2WkTile');wb.style.display=x?'':'none';
 if(x){$i('a2WkTileB').textContent='Week '+(x.w+1)+' done · share it';$i('a2WkTileS').textContent='A picture for Instagram or Messages';
  wb.onclick=function(){tile({top:'Week '+(x.w+1)+' of '+NW,ringLabel:'Week '+(x.w+1),big:'Done',sub:U(x.km)+' of '+U(x.pk)+' '+ul,frac:Math.min(1,x.km/x.pk),stats:[[U(x.km),ul],[x.n,x.n===1?'run':'runs'],[$i('a2Str').textContent||'0','day streak']],line:'Week '+(x.w+1)+' done',file:'two47-week-'+(x.w+1)})}}}
function a2(){[head,run,fuel,rec,prog,chal].forEach(function(f){try{f()}catch(e){if(window.console)console.warn('plan-app',e)}})}
try{var _ra=renderAll;renderAll=function(){_ra();a2()}}catch(e){}
try{renderAll()}catch(e){a2()}
})();
