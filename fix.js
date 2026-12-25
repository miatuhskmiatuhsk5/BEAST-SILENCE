(function(){
var VER='V4';
var C=window.Capacitor;
var apk=!!(C&&C.isNativePlatform&&C.isNativePlatform());
if(!apk)return;
function $(i){return document.getElementById(i)}
function badge(t,ms){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.85);color:#0f0;border:1px solid #0f0;border-radius:12px;padding:4px 12px;font:700 11px sans-serif;letter-spacing:1px;z-index:99999;pointer-events:none';document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},ms||3000)}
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
function send(p){
var P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.BSM;if(!P)return;
var t='BEAST SILENCE';try{if(navigator.mediaSession&&navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title)t=navigator.mediaSession.metadata.title}catch(e){}
try{P.setPlaying({playing:p,title:t})}catch(e){}}
function up(){
clearTimeout(tm);
if(!au)return;
var p=!au.paused&&!au.ended;
if(p){send(true)}else{tm=setTimeout(function(){if(au.paused||au.ended)send(false)},20000)}}
function start(){
au=$('au');
if(au){['play','playing','pause','ended','loadedmetadata'].forEach(function(ev){au.addEventListener(ev,up)})}
badge(VER+' APK MODE',3000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
