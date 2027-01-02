import os, re, zipfile
base='android/app/src/main'; jd=base+'/java/com/beastsilence/music'
os.makedirs(base+'/assets/cards',exist_ok=True)
zipfile.ZipFile('beast-cards.zip').extractall(base+'/assets/cards')
os.makedirs(base+'/res/layout',exist_ok=True)
def row(h,cells):
    x='<LinearLayout android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="%d" android:weightSum="1000">'%h
    for i,w in cells:
        x+='<TextView %sandroid:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="%d"/>'%('android:id="@+id/%s" '%i if i else '',w)
    return x+'</LinearLayout>'
open(base+'/res/layout/bsm_big.xml','w').write('<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_width="match_parent" android:layout_height="wrap_content"><ImageView android:id="@+id/bg" android:layout_width="match_parent" android:layout_height="wrap_content" android:adjustViewBounds="true"/><LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_alignTop="@id/bg" android:layout_alignBottom="@id/bg" android:orientation="vertical" android:weightSum="566">'
+row(100,[(None,890),('close',110)])+row(180,[(None,1000)])+row(88,[(None,405),('shuf',100),('prev',100),('play',101),('next',101),('rep',100),(None,93)])+row(22,[(None,1000)])+row(50,[(None,440)]+[('k%d'%i,36) for i in range(12)]+[(None,128)])+row(126,[(None,1000)])+'</LinearLayout></RelativeLayout>')
open(base+'/assets/edit.js','w').write(r'''(function(){if(window.__ed||!window.Capacitor)return;var P=Capacitor.Plugins.BSM;var bx=document.getElementById('box');if(!P||!bx)return;window.__ed=1;
function el(t,css,txt){var e=document.createElement(t);e.style.cssText=css||'';if(txt)e.textContent=txt;return e}
var B='margin:6px;padding:10px 14px;border-radius:20px;border:2px solid #ff2bd6;background:#18041e;color:#fff;font-size:15px';
var o=el('button','display:block;width:100%;margin:6px 0 10px;padding:11px;border-radius:18px;border:2px solid #ff2bd6;background:#18041e;color:#fff;font-size:14px;font-weight:700',String.fromCodePoint(128444)+' CARD PHOTO');o.id='cpb';
new MutationObserver(function(){var g=document.getElementById('owg');if(g&&!document.getElementById('cpb'))g.parentNode.insertBefore(o,g)}).observe(bx,{childList:true,subtree:true});
var v=el('div','display:none;position:fixed;inset:0;z-index:99999;background:#0c0212;color:#fff;text-align:center;padding:40px 8px;overflow:auto');document.body.appendChild(v);
var cv=el('canvas','max-width:96%;max-height:45vh;touch-action:none;border:2px solid #ff2bd6'),g=cv.getContext('2d');
var side='right',im=null,z=1,x=0,y=0,last=null;
function draw(guide){g.fillStyle='#18041e';g.fillRect(0,0,cv.width,cv.height);if(!im)return;var k=Math.max(cv.width/im.width,cv.height/im.height)*z,w=im.width*k,h=im.height*k;
x=Math.min(0,Math.max(cv.width-w,x));y=Math.min(0,Math.max(cv.height-h,y));g.drawImage(im,x,y,w,h);
if(guide&&side=='right'){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(20,19,290,396);g.fillStyle='#fff';g.font='30px sans-serif';g.fillText('Thumbnail here',80,225)}}
function pick(s){side=s;cv.width=s=='right'?976:290;cv.height=s=='right'?434:396;im=null;draw();f.value='';f.click()}
var f=el('input','display:none');f.type='file';f.accept='image/*';
f.onchange=function(){var i=new Image();i.onload=function(){im=i;z=1;r.value=1;var k=Math.max(cv.width/i.width,cv.height/i.height);x=(cv.width-i.width*k)/2;y=(cv.height-i.height*k)/2;draw(1)};i.src=URL.createObjectURL(f.files[0])};
var r=el('input','width:90%;margin:14px 0');r.type='range';r.min=1;r.max=4;r.step=.02;r.value=1;r.oninput=function(){var n=+r.value,q=n/z;x=cv.width/2-(cv.width/2-x)*q;y=cv.height/2-(cv.height/2-y)*q;z=n;draw(1)};
cv.onpointerdown=function(e){last=e;cv.setPointerCapture(e.pointerId)};cv.onpointerup=function(){last=null};
cv.onpointermove=function(e){if(!last)return;var k=cv.width/cv.clientWidth;x+=(e.clientX-last.clientX)*k;y+=(e.clientY-last.clientY)*k;last=e;draw(1)};
function btn(t,fn){var b=el('button',B,t);b.onclick=fn;v.appendChild(b)}
btn('Choose Right Photo',function(){pick('right')});
v.appendChild(el('div','margin:8px','Drag to move, use the slider to zoom'));v.appendChild(cv);v.appendChild(r);v.appendChild(f);
btn('Save',function(){if(!im)return;draw();P.pic({side:side,data:cv.toDataURL('image/jpeg',.88).split(',')[1]}).then(function(){alert('Photo saved')});draw(1)});
btn('Use Default',function(){P.pic({side:side,data:''}).then(function(){alert('Default restored')})});
btn('Close',function(){v.style.display='none'});
o.onclick=function(){document.getElementById('sh').className='sh';v.style.display='block'}})();
(function(){if(window.__lt)return;window.__lt=1;var c=document.createElement('style');c.textContent='*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';document.head.appendChild(c);var held=[];
document.addEventListener('visibilitychange',function(){if(document.hidden){held=[].filter.call(document.querySelectorAll('video'),function(v){return !v.paused});held.forEach(function(v){v.pause()})}else{held.forEach(function(v){v.play().catch(function(){})});held=[]}})})();
(function(){if(window.__id)return;var n=document.querySelector('nav.nav');if(!n)return;window.__id=1;
var q=n.querySelector('[data-v=search]');if(q)q.style.display='none';
var b=document.createElement('button');function uid(){var v=localStorage.getItem('bsm_id')||'';if(!v){var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',t='';for(var i=0;i<8;i++)t+=A.charAt(Math.floor(Math.random()*32));v='BSM-'+t.slice(0,4)+'-'+t.slice(4);localStorage.setItem('bsm_id',v)}return v}
b.innerHTML='<i style="font-style:normal;font-size:22px">&#128100;</i>MY ID<span style="display:block;font-size:8px;color:#fff">'+uid()+'</span>';n.appendChild(b);
b.onclick=function(e){e.stopPropagation();var id=uid();
open('<h3>MY ID</h3><div class="tx" style="font-size:22px;color:#fff;font-weight:800;text-align:center;margin:10px 0;user-select:all">'+id+'</div><div class="tx" style="margin-bottom:8px">COPY YOUR ID AND SEND IT TO THE OWNER TO BUY A BIRD. THEN ENTER THE CODE YOU GET.</div><div class="row"><button class="b" id="idc">COPY ID</button><button class="b" id="idr">ENTER CODE</button><button class="b g" id="fc">CLOSE</button></div>');
document.getElementById('idc').onclick=function(){owCopy(id,'ID COPIED')};document.getElementById('idr').onclick=function(){redeemSheet()};document.getElementById('fc').onclick=close}})();
(function(){if(window.__th)return;var P=window.Capacitor&&Capacitor.Plugins.BSM,t=document.getElementById('th');if(!P||!t)return;window.__th=1;var last='';
setInterval(function(){var m=/url\(["']?(.*?)["']?\)/.exec(t.style.backgroundImage||''),u=m?m[1]:'';if(!u||u===last)return;last=u;var i=new Image();i.crossOrigin='anonymous';i.onload=function(){var c=document.createElement('canvas');c.width=290;c.height=396;var g=c.getContext('2d'),k=Math.max(290/i.width,396/i.height);g.drawImage(i,(290-i.width*k)/2,(396-i.height*k)/2,i.width*k,i.height*k);try{P.pic({side:'art',data:c.toDataURL('image/jpeg',.9).split(',')[1]})}catch(e){}};i.src=u},1000)})();
(function(){if(window.__vd)return;var m=document.getElementById('vm'),w=document.getElementById('vmv');if(!m||!w)return;window.__vd=1;var P=window.Capacitor&&Capacitor.Plugins.BSM,st=[],open=false,show=false;
var c=document.createElement('style');c.textContent='#vm.open{z-index:99990!important;background:#000!important}#vm.open #vmv{position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;border-radius:0!important;object-fit:contain!important;z-index:1}#vm.open #vmx{position:fixed!important;top:36px;left:12px;z-index:3}#vm.open #vmt{position:fixed!important;top:44px;left:76px;z-index:3}#vm.open #vmr{position:fixed!important;bottom:90px;left:0;right:0;justify-content:center;z-index:3}#vm.bsh #vmx,#vm.bsh #vmt,#vm.bsh #vmr{display:none!important}';document.head.appendChild(c);
function ui(on){show=on;w.controls=on;m.classList.toggle('bsh',!on)}
w.addEventListener('click',function(e){e.preventDefault();ui(!show)});
new MutationObserver(function(){var n=m.classList.contains('open');if(n==open)return;open=n;if(n){st=[].filter.call(document.querySelectorAll('video'),function(x){return x!==w&&!x.paused});st.forEach(function(x){x.pause()});ui(false)}else{st.forEach(function(x){x.play().catch(function(){})})}if(P)P.full({on:n})}).observe(m,{attributes:true,attributeFilter:['class']})})()''')

p=jd+'/BsmPlugin.java'; s=open(p).read()
new=r'''    static BsmPlugin self;
    static final String HOOK = "(function(){if(window.__c)return;var a=document.getElementById('au'),P=window.Capacitor&&Capacitor.Plugins.BSM;if(!a||!P)return;window.__c=1;function s(){if(!a.currentSrc)return;var g=function(i){var e=document.getElementById(i);return e?e.textContent:''},c=null;try{c=curS()}catch(e){}var sh=false,rp=false;try{sh=!!shuf;rp=!!rep}catch(e){}P.card({shuf:sh,rep:rp,on:!a.paused,title:c&&c.name||g('now')||'SONG',artist:g('sub'),src:a.currentSrc,pos:Math.floor(a.currentTime||0),dur:Math.floor(a.duration||0)})}['play','pause','loadedmetadata','seeked'].forEach(function(e){a.addEventListener(e,s)});['shuf','rep'].forEach(function(i){var e=document.getElementById(i);if(e)e.addEventListener('click',function(){setTimeout(s,150)})});setInterval(function(){if(!a.paused)s()},1000);s()})()";

    static final String PLAY = "(function(){var a=document.getElementById('au'),t=a.currentTime;function again(){a.load();a.addEventListener('loadedmetadata',function(){a.currentTime=t;a.play()},{once:true})}var p=a.play();if(p)p.catch(again);setTimeout(function(){if(!a.paused&&a.currentTime===t)again()},2500)})()";

    static void js(final String code) {
        if (self == null) return;
        final android.webkit.WebView w = self.getBridge().getWebView();
        w.post(new Runnable() { public void run() { w.onResume(); w.resumeTimers(); w.dispatchWindowVisibilityChanged(0); w.evaluateJavascript(code, null); } });
    }

    @Override
    public void load() {
        self = this;
        if (Build.VERSION.SDK_INT >= 26) getBridge().getWebView().setRendererPriorityPolicy(android.webkit.WebView.RENDERER_PRIORITY_IMPORTANT, false);
        final android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        h.postDelayed(new Runnable() { public void run() { js(HOOK); try { java.io.InputStream in = getContext().getAssets().open("edit.js"); js(new java.util.Scanner(in, "UTF-8").useDelimiter("\\A").next()); in.close(); } catch (Exception e) { } h.postDelayed(this, 3000); } }, 3000);
    }

    @PluginMethod
    public void full(PluginCall call) {
        final boolean f = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(new Runnable() {
            public void run() {
                getActivity().getWindow().getDecorView().setSystemUiVisibility(f ? 4 | 2 | 4096 | 1024 | 512 : 0);
            }
        });
        call.resolve();
    }

    @PluginMethod
    public void pic(PluginCall call) {
        java.io.File f = new java.io.File(getContext().getFilesDir(), "art".equals(call.getString("side")) ? "art.jpg" : "right.jpg");
        String d = call.getString("data", "");
        try {
            if (d.length() == 0) f.delete();
            else {
                java.io.FileOutputStream o = new java.io.FileOutputStream(f);
                o.write(android.util.Base64.decode(d, android.util.Base64.DEFAULT));
                o.close();
            }
            if (MusicService.inst != null) MusicService.inst.refresh();
            call.resolve();
        } catch (Exception e) {
            call.reject("save failed");
        }
    }

    @PluginMethod
    public void setPlaying(PluginCall call) {
        call.resolve();
    }

    @PluginMethod
    public void card(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        Context c = getContext();
        if (on || MusicService.inst != null) {
            playing = true;
            Intent i = new Intent(c, MusicService.class);
            i.putExtra("on", on);
            i.putExtra("shuf", Boolean.TRUE.equals(call.getBoolean("shuf", false)));
            i.putExtra("rep", Boolean.TRUE.equals(call.getBoolean("rep", false)));
            i.putExtra("title", call.getString("title", ""));
            i.putExtra("artist", call.getString("artist", ""));
            i.putExtra("src", call.getString("src", ""));
            i.putExtra("pos", call.getInt("pos", 0));
            i.putExtra("dur", call.getInt("dur", 0));
            try {
                if (MusicService.inst != null) MusicService.inst.onStartCommand(i, 0, 0);
                else if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i);
                else c.startService(i);
            } catch (Exception e) {
            }
        }
        call.resolve();
    }

'''
s,n=re.subn(r'    @PluginMethod\s+public void setPlaying.*?(?=    private String mediaAlias)',lambda m:new,s,flags=re.S)
assert n==1; open(p,'w').write(s)

p=jd+'/MusicService.java'; s=open(p).read()
# top section (silent), so the phone is more likely to show it already open
assert 'IMPORTANCE_LOW' in s
s=s.replace('"bsm_play"','"bsm_play3"')
s,n=re.subn(r'(\n\s*)(\w+)\.createNotificationChannel\((\w+)\);',lambda m:m[1]+m[3]+'.setSound(null, null);'+m[1]+m[3]+'.setLockscreenVisibility(1);'+m[1]+m[2]+'.createNotificationChannel('+m[3]+');',s)
s=s.replace('IMPORTANCE_LOW','IMPORTANCE_DEFAULT')
print('channel',n)
draw=r'''    Bitmap thumb, photo, other, mine;
    String src = "", artist = "";
    boolean on = true, shuf = false, loop = false;
    int pos = 0, dur = 0, idx = -1;

    void load() {
        try {
            java.io.InputStream in = getAssets().open(String.format(java.util.Locale.US, "cards/card%02d.jpg", idx % 20 + 1));
            photo = BitmapFactory.decodeStream(in);
            in.close();
        } catch (Exception e) {
        }
        try {
            java.io.InputStream in = getAssets().open(String.format(java.util.Locale.US, "cards/card%02d.jpg", (idx + 7) % 20 + 1));
            other = BitmapFactory.decodeStream(in);
            in.close();
        } catch (Exception e) {
        }
        thumb = null;
        mine = BitmapFactory.decodeFile(getFilesDir() + "/right.jpg");
        if (thumb == null) try {
            String u = Uri.parse(src).getQueryParameter("u");
            MediaMetadataRetriever r = new MediaMetadataRetriever();
            r.setDataSource(this, Uri.parse(u));
            byte[] b = r.getEmbeddedPicture();
            if (b != null) thumb = BitmapFactory.decodeByteArray(b, 0, b.length);
            else thumb = r.getFrameAtTime(1000000);
            r.release();
        } catch (Exception e) {
        }
    }

    void crop(Canvas c, Bitmap b, RectF d) {
        float k = Math.max(d.width() / b.getWidth(), d.height() / b.getHeight());
        int w = (int) (d.width() / k), h = (int) (d.height() / k);
        int x = (b.getWidth() - w) / 2, y = (b.getHeight() - h) / 2;
        c.drawBitmap(b, new Rect(x, y, x + w, y + h), d, new Paint(3));
    }

    android.media.session.MediaSession ms;

    void session() {
        if (ms == null) {
            ms = new android.media.session.MediaSession(this, "bsm");
            ms.setCallback(new android.media.session.MediaSession.Callback() {
                @Override
                public void onPlay() { BsmPlugin.js(BsmPlugin.PLAY); }
                @Override
                public void onPause() { BsmPlugin.js("document.getElementById('au').pause()"); }
                @Override
                public void onStop() { BsmPlugin.js("document.getElementById('au').pause()"); }
                @Override
                public void onSkipToNext() { BsmPlugin.js("step(1)"); }
                @Override
                public void onFastForward() { BsmPlugin.js("step(1)"); }
                @Override
                public void onRewind() { BsmPlugin.js("step(-1)"); }
                @Override
                public void onSkipToPrevious() { BsmPlugin.js("step(-1)"); }
            }, new android.os.Handler(android.os.Looper.getMainLooper()));
            ms.setActive(true);
        }
        ms.setPlaybackState(new android.media.session.PlaybackState.Builder()
                .setActions(android.media.session.PlaybackState.ACTION_PLAY | android.media.session.PlaybackState.ACTION_PAUSE
                        | android.media.session.PlaybackState.ACTION_PLAY_PAUSE | android.media.session.PlaybackState.ACTION_STOP
                        | android.media.session.PlaybackState.ACTION_FAST_FORWARD | android.media.session.PlaybackState.ACTION_REWIND
                        | android.media.session.PlaybackState.ACTION_SKIP_TO_NEXT | android.media.session.PlaybackState.ACTION_SKIP_TO_PREVIOUS)
                .setState(on ? android.media.session.PlaybackState.STATE_PLAYING : android.media.session.PlaybackState.STATE_PAUSED, pos * 1000L, on ? 1f : 0f)
                .build());
        ms.setMetadata(new android.media.MediaMetadata.Builder()
                .putString(android.media.MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(android.media.MediaMetadata.METADATA_KEY_ARTIST, artist)
                .putLong(android.media.MediaMetadata.METADATA_KEY_DURATION, dur * 1000L)
                .build());
    }

    void refresh() {
        load();
        ((android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(77, build());
    }

    void text(Canvas c, String t, float x, float y, float size, int c1, int c2, float max) {
        Paint p = new Paint(1);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        p.setTextSize(size);
        while (p.measureText(t) > max && p.getTextSize() > size * 0.7f) p.setTextSize(p.getTextSize() - 2);
        int n = p.breakText(t, true, max, null);
        if (n < t.length()) t = t.substring(0, Math.max(0, n - 1)) + "\u2026";
        p.setColor(c1);
        if (c1 != c2) p.setShader(new LinearGradient(x, 0, x + p.measureText(t), 0, c1, c2, Shader.TileMode.CLAMP));
        p.setShadowLayer(5, 0, 1, 0xff000000);
        c.drawText(t, x, y, p);
    }

    String time(int t) {
        return String.format(java.util.Locale.US, "%02d:%02d", t / 60, t % 60);
    }

    void frame(Canvas c, RectF r, float round) {
        Paint p = new Paint(1);
        p.setStyle(Paint.Style.STROKE);
        p.setColor(0xffff2bd6);
        p.setStrokeWidth(5);
        p.setShadowLayer(12, 0, 0, 0xff963cff);
        c.drawRoundRect(r, round, round, p);
    }

    void skip(Canvas c, Paint p, float x, int d) {
        Path t = new Path();
        t.moveTo(x - 18 * d, 268);
        t.lineTo(x + 12 * d, 290);
        t.lineTo(x - 18 * d, 312);
        t.close();
        c.drawPath(t, p);
        c.drawRect(Math.min(x + 13 * d, x + 20 * d), 268, Math.max(x + 13 * d, x + 20 * d), 312, p);
    }

    Bitmap card() {
        Bitmap out = Bitmap.createBitmap(900, 509, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(out);
        c.scale(0.9f, 0.9f);
        Paint p = new Paint(1);
        RectF all = new RectF(12, 12, 988, 446);
        Path clip = new Path();
        clip.addRoundRect(all, 40, 40, Path.Direction.CW);
        c.save();
        c.clipPath(clip);
        c.drawColor(0xff14061f);
        if (mine != null) crop(c, mine, all);
        else if (photo != null) {
            crop(c, photo, all);
            crop(c, photo, new RectF(310, 12, 988, 446));
        }
        p.setShader(new android.graphics.RadialGradient(470, 150, 330, 0xbb000000, 0, Shader.TileMode.CLAMP));
        c.drawRect(all, p);
        p.setShader(new LinearGradient(0, 360, 0, 446, 0, 0xaa000000, Shader.TileMode.CLAMP));
        c.drawRect(12, 360, 988, 446, p);
        c.restore();
        p.setShader(null);
        RectF t = new RectF(32, 31, 322, 427);
        Path tc = new Path();
        tc.addRoundRect(t, 30, 30, Path.Direction.CW);
        c.save();
        c.clipPath(tc);
        Bitmap art = BitmapFactory.decodeFile(getFilesDir() + "/art.jpg");
        Bitmap left = art != null ? art : thumb;
        if (left != null) crop(c, left, t);
        c.restore();
        frame(c, t, 30);
        frame(c, all, 40);
        text(c, "\u266b BEAST SILENCE", 345, 74, 27, 0xffffe600, 0xffffe600, 300);
        text(c, "MUSIC", 640, 74, 27, -1, -1, 120);
        text(c, title, 345, 145, 46, 0xff00e5ff, 0xffff3cdc, 370);
        text(c, artist + "  \u2661", 352, 210, 38, 0xff50d2ff, 0xffd26eff, 300);
        p.setColor(0xffff2bd6);
        text(c, "\u21c4", 431, 339, 48, shuf ? 0xffff2bd6 : 0x99ffffff, shuf ? 0xffff2bd6 : 0x99ffffff, 60);
        text(c, "\u21bb", 835, 339, 50, loop ? 0xffff2bd6 : 0x99ffffff, loop ? 0xffff2bd6 : 0x99ffffff, 60);
        p.setColor(0xffff2bd6);
        if (shuf) c.drawCircle(455, 360, 6, p);
        if (loop) c.drawCircle(857, 360, 6, p);
        p.setColor(-1);
        c.save();
        c.translate(0, 32);
        skip(c, p, 555, -1);
        skip(c, p, 757, 1);
        if (on) {
            c.drawRect(639, 270, 649, 310, p);
            c.drawRect(663, 270, 673, 310, p);
        } else {
            Path tri = new Path();
            tri.moveTo(642, 268);
            tri.lineTo(678, 290);
            tri.lineTo(642, 312);
            tri.close();
            c.drawPath(tri, p);
        }
        p.setStyle(Paint.Style.STROKE);
        p.setColor(0xffff2bd6);
        p.setStrokeWidth(6);
        c.drawCircle(656, 290, 44, p);
        c.restore();
        p.setStyle(Paint.Style.FILL);
        text(c, time(pos), 345, 417, 26, -1, -1, 90);
        text(c, time(dur), 890, 417, 26, -1, -1, 90);
        p.setStrokeWidth(10);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setColor(0xff969696);
        c.drawLine(440, 408, 872, 408, p);
        p.setColor(0xffff2bd6);
        float x = 440 + (dur > 0 ? 432f * Math.min(pos, dur) / dur : 0);
        c.drawLine(440, 408, x, 408, p);
        c.drawCircle(x, 408, 15, p);
        p.setColor(0xcc14061f);
        c.drawCircle(949, 51, 21, p);
        text(c, "\u2715", 937, 61, 28, -1, -1, 40);
        RectF bar = new RectF(12, 464, 988, 554);
        p.setColor(0xff1c1022);
        c.drawRoundRect(bar, 34, 34, p);
        frame(c, bar, 34);
        text(c, "\ud83c\udfa7", 42, 524, 46, -1, -1, 70);
        text(c, "BEAST SILENCE", 122, 504, 28, 0xff78b4ff, 0xff78b4ff, 600);
        text(c, "Music is playing in background...", 122, 538, 26, 0xffeb96ff, 0xffeb96ff, 700);
        return out;
    }

    Notification build() {'''
s=s.replace('    Notification build() {',draw,1)
s=s.replace('        return b.build();','''        RemoteViews v = new RemoteViews(getPackageName(), R.layout.bsm_big);
        v.setImageViewBitmap(R.id.bg, card());
        int[] ids = {R.id.shuf, R.id.prev, R.id.play, R.id.next, R.id.rep, R.id.close};
        String[] acts = {"shuf", "prev", "play", "next", "rep", "close"};
        for (int i = 0; i < 6; i++) {
            Intent a = new Intent(this, MusicService.class).setAction(acts[i]);
            v.setOnClickPendingIntent(ids[i], PendingIntent.getService(this, i + 1, a, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        }
        for (int i = 0; i < 12; i++) {
            Intent a = new Intent(this, MusicService.class).setAction("k" + i);
            v.setOnClickPendingIntent(getResources().getIdentifier("k" + i, "id", getPackageName()), PendingIntent.getService(this, 20 + i, a, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        }
        b.setCustomBigContentView(v);
        if (Build.VERSION.SDK_INT >= 24) b.setStyle(new Notification.DecoratedCustomViewStyle());
        session();
        b.setOnlyAlertOnce(true);
        b.setVisibility(Notification.VISIBILITY_PUBLIC);
        return b.build();''')
start=r'''    public int onStartCommand(Intent intent, int flags, int startId) {
        String act = intent == null ? null : intent.getAction();
        if (act != null) {
            if (act.equals("close")) {
                BsmPlugin.js("document.getElementById('au').pause()");
                BsmPlugin.playing = false;
                inst = null;
                if (ms != null) { ms.release(); ms = null; }
                stopForeground(true);
                stopSelf();
            } else if (act.equals("play")) {
                BsmPlugin.js("if(document.getElementById('au').paused){" + BsmPlugin.PLAY + "}else document.getElementById('au').pause()");
            } else if (act.startsWith("k")) {
                BsmPlugin.js("var a=document.getElementById('au');if(a.duration)a.currentTime=a.duration*(" + act.substring(1) + "+0.5)/12");
            } else {
                BsmPlugin.js("document.getElementById('" + act + "').click()");
            }
            return START_NOT_STICKY;
        }
        if (intent != null) {
            title = intent.getStringExtra("title");
            artist = intent.getStringExtra("artist");
            on = intent.getBooleanExtra("on", true);
            shuf = intent.getBooleanExtra("shuf", false);
            loop = intent.getBooleanExtra("rep", false);
            pos = intent.getIntExtra("pos", 0);
            dur = intent.getIntExtra("dur", 0);
            String n = intent.getStringExtra("src");
            if (n != null && !n.equals(src)) {
                src = n;
                android.content.SharedPreferences sp = getSharedPreferences("bsm_card", 0);
                idx = (sp.getInt("i", -1) + 1) % 20;
                sp.edit().putInt("i", idx).apply();
                load();
            }
        }
'''
s,n=re.subn(r'    public int onStartCommand.*?(?=        Notification n = build\(\);)',lambda m:start,s,flags=re.S)
assert n==1
imp=['graphics.'+x for x in 'Bitmap BitmapFactory Canvas LinearGradient Paint Path Rect RectF Shader Typeface'.split()]+['media.MediaMetadataRetriever','net.Uri','widget.RemoteViews']
s=s.replace('import android.app.Notification;',''.join('import android.%s;\n'%i for i in imp)+'import android.app.Notification;',1)
open(p,'w').write(s)
# app icon: point the app straight at our own picture
import shutil
res=base+'/res'
for d in ['drawable-nodpi','drawable','drawable-anydpi-v26']: os.makedirs(res+'/'+d,exist_ok=True)
shutil.copy('beast-icon.png',res+'/drawable-nodpi/bsm_logo.png')
open(res+'/drawable/bsm_ic.xml','w').write('<bitmap xmlns:android="http://schemas.android.com/apk/res/android" android:src="@drawable/bsm_logo"/>')
open(res+'/drawable-anydpi-v26/bsm_ic.xml','w').write('<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@android:color/black"/><foreground><inset android:drawable="@drawable/bsm_logo" android:inset="16.7%"/></foreground></adaptive-icon>')
mf=base+'/AndroidManifest.xml'; m=open(mf).read()
m=re.sub(r'\s+android:(icon|roundIcon)="[^"]*"','',m)
m=m.replace('<application','<application android:icon="@drawable/bsm_ic" android:roundIcon="@drawable/bsm_ic"',1)
open(mf,'w').write(m)
print('CARD OK')
