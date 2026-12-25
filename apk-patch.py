import os

base = 'android/app/src/main'
jd = base + '/java/com/beastsilence/music'
os.makedirs(jd, exist_ok=True)

# ---- manifest: permissions and the playing service ----
mp = base + '/AndroidManifest.xml'
m = open(mp, encoding='utf-8').read()
perms = '''
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
'''
key = '<uses-permission android:name="android.permission.INTERNET" />'
assert key in m
if 'FOREGROUND_SERVICE_MEDIA_PLAYBACK' not in m:
    m = m.replace(key, key + perms)
svc = '        <service android:name=".MusicService" android:exported="false" android:foregroundServiceType="mediaPlayback" />\n'
if 'MusicService' not in m:
    m = m.replace('</application>', svc + '    </application>')
open(mp, 'w', encoding='utf-8').write(m)

# ---- MainActivity ----
open(jd + '/MainActivity.java', 'w', encoding='utf-8').write('''package com.beastsilence.music;

import android.Manifest;
import android.os.Build;
import android.os.Bundle;
import android.webkit.ValueCallback;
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
''')

# ---- plugin the web page calls ----
open(jd + '/BsmPlugin.java', 'w', encoding='utf-8').write('''package com.beastsilence.music;

import android.content.Context;
import android.content.Intent;
import android.os.Build;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "BSM")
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
}
''')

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
