(function(){
var VER='V5';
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
(function(){var box=document.getElementById('cats');if(!box)return;
function r(){[].forEach.call(box.querySelectorAll('.cat>div:last-child'),function(d){if(d.textContent.trim()==='LOVE'){d.textContent='NIGHT SUKOON';d.style.cssText='white-space:normal;overflow:visible;font-size:10px;line-height:1.3;text-align:center'}})}
new MutationObserver(r).observe(box,{childList:true,subtree:true});r();
var p=window.put;if(p)window.put=function(o){if(o&&o.personal&&!o.cat)o.cat='LOVE';return p.apply(this,arguments)}})();

/* uploaded songs live only inside NIGHT SUKOON, including the ones already saved */
(function(){var st=document.createElement('style');st.textContent='#g4{display:none!important}';document.head.appendChild(st);
setInterval(function(){try{var n=0;items.forEach(function(s){if(s.personal&&s.cat!=='LOVE'){s.cat='LOVE';put(s);n++}});if(n)render()}catch(e){}},2000)})();
