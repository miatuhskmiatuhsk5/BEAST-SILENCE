import os

base = 'android/app/src/main'
jd = base + '/java/com/beastsilence/music'
os.makedirs(jd, exist_ok=True)

# ---- manifest: permissions, cleartext to the in-app media server, the playing service ----
mp = base + '/AndroidManifest.xml'
m = open(mp, encoding='utf-8').read()
perms = """
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
"""
key = '<uses-permission android:name="android.permission.INTERNET" />'
assert key in m
for line in perms.strip().split('\n'):
    name = line.split('android:name="')[1].split('"')[0]
    if name not in m:
        m = m.replace(key, key + '\n' + line, 1)
svc = '        <service android:name=".MusicService" android:exported="false" android:foregroundServiceType="mediaPlayback" />\n'
if 'MusicService' not in m:
    m = m.replace('</application>', svc + '    </application>')
if 'usesCleartextTraffic' not in m:
    m = m.replace('<application', '<application android:usesCleartextTraffic="true"', 1)
open(mp, 'w', encoding='utf-8').write(m)

# ---- fixed signing key and version number, so a new APK installs over the old one ----
bp = 'android/app/build.gradle'
b = open(bp, encoding='utf-8').read()
if os.path.exists('debug.keystore') and 'bsm-sign' not in b:
    sign = """
    // bsm-sign
    signingConfigs {
        debug {
            storeFile rootProject.file('../debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
"""
    b = b.replace('android {', 'android {' + sign, 1)
vc = os.environ.get('GITHUB_RUN_NUMBER', '1')
b = b.replace('versionCode 1', 'versionCode ' + vc, 1)
open(bp, 'w', encoding='utf-8').write(b)

# ---- MainActivity ----
open(jd + '/MainActivity.java', 'w', encoding='utf-8').write(r"""package com.beastsilence.music;

import android.Manifest;
import android.os.Build;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(BsmPlugin.class);
        super.onCreate(savedInstanceState);
        try {
            WebView w = getBridge().getWebView();
            w.getSettings().setMediaPlaybackRequiresUserGesture(false);
            w.getSettings().setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        } catch (Exception e) {
        }
        if (Build.VERSION.SDK_INT >= 33) {
            try {
                requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 11);
            } catch (Exception e) {
            }
        }
    }

    private void keepAlive() {
        if (BsmPlugin.playing) {
            try {
                WebView w = getBridge().getWebView();
                w.onResume();
                w.resumeTimers();
            } catch (Exception e) {
            }
        }
    }

    @Override
    public void onPause() {
        super.onPause();
        keepAlive();
    }

    @Override
    public void onStop() {
        super.onStop();
        keepAlive();
    }

    @Override
    public void onBackPressed() {
        try {
            WebView w = getBridge().getWebView();
            w.evaluateJavascript("(function(){try{return window.BSM_BACK?window.BSM_BACK():false}catch(e){return false}})()", new ValueCallback<String>() {
                @Override
                public void onReceiveValue(String v) {
                    if (!"true".equals(v)) {
                        moveTaskToBack(true);
                    }
                }
            });
        } catch (Exception e) {
            moveTaskToBack(true);
        }
    }
}
""")

# ---- small web server inside the app that streams phone media with seeking ----
open(jd + '/MediaServer.java', 'w', encoding='utf-8').write(r"""package com.beastsilence.music;

import android.content.Context;
import android.net.Uri;
import android.os.ParcelFileDescriptor;

import java.io.BufferedOutputStream;
import java.io.BufferedReader;
import java.io.FileInputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.security.SecureRandom;

public class MediaServer {
    private static MediaServer inst;
    final Context ctx;
    ServerSocket ss;
    int port = 0;
    String token;

    static synchronized MediaServer get(Context c) {
        if (inst == null) {
            inst = new MediaServer(c.getApplicationContext());
            inst.start();
        }
        return inst;
    }

    MediaServer(Context c) {
        ctx = c;
        byte[] b = new byte[16];
        new SecureRandom().nextBytes(b);
        StringBuilder sb = new StringBuilder();
        for (byte x : b) {
            sb.append(String.format("%02x", x));
        }
        token = sb.toString();
    }

    void start() {
        try {
            ss = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1"));
            port = ss.getLocalPort();
        } catch (Exception e) {
            return;
        }
        Thread t = new Thread(new Runnable() {
            @Override
            public void run() {
                while (true) {
                    try {
                        final Socket s = ss.accept();
                        Thread h = new Thread(new Runnable() {
                            @Override
                            public void run() {
                                handle(s);
                            }
                        });
                        h.setDaemon(true);
                        h.start();
                    } catch (Exception e) {
                        return;
                    }
                }
            }
        });
        t.setDaemon(true);
        t.start();
    }

    void head(OutputStream out, String status, String mime, long len, String extra) throws Exception {
        String h = "HTTP/1.1 " + status + "\r\n"
                + "Content-Type: " + mime + "\r\n"
                + "Content-Length: " + len + "\r\n"
                + "Accept-Ranges: bytes\r\n"
                + "Access-Control-Allow-Origin: *\r\n"
                + "Connection: close\r\n"
                + extra + "\r\n";
        out.write(h.getBytes("ISO-8859-1"));
    }

    void handle(Socket s) {
        ParcelFileDescriptor pfd = null;
        try {
            s.setSoTimeout(20000);
            OutputStream out = new BufferedOutputStream(s.getOutputStream());
            BufferedReader r = new BufferedReader(new InputStreamReader(s.getInputStream(), "ISO-8859-1"));
            String line = r.readLine();
            if (line == null) {
                return;
            }
            String[] p = line.split(" ");
            String method = p[0];
            String target = p.length > 1 ? p[1] : "/";
            long rs = -1;
            long re = -1;
            String hl;
            while ((hl = r.readLine()) != null && hl.length() > 0) {
                if (hl.toLowerCase().startsWith("range:")) {
                    String v = hl.substring(6).trim();
                    if (v.startsWith("bytes=")) {
                        String[] a = v.substring(6).split("-", 2);
                        try {
                            if (a[0].trim().length() > 0) {
                                rs = Long.parseLong(a[0].trim());
                            }
                            if (a.length > 1 && a[1].trim().length() > 0) {
                                re = Long.parseLong(a[1].trim());
                            }
                        } catch (Exception e) {
                        }
                    }
                }
            }
            Uri u = Uri.parse("http://127.0.0.1" + target);
            String tk = u.getQueryParameter("t");
            String cu = u.getQueryParameter("u");
            if (tk == null || !tk.equals(token)) {
                head(out, "403 Forbidden", "text/plain", 0, "");
                out.flush();
                return;
            }
            if (cu == null || !cu.startsWith("content://media/")) {
                head(out, "404 Not Found", "text/plain", 0, "");
                out.flush();
                return;
            }
            Uri cUri = Uri.parse(cu);
            pfd = ctx.getContentResolver().openFileDescriptor(cUri, "r");
            if (pfd == null) {
                head(out, "404 Not Found", "text/plain", 0, "");
                out.flush();
                return;
            }
            FileInputStream fis = new FileInputStream(pfd.getFileDescriptor());
            FileChannel ch = fis.getChannel();
            long size = ch.size();
            String mime = ctx.getContentResolver().getType(cUri);
            if (mime == null) {
                mime = "application/octet-stream";
            }
            long start = 0;
            long end = size - 1;
            boolean partial = false;
            if (rs >= 0) {
                start = rs;
                partial = true;
                if (re >= 0 && re < size) {
                    end = re;
                }
            } else if (re >= 0) {
                start = Math.max(0, size - re);
                partial = true;
            }
            if (size <= 0 || start >= size) {
                head(out, "416 Range Not Satisfiable", mime, 0, "Content-Range: bytes */" + size + "\r\n");
                out.flush();
                return;
            }
            long len = end - start + 1;
            if (partial) {
                head(out, "206 Partial Content", mime, len, "Content-Range: bytes " + start + "-" + end + "/" + size + "\r\n");
            } else {
                head(out, "200 OK", mime, len, "");
            }
            if (!"HEAD".equals(method)) {
                ch.position(start);
                ByteBuffer buf = ByteBuffer.allocate(65536);
                long left = len;
                while (left > 0) {
                    buf.clear();
                    if (left < buf.capacity()) {
                        buf.limit((int) left);
                    }
                    int n = ch.read(buf);
                    if (n < 0) {
                        break;
                    }
                    out.write(buf.array(), 0, n);
                    left -= n;
                }
            }
            out.flush();
        } catch (Exception e) {
        } finally {
            try {
                if (pfd != null) {
                    pfd.close();
                }
            } catch (Exception e) {
            }
            try {
                s.close();
            } catch (Exception e) {
            }
        }
    }
}
""")

# ---- plugin the web page calls ----
open(jd + '/BsmPlugin.java', 'w', encoding='utf-8').write(r"""package com.beastsilence.music;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(name = "BSM", permissions = {
        @Permission(alias = "media", strings = {Manifest.permission.READ_MEDIA_AUDIO, Manifest.permission.READ_MEDIA_VIDEO}),
        @Permission(alias = "storage", strings = {Manifest.permission.READ_EXTERNAL_STORAGE})
})
public class BsmPlugin extends Plugin {
    static volatile boolean playing = false;

    @PluginMethod
    public void setPlaying(PluginCall call) {
        boolean p = Boolean.TRUE.equals(call.getBoolean("playing", false));
        String title = call.getString("title", "BEAST SILENCE");
        playing = p;
        Context c = getContext();
        try {
            if (p) {
                if (MusicService.inst != null) {
                    MusicService.inst.setTitle(title);
                } else {
                    Intent i = new Intent(c, MusicService.class);
                    i.putExtra("title", title);
                    if (Build.VERSION.SDK_INT >= 26) {
                        c.startForegroundService(i);
                    } else {
                        c.startService(i);
                    }
                }
            } else {
                c.stopService(new Intent(c, MusicService.class));
            }
        } catch (Exception e) {
        }
        call.resolve();
    }

    private String mediaAlias() {
        return Build.VERSION.SDK_INT >= 33 ? "media" : "storage";
    }

    @PluginMethod
    public void scanMedia(PluginCall call) {
        if (getPermissionState(mediaAlias()) == PermissionState.GRANTED) {
            doScan(call);
        } else {
            requestPermissionForAlias(mediaAlias(), call, "scanPerm");
        }
    }

    @PermissionCallback
    private void scanPerm(PluginCall call) {
        if (getPermissionState(mediaAlias()) == PermissionState.GRANTED) {
            doScan(call);
        } else {
            call.reject("DENIED");
        }
    }

    private int addRows(ContentResolver cr, Uri base, String kind, boolean withArtist, String durCol, JSArray arr, int limit) {
        int count = 0;
        String[] proj;
        if (withArtist) {
            proj = new String[]{"_id", "title", "artist", durCol};
        } else {
            proj = new String[]{"_id", "title", durCol};
        }
        String sel = withArtist ? (durCol + " >= 30000") : null;
        Cursor c = cr.query(base, proj, sel, null, "date_added DESC");
        if (c == null) {
            return 0;
        }
        try {
            while (c.moveToNext() && count < limit) {
                long id = c.getLong(0);
                JSObject o = new JSObject();
                o.put("kind", kind);
                o.put("id", id);
                o.put("name", c.getString(1));
                if (withArtist) {
                    o.put("artist", c.getString(2));
                    o.put("dur", c.getLong(3));
                } else {
                    o.put("dur", c.getLong(2));
                }
                o.put("uri", ContentUris.withAppendedId(base, id).toString());
                arr.put(o);
                count++;
            }
        } finally {
            c.close();
        }
        return count;
    }

    private void doScan(PluginCall call) {
        try {
            ContentResolver cr = getContext().getContentResolver();
            JSArray arr = new JSArray();
            addRows(cr, MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, "audio", true, "duration", arr, 4000);
            addRows(cr, MediaStore.Video.Media.EXTERNAL_CONTENT_URI, "video", false, "duration", arr, 2000);
            MediaServer ms = MediaServer.get(getContext());
            JSObject ret = new JSObject();
            ret.put("base", "http://127.0.0.1:" + ms.port);
            ret.put("token", ms.token);
            ret.put("songs", arr);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("SCAN FAILED");
        }
    }
}
""")

# ---- the service that keeps music alive ----
open(jd + '/MusicService.java', 'w', encoding='utf-8').write('''package com.beastsilence.music;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

public class MusicService extends Service {
    static volatile MusicService inst = null;
    static final String CH = "bsm_play";
    PowerManager.WakeLock wl;
    WifiManager.WifiLock wf;
    String title = "BEAST SILENCE";

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        inst = this;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            NotificationChannel ch = new NotificationChannel(CH, "BEAST SILENCE PLAYING", NotificationManager.IMPORTANCE_LOW);
            nm.createNotificationChannel(ch);
        }
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "bsm:play");
            wl.acquire(6 * 60 * 60 * 1000L);
        } catch (Exception e) {
        }
        try {
            WifiManager w = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            wf = w.createWifiLock(WifiManager.WIFI_MODE_FULL_HIGH_PERF, "bsm:wifi");
            wf.acquire();
        } catch (Exception e) {
        }
    }

    Notification build() {
        Intent open = new Intent(this, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            b = new Notification.Builder(this, CH);
        } else {
            b = new Notification.Builder(this);
        }
        b.setSmallIcon(android.R.drawable.ic_media_play);
        b.setContentTitle("BEAST SILENCE");
        b.setContentText(title);
        b.setOngoing(true);
        b.setContentIntent(pi);
        return b.build();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && intent.hasExtra("title")) {
            title = intent.getStringExtra("title");
        }
        Notification n = build();
        if (Build.VERSION.SDK_INT >= 29) {
            startForeground(77, n, android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(77, n);
        }
        return START_NOT_STICKY;
    }

    void setTitle(String t) {
        title = t;
        try {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            nm.notify(77, build());
        } catch (Exception e) {
        }
    }

    @Override
    public void onDestroy() {
        inst = null;
        try {
            if (wl != null && wl.isHeld()) wl.release();
        } catch (Exception e) {
        }
        try {
            if (wf != null && wf.isHeld()) wf.release();
        } catch (Exception e) {
        }
        super.onDestroy();
    }
}
''')
print('PATCHED')
