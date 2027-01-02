(function(){
var VER='V15';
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
var bar=D.createElement('div');bar.id='vbar';vm.appendChild(bar);
var lk=D.createElement('div');lk.id='vlock';lk.innerHTML='<button id="vun">UNLOCK</button>';vm.appendChild(lk);
lk.firstChild.onclick=function(){lk.style.display='none'};
function b(t,f){var e=D.createElement('button');e.textContent=t;e.onclick=function(){f(e)};bar.appendChild(e);return e}
function jump(n){v.currentTime=Math.max(0,Math.min(v.duration||0,v.currentTime+n))}
function step(n){var l=g5.children.length;if(!l)return;idx=(idx+n+l)%l;var t=g5.children[idx];(t.querySelector('.nm')||t).parentNode.click()}
var sp=[0.5,0.75,1,1.25,1.5,2],si=2,fi=0,fit=[['FIT','contain'],['FILL','cover'],['STRETCH','fill']];
b('PREV',function(){step(-1)});b('-10s',function(){jump(-10)});b('+10s',function(){jump(10)});b('NEXT',function(){step(1)});
b('1x',function(e){si=(si+1)%sp.length;v.playbackRate=sp[si];e.textContent=sp[si]+'x'});
b('FIT',function(e){fi=(fi+1)%3;v.style.objectFit=fit[fi][1];e.textContent=fit[fi][0]});
b('LOOP OFF',function(e){v.loop=!v.loop;e.textContent=v.loop?'LOOP ON':'LOOP OFF'});
b('MUTE',function(e){v.muted=!v.muted;e.textContent=v.muted?'UNMUTE':'MUTE'});
b('LOCK',function(){lk.style.display='block'});
function key(){var n=$('vmt').textContent;return n&&v.duration?'bsm_vpos_'+n+'_'+Math.round(v.duration):''}
var last=0;v.addEventListener('timeupdate',function(){if(!key()||Math.abs(v.currentTime-last)<3)return;last=v.currentTime;try{localStorage.setItem(key(),v.duration-v.currentTime<5?0:v.currentTime)}catch(e){}});
v.addEventListener('loadedmetadata',function(){v.playbackRate=sp[si];var t=0;try{t=+localStorage.getItem(key())||0}catch(e){}if(t>3&&t<v.duration-5)v.currentTime=t});
v.addEventListener('emptied',function(){lk.style.display='none'});
window.addEventListener('resize',function(){if(innerWidth>innerHeight)vm.classList.remove('rot')});
}catch(e){}})();

/* SOUND EFFECTS inside the music-bars button */
(function(){try{
var D=document,au=D.getElementById('au'),btn=D.getElementById('bsqb'),AC=window.AudioContext||window.webkitAudioContext;if(!au||!btn||!AC)return;
var S={pitch:0,bass:0,eq:0,echo:0,d8:0,sp:0};try{var o=JSON.parse(localStorage.getItem('bsm_fx'));for(var k in S)if(o&&typeof o[k]==='number')S[k]=o[k]}catch(e){}
var cr=AC.prototype.createMediaElementSource,C,G=null,eqs=[[0,0,0],[8,0,0],[-2,5,2],[5,-2,4],[6,1,3]],wet=[0,.25,.5,.9];
function chain(c,src){var out=c.createGain(),inp=c.createGain(),dry=c.createGain(),pin=c.createGain(),bass=c.createBiquadFilter(),f=['lowshelf','peaking','highshelf'].map(function(t,i){var x=c.createBiquadFilter();x.type=t;x.frequency.value=[250,1500,5000][i];return x}),
rv=c.createConvolver(),rg=c.createGain(),pan=c.createStereoPanner(),lfo=c.createOscillator(),lg=c.createGain(),pre=c.createGain(),T=.1;
var n=c.sampleRate*1.8|0,ir=c.createBuffer(2,n,c.sampleRate);for(var h=0;h<2;h++){var d=ir.getChannelData(h);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)*.35}rv.buffer=ir;
bass.type='lowshelf';bass.frequency.value=160;src.connect(inp);inp.connect(dry);dry.connect(bass);pin.connect(bass);
bass.connect(f[0]);f[0].connect(f[1]);f[1].connect(f[2]);f[2].connect(pre);f[2].connect(rv);rv.connect(rg);rg.connect(pre);pre.connect(pan);pan.connect(out);
lfo.frequency.value=.12;lfo.connect(lg);lg.connect(pan.pan);lfo.start();
G={src:src,out:out,c:c,inp:inp,dry:dry,pin:pin,bass:bass,f:f,rg:rg,lg:lg,pre:pre,T:T,ps:[]};set();return out}
function shifter(){var c=G.c,T=G.T,r=Math.pow(2,S.pitch/12),D0=Math.abs(r-1)*T,n=T*c.sampleRate|0;G.ps.forEach(function(s){try{s.stop()}catch(e){}s.disconnect()});G.ps=[];
G.dry.gain.value=S.pitch?0:1;G.pin.gain.value=S.pitch?1:0;if(!S.pitch)return;var t=c.currentTime+.05;
[0,1].forEach(function(j){var m=c.createBuffer(1,n,c.sampleRate),w=c.createBuffer(1,n,c.sampleRate),md=m.getChannelData(0),wd=w.getChannelData(0);
for(var i=0;i<n;i++){var x=i/n;md[i]=D0*(r>1?1-x:x);wd[i]=Math.sin(Math.PI*x)}
var dl=c.createDelay(1),g=c.createGain(),a=c.createBufferSource(),b=c.createBufferSource();dl.delayTime.value=0;g.gain.value=0;a.buffer=m;b.buffer=w;a.loop=b.loop=true;
G.inp.connect(dl);dl.connect(g);g.connect(G.pin);a.connect(dl.delayTime);b.connect(g.gain);a.start(t+j*T/2);b.start(t+j*T/2);G.ps.push(a,b,dl,g)})}
function rate(){var r=S.sp===1?.85:S.sp===2?1.25:0;if(!r)return;au.preservesPitch=false;au.webkitPreservesPitch=false;au.playbackRate=r}
function set(){if(!G)return;G.bass.gain.value=S.bass;G.f.forEach(function(x,i){x.gain.value=eqs[S.eq][i]});G.rg.gain.value=wet[S.echo];G.lg.gain.value=S.d8/10;G.src.disconnect();G.src.connect(used()?G.inp:G.out);G.pre.gain.value=Math.pow(10,-Math.max(S.bass,eqs[S.eq][0])/30);shifter()}
AC.prototype.createMediaElementSource=function(el){var s=cr.call(this,el);if(el!==au||G)return s;var out=chain(this,s),cn=out.connect.bind(out);out.toApp=cn;return out};
function used(){return S.pitch||S.bass||S.eq||S.echo||S.d8||S.sp}
function attach(){if(G){G.c.resume();return}var u=au.currentSrc;if(!u)return;
var far=!/^(blob|data):/.test(u)&&new URL(u,location.href).origin!==location.origin;
if(far&&!au.crossOrigin){if(!/^http:\/\/127\.0\.0\.1/.test(u))return;var t=au.currentTime,pl=!au.paused;au.crossOrigin='anonymous';au.src=u;au.currentTime=t;if(pl)au.play()}
try{C=new AC();var out=C.createMediaElementSource(au);out.connect(C.destination);C.resume()}catch(e){}}
au.addEventListener('play',function(){if(used())attach();if(G)G.c.resume();rate()});au.addEventListener('loadedmetadata',rate);
var p=D.createElement('div');p.style.cssText='position:fixed;left:0;right:0;bottom:0;max-height:75%;overflow:auto;z-index:12;display:none;background:#140004;border-top:3px solid var(--red);border-radius:18px 18px 0 0;padding:14px 16px calc(16px + env(safe-area-inset-bottom,0px));color:#fff;font-weight:700;font-size:12px';D.body.appendChild(p);
function save(){try{localStorage.setItem('bsm_fx',JSON.stringify(S))}catch(e){}if(used())attach();set()}
function sl(t,key,a,b){var l=D.createElement('div'),i=D.createElement('input');function lab(){l.textContent=t+': '+(S[key]?S[key]:'OFF')}lab();i.type='range';i.min=a;i.max=b;i.value=S[key];i.style.cssText='width:100%;accent-color:#e11d2e;margin:2px 0 10px';i.onchange=function(){S[key]=+i.value;lab();save()};p.appendChild(l);p.appendChild(i)}
function bt(t,f){var e=D.createElement('button');e.className='b';e.textContent=t;e.style.cssText='margin:0 6px 8px 0';e.onclick=function(){f(e)};p.appendChild(e)}
var pass=false;
function draw(){p.innerHTML='';bt('BARS ON / OFF',function(){pass=true;btn.click();pass=false});bt('CLOSE',function(){p.style.display='none'});
bt('ORIGINAL SOUND (ALL OFF)',function(){var was=S.sp;for(var k in S)S[k]=0;if(was){au.playbackRate=1;au.preservesPitch=true}save();draw()});
sl('VOICE (- DEEP / + KID)','pitch',-5,8);bt('VOICE OFF',function(){S.pitch=0;save();draw()});
sl('BASS BOOST','bass',0,15);sl('ECHO (1-3)','echo',0,3);sl('8D AUDIO','d8',0,10);
var N=['NORMAL','BASS','VOCAL','ROCK','PARTY'];bt('EQ: '+N[S.eq],function(e){S.eq=(S.eq+1)%5;e.textContent='EQ: '+N[S.eq];save()});
var M=['SPEED: NORMAL','SLOWED + REVERB','NIGHTCORE'];bt(M[S.sp],function(){S.sp=(S.sp+1)%3;if(S.sp===1&&!S.echo)S.echo=1;else if(S.sp!==1&&S.echo===1)S.echo=0;if(!S.sp){au.playbackRate=1;au.preservesPitch=true}save();rate();draw()})}
btn.addEventListener('click',function(e){if(pass)return;e.stopImmediatePropagation();e.preventDefault();draw();p.style.display='block'},true);
D.getElementById('npx').addEventListener('click',function(){p.style.display='none'});
}catch(e){}})();
