(function(){
var VER='V18';
var C=window.Capacitor;
var apk=!!(C&&C.isNativePlatform&&C.isNativePlatform());
if(!apk)return;
function $(i){return document.getElementById(i)}
function badge(t,ms){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.85);color:#0f0;border:1px solid #0f0;border-radius:12px;padding:4px 12px;font:700 11px sans-serif;letter-spacing:1px;z-index:99999;pointer-events:none;max-width:90%;text-align:center';document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},ms||3000)}
function closeTop(){
var e=document.querySelector('.sh.open');
if(e){var bs=e.querySelectorAll('button'),done=false;for(var i=0;i<bs.length;i++){var t=(bs[i].textContent||'').replace(/\s+/g,' ').trim().toUpperCase();if(t==='CLOSE'||t==='CANCEL'||t==='DONE'){bs[i].click();done=true;break}}if(!done||e.classList.contains('open'))e.classList.remove('open');return true}
e=document.querySelector('.vm.open');if(e){var x=$('vmx');if(x)x.click();else e.classList.remove('open');return true}
e=document.querySelector('.fs.open');if(e){var f=$('fx');if(f)f.click();else e.classList.remove('open');return true}
e=document.querySelector('.np.open');if(e){var n=$('npx');if(n)n.click();else e.classList.remove('open');return true}
e=document.querySelector('.view.on');
if(e&&e.id!=='v-home'){var h=document.querySelector('.nav button[data-v="home"]');if(h){h.click();return true}}
return false}
window.BSM_BACK=closeTop;
var au=$('au'),tm=0;
function plug(){return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.BSM}
function send(p){
var P=plug();if(!P)return;
var t='BEAST SILENCE';try{if(navigator.mediaSession&&navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title)t=navigator.mediaSession.metadata.title}catch(e){}
try{P.setPlaying({playing:p,title:t})}catch(e){}}
function up(){
clearTimeout(tm);
if(!au)return;
var p=!au.paused&&!au.ended;
if(p){send(true)}else{tm=setTimeout(function(){if(au.paused||au.ended)send(false)},20000)}}
var lastScan=0,scanning=false;
function scan(){
var P=plug();
if(!P||!window.BSM_ADD||scanning)return;
scanning=true;
P.scanMedia().then(function(r){
scanning=false;lastScan=Date.now();
var L=[],S=(r&&r.songs)||[];
for(var i=0;i<S.length;i++){
var x=S[i],vid=x.kind==='video';
var ar=x.artist&&String(x.artist).toLowerCase().indexOf('unknown')<0?x.artist:'';
var o={id:'ph_'+x.kind+x.id,name:x.name||'SONG',url:r.base+(vid?'/v.mp4':'/a.mp3')+'?t='+r.token+'&u='+encodeURIComponent(x.uri),phone:true};
if(vid)o.kind='video';
if(ar)o.artist=ar;
L.push(o)}
window.BSM_ADD(L);
badge(L.length+' PHONE FILES FOUND',2500)
}).catch(function(){scanning=false;badge('ALLOW MUSIC PERMISSION TO SEE PHONE SONGS',4000)})}
function start(){
au=$('au');
if(au){['play','playing','pause','ended','loadedmetadata'].forEach(function(ev){au.addEventListener(ev,up)})}
badge(VER+' APK MODE',2500);
setTimeout(scan,3000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-lastScan>60000)scan()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* NIGHT SUKOON: the LOVE circle gets a new name, and uploaded songs go into it */
['cats','cats2'].forEach(function(id){var box=document.getElementById(id);if(!box)return;
function r(){[].forEach.call(box.querySelectorAll('.cat>div:last-child'),function(d){if(d.textContent.trim()==='LOVE'){d.textContent='NIGHT SUKOON';d.style.cssText='white-space:normal;overflow:visible;font-size:10px;line-height:1.3;text-align:center'}})}
new MutationObserver(r).observe(box,{childList:true,subtree:true});r();
});

/* uploaded songs live only inside NIGHT SUKOON, including the ones already saved */
(function(){var st=document.createElement('style');st.textContent='#g4{display:none!important}';document.head.appendChild(st);
setInterval(function(){try{var n=0;items.forEach(function(s){if(s.personal&&s.cat!=='LOVE'){s.cat='LOVE';put(s);n++}});if(n)render()}catch(e){}},2000)})();

/* EMOTE SHOP: emotes that appear at chosen times of a song */
(function(){var au=document.getElementById('au'),box=document.getElementById('box'),np=document.getElementById('np');if(!au||!box)return;
var EM=[{id:'e1',name:'ROSE PROPOSE',file:'emote1.webm'}],KEY='bsm_emo';
function all(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function song(){try{return cid?String(cid):''}catch(e){return ''}}
function list(){return all()[song()]||[]}
function keep(l){var a=all();a[song()]=l;localStorage.setItem(KEY,JSON.stringify(a))}
var BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',wt=0;
var v=document.createElement('video');v.poster=BLANK;v.muted=true;v.playsInline=true;v.preload='auto';
v.style.cssText='position:fixed;left:50%;top:48%;height:42vh;transform:translate(-50%,-50%);pointer-events:none;z-index:60;display:none;background:transparent';
document.body.appendChild(v);
var on=false,prev=0,playing='';
function hide(){on=false;clearTimeout(wt);v.pause();v.style.display='none'}
function show(id){var e=EM.filter(function(x){return x.id===id})[0]||EM[0];if(v.getAttribute('src')!==e.file)v.src=e.file;v.currentTime=0;v.style.opacity='0';v.style.display='block';on=true;v.play().catch(function(){});
clearTimeout(wt);wt=setTimeout(function(){if(on&&v.style.opacity==='0'){msg('EMOTE ERROR '+v.readyState+'-'+(v.error?v.error.code:0)+(v.paused?' PAUSED':''));hide()}},6000)}
v.addEventListener('timeupdate',function(){if(v.currentTime>0)v.style.opacity='1'});
v.onended=hide;
au.addEventListener('timeupdate',function(){var t=au.currentTime,s=song();if(s!==playing){playing=s;prev=0;hide()}
if(!au.paused&&t>prev&&t-prev<2)list().forEach(function(m){var at=m.end?au.duration-m.t:m.t;if(at>prev&&at<=t||(prev===0&&at===0))show(m.e)});prev=t});
au.addEventListener('pause',function(){if(on)v.pause()});au.addEventListener('play',function(){if(on)v.play().catch(function(){})});
au.addEventListener('ended',hide);au.addEventListener('emptied',function(){prev=0;hide()});
function fmt(s){return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2)}
function shop(){var l=list();
open('<h3>EMOTE SHOP</h3><div class="tx" style="text-align:center">ROSE PROPOSE (FREE SAMPLE)</div><video poster="'+BLANK+'" src="emote1.webm" autoplay loop muted playsinline style="display:block;height:150px;margin:4px auto"></video>'
+'<div class="tx">PLAY A SONG, THEN SET WHEN THE EMOTE APPEARS</div><div class="row" style="align-items:center"><input id="em" type="number" min="0" placeholder="MIN" style="width:70px;padding:8px"><input id="es" type="number" min="0" placeholder="SEC" style="width:70px;padding:8px"><button class="b" id="enow">CURRENT TIME</button></div>'
+'<div class="row"><button class="b" id="eadd">SAVE TIME</button><button class="b" id="eend">BEFORE END</button><button class="b" id="etry">PREVIEW</button></div>'
+l.map(function(m,i){return '<div class="row"><span class="tx">'+(m.end?fmt(m.t)+' BEFORE END':'AT '+fmt(m.t))+'</span><button class="b g" data-ed="'+i+'">DELETE</button></div>'}).join('')
+'<div class="row"><button class="b g" id="fc">CLOSE</button></div>');
var $i=function(i){return document.getElementById(i)};
function add(end){if(!song()){msg('PLAY A SONG FIRST');return}var t=(+$i('em').value||0)*60+(+$i('es').value||0);if(end&&!t)t=10;var n=list();n.push({t:t,e:'e1',end:end});keep(n);msg('EMOTE TIME SAVED');shop()}
$i('enow').onclick=function(){var t=Math.floor(au.currentTime);$i('em').value=Math.floor(t/60);$i('es').value=t%60};
$i('eadd').onclick=function(){add(0)};$i('eend').onclick=function(){add(1)};
$i('etry').onclick=function(){close();show('e1')};$i('fc').onclick=close;
[].forEach.call(box.querySelectorAll('[data-ed]'),function(b){b.onclick=function(){var n=list();n.splice(+b.dataset.ed,1);keep(n);shop()}})}
var btn=document.createElement('button');btn.id='emb';btn.textContent='\uD83C\uDFAD EMOTE SHOP';
btn.style.cssText='display:block;width:100%;margin:6px 0 10px;padding:11px;border-radius:18px;border:2px solid #ff2bd6;background:#18041e;color:#fff;font-size:14px;font-weight:700';
btn.onclick=shop;
new MutationObserver(function(){var g=document.getElementById('owg');if(g&&!document.getElementById('emb'))g.parentNode.insertBefore(btn,g)}).observe(box,{childList:true,subtree:true});

/* player screen animations run only while a song is playing */
var raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),held={},hid=0,still=false;
window.requestAnimationFrame=function(f){if(still){held[--hid]=f;return hid}return raf(f)};
window.cancelAnimationFrame=function(i){if(i<0)delete held[i];else caf(i)};
var css=document.createElement('style');css.textContent='html.stp #np,html.stp #np *,html.stp #np *::before,html.stp #np *::after,html.stp #bsqc{animation-play-state:paused!important}';document.head.appendChild(css);
var stopped=[];
setInterval(function(){var s=!!np&&au.paused&&np.getClientRects().length>0&&getComputedStyle(np).visibility!=='hidden';
if(s){[].forEach.call(np.querySelectorAll('video'),function(x){if(!x.paused){x.pause();if(stopped.indexOf(x)<0)stopped.push(x)}})}
if(s===still)return;still=s;document.documentElement.classList.toggle('stp',s);
if(!s){var h=held;held={};for(var k in h)raf(h[k]);stopped.forEach(function(x){x.play().catch(function(){})});stopped=[]}},400)})();

/* HOME + LIBRARY: plain white still text, solid black bottom bar, now-playing card, ID only inside MY ID */
(function(){var au=document.getElementById('au'),cnt=document.getElementById('cnt'),mini=document.getElementById('mini'),home=document.getElementById('v-home');if(!au||!cnt||!mini||!home)return;
var T=['header','header *','.wrap h2','.wrap h3','#v-home .nm','#v-home .cat>div:last-child','#v-home label','#v-home label *','#v-home .tx','#v-home #pnw *','#v-lib *','#mn','.nav button','.nav button span','#nowc div'];
var st=document.createElement('style');
st.textContent=T.join(',')+'{animation:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 3px #000!important;filter:none!important}'
+'header h1,header h1 *,header p,.wrap h2,.wrap h3,.nm,.cat>div:last-child,#pnw .tg{background:none!important}'
+'#v-lib *::before,#v-lib *::after{animation:none!important}'
+'.nav{background:#000!important;z-index:5!important}.nav button.on{border-bottom:2px solid #fff}'
+'html.nw #cnt,html.nw.hm #mini{display:none!important}';
document.head.appendChild(st);
var c=document.createElement('div');c.id='nowc';c.style.cssText='display:none;margin:6px 0 4px;padding:8px 10px;background:rgba(0,0,0,.55);border:1px solid var(--red);border-radius:14px;align-items:center;gap:10px';
c.innerHTML='<div id="nwt" style="width:46px;height:46px;border-radius:50%;flex:none"></div><div style="flex:1;min-width:0"><div style="font-size:11px">NOW PLAYING</div><div id="nwn" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></div></div><button class="b" id="nwp"></button>';
cnt.parentNode.insertBefore(c,cnt);
var q=function(i){return document.getElementById(i)};
c.onclick=function(){mini.click()};
q('nwp').onclick=function(e){e.stopPropagation();au.paused?au.play():au.pause();sync()};
function sync(){var s=null;try{s=curS()}catch(e){}
var h=document.documentElement;h.classList.toggle('nw',!!s);h.classList.toggle('hm',home.classList.contains('on'));
c.style.display=s?'flex':'none';
if(s){if(q('nwn').textContent!==s.name)q('nwn').textContent=s.name;var bg=q('mt').style.background;if(q('nwt').style.background!==bg)q('nwt').style.background=bg;var ic=au.paused?'\u25B6':'\u275A\u275A';if(q('nwp').textContent!==ic)q('nwp').textContent=ic}
[].forEach.call(document.querySelectorAll('.nav button'),function(b){if(b.textContent.indexOf('MY ID')>-1){var p=b.querySelector('span');if(p&&p.style.display!=='none')p.style.display='none'}})}
['play','pause','loadedmetadata'].forEach(function(ev){au.addEventListener(ev,sync)});
document.addEventListener('click',function(){setTimeout(sync,60)},true);
setInterval(sync,1000);sync()})();

/* new home background video (slowed); old one stays only if the new file cannot load */
(function(){var v=document.getElementById('bgv');if(!v)return;var old=v.getAttribute('src');
v.addEventListener('error',function(){if(v.getAttribute('src')==='home2.mp4'){v.src=old;v.play().catch(function(){})}});
v.muted=true;v.loop=true;v.src='home2.mp4';v.play().catch(function(){})})();

/* smoother crop (large photos are shrunk first), quicker tap response */
(function(){var st=document.createElement('style');
st.textContent='button,.nav button,.cat,.it,[onclick]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:active,.cat:active,.it:active{transform:scale(.94)}';
document.head.appendChild(st);
var cib=window.createImageBitmap;if(!cib)return;
window.createImageBitmap=function(x){if(arguments.length!==1||!(x instanceof Blob))return cib.apply(window,arguments);
return cib.call(window,x).then(function(im){var k=1600/Math.max(im.width,im.height);if(k>=1)return im;
return cib.call(window,im,{resizeWidth:Math.round(im.width*k),resizeHeight:Math.round(im.height*k),resizeQuality:'high'}).then(function(s){im.close();return s},function(){return im})})}})();

/* share sends the APK download link instead of the web page */
(function(){var W='https://miatuhskmiatuhsk5.github.io/BEAST-SILENCE/',A='https://github.com/miatuhskmiatuhsk5/BEAST-SILENCE/releases/latest/download/BEAST-SILENCE.apk';
function fx(s){return typeof s==='string'?s.split(W).join(A):s}
if(navigator.share){var sh=navigator.share.bind(navigator);navigator.share=function(d){if(d){d=Object.assign({},d);if(d.url)d.url=fx(d.url);if(d.text)d.text=fx(d.text)}return sh(d)}}
if(navigator.clipboard&&navigator.clipboard.writeText){var wt=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=function(t){return wt(fx(t))}}})();

/* MY ID: take back an old ID */
(function(){var sh=document.getElementById('sh');if(!sh)return;
new MutationObserver(function(){var c=document.getElementById('idc');if(!c||document.getElementById('idold'))return;
var d=document.createElement('div');d.innerHTML='<div class="tx" style="margin-top:10px">HAVE AN OLD ID? PASTE IT HERE</div><input id="idold" placeholder="BSM-XXXX-XXXX" autocomplete="off" style="width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:1px solid var(--red);background:#000;color:#fff;text-align:center;text-transform:uppercase;margin:6px 0"><button class="b" id="idback" style="width:100%">USE OLD ID</button><div class="tx" id="idmsg" style="text-align:center"></div>';
c.parentNode.parentNode.insertBefore(d,c.parentNode.nextSibling);
d.querySelector('#idback').onclick=function(){var v=d.querySelector('#idold').value.replace(/\s/g,'').toUpperCase(),m=d.querySelector('#idmsg');
if(!/^BSM-[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(v)){m.textContent='WRONG ID. COPY THE FULL ID';return}
try{localStorage.setItem('bsm_id',v)}catch(e){m.textContent='COULD NOT SAVE';return}
m.textContent='ID SAVED. APP IS REOPENING';setTimeout(function(){location.reload()},900)}}).observe(sh,{childList:true,subtree:true})})();

/* phone fixes: no player slide, round play button, black bar only on list screens, emote loaded whole */
(function(){var st=document.createElement('style');
st.textContent='.np.open{animation:none!important}#nowc #nwp{flex:none;width:48px;height:48px;padding:0;border-radius:50%}html.hm .nav,#v-home.on~.nav{background:transparent!important}';
document.head.appendChild(st);
var home=document.getElementById('v-home');
function h(){if(home)document.documentElement.classList.toggle('hm',home.classList.contains('on'))}
if(home)new MutationObserver(h).observe(home,{attributes:true,attributeFilter:['class']});h();
var url='';function swap(v){if(url&&v.getAttribute('src')==='emote1.webm'){v.src=url;if(v.autoplay)v.play().catch(function(){})}}
function all(){[].forEach.call(document.querySelectorAll('video'),swap)}
fetch('emote1.webm').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){url=URL.createObjectURL(new Blob([b],{type:'video/webm'}));all();
var sh=document.getElementById('sh');if(sh)new MutationObserver(all).observe(sh,{childList:true,subtree:true})}).catch(function(){})})();

/* home video loaded whole too, so it does not fall back to the old one */
(function(){var v=document.getElementById('bgv');if(!v)return;
fetch('home2.mp4').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));v.play().catch(function(){})}).catch(function(){})})();

/* 5th category = VIDEO (phone videos only there) + video player buttons */
(function(){try{
var D=document,$=function(i){return D.getElementById(i)},vm=$('vm'),v=$('vmv'),g5=$('g5'),gs=$('gs');if(!vm||!v||!g5||!gs)return;
var st=D.createElement('style');st.textContent='#g5{display:none}html.vc #g5{display:grid}html.vc #gs,html.vc #catadd{display:none!important}'
+'#vbar{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:6px 0}#vbar button,#vun{background:#222;color:#fff;border:1px solid var(--red);border-radius:10px;padding:9px 11px;font-size:12px;font-weight:700}'
+'#vlock{position:fixed;inset:0;z-index:20;display:none}#vun{position:absolute;right:12px;top:45%}.vm.rot #vbar{display:none}';D.head.appendChild(st);
var h=g5.previousElementSibling;if(h&&h.tagName==='H2')h.style.display='none';
gs.parentNode.insertBefore(g5,gs.nextSibling);
function vc(){['cats','cats2'].forEach(function(id){var c=$(id)&&$(id).children[4];if(!c||c.lastChild.textContent==='VIDEO')return;c.lastChild.textContent='VIDEO';var i=c.querySelector('.mnd');if(i)i.textContent='\uD83C\uDFAC'});
var c=$('cats2')&&$('cats2').children[4],on=!!c&&c.classList.contains('on');if(D.documentElement.classList.contains('vc')!==on)D.documentElement.classList.toggle('vc',on);
var names={};[].forEach.call(g5.querySelectorAll('.nm'),function(n){names[n.textContent]=1});
[].forEach.call(gs.children,function(t){var n=t.querySelector('.nm'),d=n&&names[n.textContent]?'none':'';if(t.style.display!==d)t.style.display=d})}
var mo=new MutationObserver(vc);['cats','cats2','gs','g5'].forEach(function(id){if($(id))mo.observe($(id),{childList:true,subtree:true})});
D.addEventListener('click',function(){setTimeout(vc,60)},true);vc();
var idx=0;g5.addEventListener('click',function(e){var t=e.target;while(t&&t.parentNode!==g5)t=t.parentNode;if(t)idx=[].indexOf.call(g5.children,t)},true);
window.BSM_VSTEP=function(n){var l=g5.children.length;if(!l)return;idx=(idx+n+l)%l;var t=g5.children[idx];(t.querySelector('.nm')||t).parentNode.click()};
}catch(e){}})();

/* sound effects removed */
try{localStorage.removeItem('bsm_fx');localStorage.removeItem('bsm_fx2')}catch(e){}

/* MX style video player */
(function(){try{
var D=document,$=function(i){return D.getElementById(i)},vm=$('vm'),v=$('vmv');if(!vm||!v)return;
var st=D.createElement('style');st.textContent='#mx{position:fixed;top:0;left:0;width:100vw;height:100vh;height:100dvh;background:#000;z-index:15;display:none;overflow:hidden;touch-action:none;color:#fff;font-weight:700;font-size:13px;user-select:none}'
+'#mx.land{width:100vh;width:100dvh;height:100vw;transform-origin:0 0;transform:translateX(100vw) rotate(90deg)}#mx video{position:absolute;inset:0;width:100%!important;height:100%!important;max-height:none!important;margin:0!important}'
+'#mx .mu{position:absolute;left:0;right:0;padding:10px 12px;background:rgba(0,0,0,.45);display:flex;align-items:center;gap:8px;z-index:2}#mx.hide .mu{display:none}#mxt{top:0;padding-top:34px}#mxb{bottom:0;flex-direction:column;padding-bottom:18px}.mr{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px}'
+'#mx button{background:rgba(40,40,40,.85);border:0;color:#fff;border-radius:22px;min-width:44px;height:44px;padding:0 10px;font-size:13px;font-weight:700}'
+'#mxm{position:absolute;right:10px;top:84px;max-height:60%;overflow:auto;background:#111;border:1px solid #555;border-radius:8px;display:none;z-index:3;min-width:170px}#mxm div{padding:12px 16px}'
+'#mxh{position:absolute;top:45%;left:0;right:0;text-align:center;font-size:22px;text-shadow:0 1px 4px #000;pointer-events:none;z-index:2}#mxl{position:absolute;left:12px;bottom:30px;display:none;z-index:3}#mxs{flex:1;accent-color:#5ab4ff}#mxc{position:absolute;left:0;right:0;bottom:130px;text-align:center;font-size:17px;text-shadow:0 0 4px #000;pointer-events:none;z-index:1;white-space:pre-line}';D.head.appendChild(st);
var x=D.createElement('div');x.id='mx';x.innerHTML='<div id="mxh"></div><div id="mxc"></div><div class="mu" id="mxt"><button id="mxk">\u2190</button><div id="mxn" style="flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis"></div><button id="mxa">\uD83C\uDFA7</button><button id="mxsp">1X</button><button id="mxr">\u27F3</button><button id="mxo">\u22EE</button></div><div id="mxm"></div>'
+'<div class="mu" id="mxb"><div class="mr"><span id="mx1">00:00</span><input id="mxs" type="range" min="0" max="1000" value="0"><span id="mx2">00:00</span></div><div class="mr"><button id="mxlk">\uD83D\uDD12</button><button id="mxp">\u23EE</button><button id="mxpp">\u23F8</button><button id="mxnx">\u23ED</button><button id="mxf">FIT</button></div></div><button id="mxl">\uD83D\uDD13</button><input id="mxfile" type="file" accept=".srt,.vtt" style="display:none">';
D.body.appendChild(x);
var home=v.parentNode,mark=D.createComment('v'),locked=0,ht,hh,br=1,zm=1,px=0,py=0,fi=0,A=null,B=null,sleep=0,subs=[],loopc=v.controls;
function tm(s){s=Math.max(0,s|0);var h=s/3600|0,m=s/60%60|0,z=function(n){return(n<10?'0':'')+n};return(h?h+':':'')+z(m)+':'+z(s%60)}
function hint(t){$('mxh').textContent=t;clearTimeout(hh);hh=setTimeout(function(){$('mxh').textContent=''},800)}
function show(){if(locked)return;x.classList.remove('hide');clearTimeout(ht);ht=setTimeout(function(){if(!v.paused&&$('mxm').style.display!=='block')x.classList.add('hide')},4000)}
function view(){v.style.transform='translate('+px+'px,'+py+'px) scale('+zm+')';v.style.filter='brightness('+br+')'}
function open1(){if(x.style.display==='block')return;home.insertBefore(mark,v);x.insertBefore(v,x.firstChild);v.controls=false;x.style.display='block';br=1;zm=1;px=py=0;view();v.play().catch(function(){});show()}
function shut(){if(x.style.display!=='block')return;mark.parentNode.insertBefore(v,mark);mark.remove();v.controls=loopc;v.style.transform=v.style.filter='';v.playbackRate=1;x.style.display='none';x.classList.remove('land');locked=0;$('mxl').style.display='none';$('mxm').style.display='none';A=B=null;subs=[];$('mxc').textContent=''}
function sync(){vm.classList.contains('open')?open1():shut()}
new MutationObserver(sync).observe(vm,{attributes:true,attributeFilter:['class']});sync();
function on(i,f){$(i).onclick=function(e){f(e);show()}}
on('mxk',function(){$('vmx').click()});on('mxa',function(){$('vao').click()});
var sp=[1,1.25,1.5,2,.5,.75],si=0;function rate(r){v.playbackRate=r;$('mxsp').textContent=(+r.toFixed(2))+'X'}
on('mxsp',function(){si=(si+1)%sp.length;rate(sp[si])});
on('mxr',function(){x.classList.toggle('land')});
on('mxpp',function(){v.paused?v.play():v.pause()});
on('mxp',function(){window.BSM_VSTEP&&BSM_VSTEP(-1)});on('mxnx',function(){window.BSM_VSTEP&&BSM_VSTEP(1)});
var F=[['FIT','contain'],['CROP','cover'],['FULL','fill']];on('mxf',function(){fi=(fi+1)%3;v.style.objectFit=F[fi][1];zm=1;px=py=0;view();$('mxf').textContent=F[fi][0];hint(F[fi][0])});
on('mxlk',function(){locked=1;x.classList.add('hide');$('mxl').style.display='block'});
$('mxl').onclick=function(){locked=0;this.style.display='none';show()};
function menu(){var L=[[v.loop?'Loop: ON':'Loop: OFF',function(){v.loop=!v.loop}],[v.muted?'Unmute':'Mute',function(){v.muted=!v.muted}],
[A===null?'A-B repeat: set A':B===null?'A-B repeat: set B':'A-B repeat: OFF',function(){if(A===null)A=v.currentTime;else if(B===null&&v.currentTime>A+1)B=v.currentTime;else A=B=null}],
[sleep?'Sleep timer: cancel':'Sleep timer: 30 min',function(){if(sleep){clearTimeout(sleep);sleep=0}else sleep=setTimeout(function(){v.pause();sleep=0},18e5)}],
['Subtitle file (.srt)',function(){$('mxfile').click()}],
['Properties',function(){alert($('mxn').textContent+'\n'+v.videoWidth+' x '+v.videoHeight+'\n'+tm(v.duration))}]];
var m=$('mxm');m.innerHTML='';L.forEach(function(it){var d=D.createElement('div');d.textContent=it[0];d.onclick=function(){m.style.display='none';it[1]();show()};m.appendChild(d)})}
on('mxo',function(){var m=$('mxm');if(m.style.display==='block')m.style.display='none';else{menu();m.style.display='block'}});
$('mxfile').onchange=function(){var f=this.files[0];if(!f)return;f.text().then(function(t){function s(a){var p=a.replace(',','.').split(':').reverse();return +p[0]+60*p[1]+3600*(p[2]||0)}
subs=t.replace(/\r/g,'').split('\n\n').map(function(c){var l=c.split('\n'),i=l.findIndex(function(q){return q.indexOf('-->')>-1});if(i<0)return null;var q=l[i].split('-->');return{a:s(q[0].trim()),b:s(q[1].trim().split(' ')[0]),t:l.slice(i+1).join('\n').replace(/<[^>]+>/g,'')}}).filter(Boolean);hint(subs.length+' SUBTITLES')})};
v.addEventListener('timeupdate',function(){var c=v.currentTime;if(B!==null&&c>=B)v.currentTime=A;$('mx1').textContent=tm(c);$('mx2').textContent=tm(v.duration||0);if(v.duration)$('mxs').value=c/v.duration*1000;$('mxn').textContent=$('vmt').textContent;
var q=subs.find(function(z){return c>=z.a&&c<=z.b});$('mxc').textContent=q?q.t:''});
v.addEventListener('play',function(){$('mxpp').textContent='\u23F8';show()});v.addEventListener('pause',function(){$('mxpp').textContent='\u25B6';show()});
$('mxs').oninput=function(){if(v.duration)v.currentTime=this.value/1000*v.duration;show()};
var P={},g=null,tap=0,tapT,hold,fast=0;
function pt(e){return x.classList.contains('land')?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}
function two(){var k=Object.keys(P);return{a:P[k[0]],b:P[k[1]]}}
function dist(t){return Math.hypot(t.a.x-t.b.x,t.a.y-t.b.y)}
x.addEventListener('pointerdown',function(e){if(locked||e.target.closest('.mu,#mxm,button'))return;x.setPointerCapture(e.pointerId);var p=pt(e);P[e.pointerId]=p;clearTimeout(hold);
if(Object.keys(P).length===1){g={x:p.x,y:p.y,t:v.currentTime,vol:v.volume,br:br,px:px,py:py,m:''};hold=setTimeout(function(){if(g&&!g.m){g.m='hold';fast=v.playbackRate;rate(2);hint('2X')}},600)}
else if(g){var t=two();g.m='two';g.d=dist(t);g.z=zm;g.cx=(t.a.x+t.b.x)/2;g.cy=(t.a.y+t.b.y)/2;g.r=v.playbackRate;g.px=px;g.py=py;g.k=''}});
x.addEventListener('pointermove',function(e){if(!g||!P[e.pointerId])return;var p=pt(e);P[e.pointerId]=p;var W=x.clientWidth,H=x.clientHeight;
if(g.m==='two'){if(Object.keys(P).length<2)return;var t=two(),d=dist(t),cx=(t.a.x+t.b.x)/2,cy=(t.a.y+t.b.y)/2;if(!g.k){if(Math.abs(d-g.d)>30)g.k='z';else if(Math.abs(cy-g.cy)>30)g.k='s'}
if(g.k==='z'){zm=Math.max(1,Math.min(4,g.z*d/g.d));px=zm>1?g.px+cx-g.cx:0;py=zm>1?g.py+cy-g.cy:0;view();hint(Math.round(zm*100)+'%')}
else if(g.k==='s'){rate(Math.max(.25,Math.min(3,Math.round((g.r+(g.cy-cy)/H*3)*4)/4)));hint(v.playbackRate+'X')}return}
var dx=p.x-g.x,dy=p.y-g.y;if(!g.m&&Math.hypot(dx,dy)>18){clearTimeout(hold);g.m=Math.abs(dx)>Math.abs(dy)?'seek':g.x<W/2?'br':'vol'}
if(g.m==='seek'&&v.duration){var n=Math.max(0,Math.min(v.duration,g.t+dx/W*Math.min(v.duration,180)));v.currentTime=n;hint(tm(n))}
else if(g.m==='br'){br=Math.max(.2,Math.min(1.8,g.br-dy/H*1.6));view();hint('BRIGHTNESS '+Math.round(br*100)+'%')}
else if(g.m==='vol'){v.volume=Math.max(0,Math.min(1,g.vol-dy/H*1.3));v.muted=false;hint('VOLUME '+Math.round(v.volume*100)+'%')}});
function up(e){if(!P[e.pointerId])return;var p=P[e.pointerId];delete P[e.pointerId];clearTimeout(hold);if(Object.keys(P).length||!g)return;
if(g.m==='hold')rate(fast);else if(!g.m&&e.type==='pointerup'){var now=Date.now();if(now-tap<300){clearTimeout(tapT);tap=0;var W=x.clientWidth;if(p.x<W/3){v.currentTime-=10;hint('-10s')}else if(p.x>W*2/3){v.currentTime+=10;hint('+10s')}else v.paused?v.play():v.pause()}
else{tap=now;tapT=setTimeout(function(){$('mxm').style.display='none';x.classList.contains('hide')?show():x.classList.add('hide')},300)}}g=null}
x.addEventListener('pointerup',up);x.addEventListener('pointercancel',up);
}catch(e){}})();
