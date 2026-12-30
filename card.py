import os, re, zipfile
base='android/app/src/main'; jd=base+'/java/com/beastsilence/music'
os.makedirs(base+'/assets/cards',exist_ok=True)
zipfile.ZipFile('beast-cards.zip').extractall(base+'/assets/cards')
os.makedirs(base+'/res/layout',exist_ok=True)
cell='<TextView android:id="@+id/%s" android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1"/>'
open(base+'/res/layout/bsm_big.xml','w').write('''<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_width="match_parent" android:layout_height="wrap_content">
<ImageView android:id="@+id/bg" android:layout_width="match_parent" android:layout_height="wrap_content" android:adjustViewBounds="true"/>
<LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_alignTop="@id/bg" android:layout_alignBottom="@id/bg" android:orientation="vertical" android:weightSum="420">
<TextView android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="315"/>
<LinearLayout android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="105">'''
+''.join(cell%i for i in ['shuf','prev','play','next','rep','close'])+'</LinearLayout></LinearLayout></RelativeLayout>')

p=jd+'/BsmPlugin.java'; s=open(p).read()
new=r'''    static BsmPlugin self;
    static final String HOOK = "(function(){if(window.__c)return;var a=document.getElementById('au'),P=window.Capacitor&&Capacitor.Plugins.BSM;if(!a||!P)return;window.__c=1;function s(){if(!a.currentSrc)return;var m=navigator.mediaSession&&navigator.mediaSession.metadata;P.card({on:!a.paused,title:m&&m.title||'BEAST SILENCE',artist:m&&m.artist||'',src:a.currentSrc,pos:Math.floor(a.currentTime||0),dur:Math.floor(a.duration||0)})}['play','pause','loadedmetadata','seeked'].forEach(function(e){a.addEventListener(e,s)});setInterval(function(){if(!a.paused)s()},3000);s()})()";

    static void js(final String code) {
        if (self == null) return;
        final android.webkit.WebView w = self.getBridge().getWebView();
        w.post(new Runnable() { public void run() { w.evaluateJavascript(code, null); } });
    }

    @Override
    public void load() {
        self = this;
        final android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        h.postDelayed(new Runnable() { public void run() { js(HOOK); h.postDelayed(this, 3000); } }, 3000);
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
draw=r'''    Bitmap thumb, photo;
    String src = "", artist = "";
    boolean on = true;
    int pos = 0, dur = 0, idx = -1;

    void load() {
        idx++;
        try {
            java.io.InputStream in = getAssets().open(String.format(java.util.Locale.US, "cards/card%02d.jpg", idx % 20 + 1));
            photo = BitmapFactory.decodeStream(in);
            in.close();
        } catch (Exception e) {
        }
        thumb = null;
        try {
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

    void text(Canvas c, String t, float x, float y, float size, int c1, int c2, float max) {
        Paint p = new Paint(1);
        p.setTextSize(size);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        p.setColor(c1);
        if (c1 != c2) p.setShader(new LinearGradient(x, 0, x + max, 0, c1, c2, Shader.TileMode.CLAMP));
        int n = p.breakText(t, true, max, null);
        c.drawText(n < t.length() ? t.substring(0, Math.max(0, n - 1)) + "\u2026" : t, x, y, p);
    }

    String time(int t) {
        return String.format(java.util.Locale.US, "%02d:%02d", t / 60, t % 60);
    }

    Bitmap card() {
        Bitmap out = Bitmap.createBitmap(800, 336, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(out);
        c.scale(0.8f, 0.8f);
        Paint p = new Paint(1);
        RectF all = new RectF(8, 8, 992, 412);
        Path clip = new Path();
        clip.addRoundRect(all, 40, 40, Path.Direction.CW);
        c.save();
        c.clipPath(clip);
        c.drawColor(0xff14061f);
        if (photo != null) crop(c, photo, new RectF(520, 8, 992, 290));
        p.setShader(new LinearGradient(520, 0, 720, 0, 0xff14061f, 0x0014061f, Shader.TileMode.CLAMP));
        c.drawRect(520, 8, 720, 290, p);
        c.restore();
        p.setShader(null);
        RectF t = new RectF(30, 30, 290, 290);
        Path tc = new Path();
        tc.addRoundRect(t, 28, 28, Path.Direction.CW);
        c.save();
        c.clipPath(tc);
        if (thumb != null) crop(c, thumb, t);
        else if (photo != null) crop(c, photo, t);
        c.restore();
        text(c, "\u266b BEAST SILENCE", 315, 72, 30, 0xffffe600, 0xffffe600, 300);
        text(c, "MUSIC", 620, 72, 30, -1, -1, 120);
        text(c, title, 315, 150, 46, 0xff00e5ff, 0xffff2bd6, 420);
        text(c, artist, 315, 205, 34, 0xff66d9ff, 0xffd070ff, 340);
        text(c, time(pos), 315, 302, 26, -1, -1, 90);
        text(c, time(dur), 892, 302, 26, -1, -1, 90);
        p.setStrokeWidth(10);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setColor(0xff666666);
        c.drawLine(405, 293, 875, 293, p);
        p.setColor(0xffff2bd6);
        float x = 405 + (dur > 0 ? 470f * Math.min(pos, dur) / dur : 0);
        c.drawLine(405, 293, x, 293, p);
        c.drawCircle(x, 293, 13, p);
        String[] icon = {"\u21c4", "\u25c0\u25c0", on ? "\u275a\u275a" : "\u25b6", "\u25b6\u25b6", "\u21bb", "\u2715"};
        p.setTextAlign(Paint.Align.CENTER);
        p.setTextSize(48);
        for (int i = 0; i < 6; i++) {
            p.setColor(i == 0 || i == 4 ? 0xffff2bd6 : -1);
            c.drawText(icon[i], 83 + i * 166.7f, 378, p);
        }
        p.setStyle(Paint.Style.STROKE);
        p.setColor(0xffff2bd6);
        p.setStrokeWidth(5);
        c.drawCircle(416, 362, 45, p);
        p.setStrokeWidth(8);
        p.setShadowLayer(8, 0, 0, 0xff00b3ff);
        c.drawRoundRect(all, 40, 40, p);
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
        b.setCustomBigContentView(v);
        if (Build.VERSION.SDK_INT >= 24) b.setStyle(new Notification.DecoratedCustomViewStyle());
        b.setOnlyAlertOnce(true);
        return b.build();''')
start=r'''    public int onStartCommand(Intent intent, int flags, int startId) {
        String act = intent == null ? null : intent.getAction();
        if (act != null) {
            if (act.equals("close")) {
                BsmPlugin.js("document.getElementById('au').pause()");
                BsmPlugin.playing = false;
                inst = null;
                stopForeground(true);
                stopSelf();
            } else if (act.equals("play")) {
                BsmPlugin.js("var a=document.getElementById('au');a.paused?a.play():a.pause()");
            } else {
                BsmPlugin.js("document.getElementById('" + act + "').click()");
            }
            return START_NOT_STICKY;
        }
        if (intent != null) {
            title = intent.getStringExtra("title");
            artist = intent.getStringExtra("artist");
            on = intent.getBooleanExtra("on", true);
            pos = intent.getIntExtra("pos", 0);
            dur = intent.getIntExtra("dur", 0);
            String n = intent.getStringExtra("src");
            if (n != null && !n.equals(src)) {
                src = n;
                load();
            }
        }
'''
s,n=re.subn(r'    public int onStartCommand.*?(?=        Notification n = build\(\);)',lambda m:start,s,flags=re.S)
assert n==1
imp=['graphics.'+x for x in 'Bitmap BitmapFactory Canvas LinearGradient Paint Path Rect RectF Shader Typeface'.split()]+['media.MediaMetadataRetriever','net.Uri','widget.RemoteViews']
s=s.replace('import android.app.Notification;',''.join('import android.%s;\n'%i for i in imp)+'import android.app.Notification;',1)
open(p,'w').write(s)
print('CARD OK')
