package app.arabicquran;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Окно с приложением: все файлы лежат внутри APK, интернет не нужен. */
public class Main extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final Map<String, String> MIME = new HashMap<String, String>();
    static {
        String[] m = {"html", "text/html", "js", "text/javascript", "css", "text/css", "json", "application/json",
            "jpg", "image/jpeg", "png", "image/png", "glb", "model/gltf-binary", "woff2", "font/woff2", "otf", "font/otf"};
        for (int i = 0; i < m.length; i += 2) MIME.put(m[i], m[i + 1]);
    }
    WebView web;
    TextToSpeech tts;
    PermissionRequest ask;
    volatile boolean voice;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        try { web = new WebView(this); }
        catch (RuntimeException e) { // WebView отключён или обновляется
            android.widget.TextView t = new android.widget.TextView(this);
            t.setPadding(48, 96, 48, 48); t.setTextSize(18);
            t.setText("Не найден системный компонент «Android System WebView». Обнови или включи его в Google Play и открой приложение снова.");
            setContentView(t); return;
        }
        boolean night = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        web.setBackgroundColor(night ? 0xFF0B1A1D : 0xFFFFFFFF);
        // тёмные значки системных полос на светлом фоне (0x2000 и 0x10)
        if (!night) web.setSystemUiVisibility(Build.VERSION.SDK_INT >= 26 ? 0x2010 : 0x2000);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "Phone");
        web.setWebChromeClient(new WebChromeClient() { // микрофон нужен только для проверки чтения и только нашей странице
            @Override public void onPermissionRequest(final PermissionRequest r) {
                runOnUiThread(new Runnable() { @Override public void run() {
                    Uri o = r.getOrigin(); boolean mic = o != null && HOST.equals(o.getHost()) && r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
                    if (!mic) { r.deny(); return; }
                    if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); return; }
                    if (ask != null) ask.deny();
                    ask = r; requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, 8);
                } });
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (r == ask) ask = null; }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String p = u.getPath();
                return p != null && p.startsWith("/q/") && p.length() == 10 ? sound(p.substring(3), u) : file(p);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (HOST.equals(Uri.parse(url).getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (RuntimeException e) { }
                return true;
            }
        });
        setContentView(web);
        Update.seen = seen;
        Sound.seen = heard;
        String g = b == null ? code(getIntent()) : null;
        web.loadUrl("https://" + HOST + "/index.html" + (g == null ? "" : "#g=" + g));
        tts = new TextToSpeech(getApplicationContext(), new TextToSpeech.OnInitListener() {
            @Override public void onInit(int st) {
                try {
                    if (st == TextToSpeech.SUCCESS && tts != null && tts.setLanguage(new Locale("ar")) >= TextToSpeech.LANG_AVAILABLE) {
                        tts.setSpeechRate(0.8f); tts.setOnUtteranceProgressListener(turn); voice = true;
                    }
                } catch (RuntimeException e) { }
            }
        });
    }

    /** Приглашение в группу: kalyam://g/КОД. Чужому приложению не верим, берём только шесть букв и цифр. */
    static String code(Intent i) {
        Uri u = i == null || !Intent.ACTION_VIEW.equals(i.getAction()) || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0 ? null : i.getData();
        String c = u != null && "kalyam".equals(u.getScheme()) && "g".equals(u.getHost()) ? u.getLastPathSegment() : null;
        return c != null && c.matches("[A-Z0-9]{6}") ? c : null;
    }
    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String c = code(i);
        if (c != null && web != null) web.evaluateJavascript("window.__join&&__join('" + c + "')", null);
    }

    WebResourceResponse sound(String name, Uri u) {
        Map<String, String> h = new HashMap<String, String>();
        try { return new WebResourceResponse("audio/ogg", null, 200, "OK", h, Sound.part(this, name, u.getQueryParameter("o"), u.getQueryParameter("n"))); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0])); }
    }

    WebResourceResponse file(String path) {
        String p = path == null || path.length() < 2 ? "index.html" : path.substring(1);
        Map<String, String> h = new HashMap<String, String>();
        h.put("Cache-Control", "no-cache");
        try {
            InputStream in = getAssets().open("www/" + p);
            String t = MIME.get(p.substring(p.lastIndexOf('.') + 1));
            if (t == null) t = "application/octet-stream";
            boolean text = t.startsWith("text/") || t.endsWith("json");
            return new WebResourceResponse(t, text ? "utf-8" : null, 200, "OK", h, in);
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
        }
    }

    /** Ответ странице: разрешены ли уведомления. */
    void told(final boolean ok) {
        runOnUiThread(new Runnable() { @Override public void run() {
            if (web != null) web.evaluateJavascript("window.__rem&&__rem(" + ok + ")", null);
        } });
    }
    @Override public void onRequestPermissionsResult(int code, String[] p, int[] g) {
        if (code == 7) told(Remind.allowed(this));
        if (code == 8 && ask != null) {
            PermissionRequest r = ask; ask = null;
            if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else r.deny();
        }
    }

    final Update.Seen seen = new Update.Seen() { @Override public void changed() {
        runOnUiThread(new Runnable() { @Override public void run() {
            if (web != null) web.evaluateJavascript("window.__upd&&__upd()", null);
        } });
    } };

    final Sound.Seen heard = new Sound.Seen() { @Override public void changed() {
        runOnUiThread(new Runnable() { @Override public void run() {
            if (web != null) web.evaluateJavascript("window.__aud&&__aud()", null);
        } });
    } };

    /** Какая строка диалога звучит сейчас: страница подсвечивает её. */
    final UtteranceProgressListener turn = new UtteranceProgressListener() {
        void send(String id, boolean end) {
            if (id == null || !id.matches("k\\d+_\\d+_\\d+")) return;
            final String[] p = id.substring(1).split("_");
            if (end && Integer.parseInt(p[1]) + 1 < Integer.parseInt(p[2])) return;
            final String i = end ? "-1" : p[1];
            runOnUiThread(new Runnable() { @Override public void run() {
                if (web != null) web.evaluateJavascript("window.__talk&&__talk(" + p[0] + "," + i + ")", null);
            } });
        }
        @Override public void onStart(String id) { send(id, false); }
        @Override public void onDone(String id) { send(id, true); }
        @Override public void onError(String id) { send(id, true); }
    };

    class Bridge {
        @JavascriptInterface public String audState() { return Sound.json(Main.this); }
        @JavascriptInterface public boolean audHas(int s) { return Sound.has(Main.this, s); }
        @JavascriptInterface public void audLoad() { Sound.load(getApplicationContext()); }
        @JavascriptInterface public void share(final String t) {
            runOnUiThread(new Runnable() { @Override public void run() {
                try { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null)); } catch (RuntimeException e) { }
            } });
        }
        @JavascriptInterface public String updGet() { return Update.json(Main.this); }
        @JavascriptInterface public void updCheck() { Update.check(getApplicationContext()); }
        @JavascriptInterface public void updStart() { Update.start(getApplicationContext()); }
        @JavascriptInterface public void updAllow() { Update.allow(getApplicationContext()); }
        @JavascriptInterface public String remGet() { return Remind.prefs(Main.this).getString("time", ""); }
        /** Время вида 20:30 или пустая строка, чтобы выключить. */
        @JavascriptInterface public void remSet(final String t) {
            if (!Remind.set(Main.this, t) || t.isEmpty()) return;
            runOnUiThread(new Runnable() { @Override public void run() {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Remind.PERM) != android.content.pm.PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{Remind.PERM}, 7);
                else told(Remind.allowed(Main.this));
            } });
        }
        @JavascriptInterface public boolean remOk() { return Remind.allowed(Main.this); }
        @JavascriptInterface public void remTest() { Remind.show(Main.this); }
        /** Тексты по дням недели и день, когда занятие уже пройдено. */
        @JavascriptInterface public void remState(String lines, String done) {
            Remind.prefs(Main.this).edit().putString("lines", lines).putString("done", done).apply();
        }
        @JavascriptInterface public void remSettings() {
            Intent i = Build.VERSION.SDK_INT >= 26
                ? new Intent("android.settings.APP_NOTIFICATION_SETTINGS").putExtra("android.provider.extra.APP_PACKAGE", getPackageName())
                : new Intent("android.settings.APPLICATION_DETAILS_SETTINGS", Uri.parse("package:" + getPackageName()));
            try { startActivity(i); } catch (RuntimeException e) { }
        }
        @JavascriptInterface public boolean voice() { return voice; }
        @JavascriptInterface public void say(String t) {
            if (voice && t != null) tts.speak(t, TextToSpeech.QUEUE_FLUSH, null, "w");
        }
        /** Арабские голоса телефона: имя и нужен ли ему интернет. */
        @JavascriptInterface public String voices() {
            JSONArray a = new JSONArray();
            try {
                Set<Voice> all = voice ? tts.getVoices() : null;
                if (all != null) for (Voice v : all) {
                    if (v == null || v.getLocale() == null || !v.getLocale().getLanguage().startsWith("ar")) continue;
                    if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    a.put(new JSONObject().put("n", v.getName()).put("net", v.isNetworkConnectionRequired()));
                }
            } catch (RuntimeException e) { } catch (JSONException e) { }
            return a.toString();
        }
        /** Диалог: строки подряд, у каждой свой голос v и высота p. Пустой список останавливает чтение. */
        @JavascriptInterface public void talk(String json, int id) {
            if (!voice) return;
            try {
                JSONArray a = new JSONArray(json);
                tts.stop();
                if (a.length() == 0) return;
                Map<String, Voice> by = new HashMap<String, Voice>();
                Set<Voice> all = tts.getVoices();
                if (all != null) for (Voice v : all) if (v != null) by.put(v.getName(), v);
                for (int i = 0; i < a.length(); i++) {
                    JSONObject x = a.getJSONObject(i);
                    Voice v = by.get(x.optString("v"));
                    if (v != null) tts.setVoice(v); else tts.setLanguage(new Locale("ar"));
                    tts.setPitch((float) Math.max(.5, Math.min(2, x.optDouble("p", 1))));
                    tts.speak(x.optString("t"), TextToSpeech.QUEUE_ADD, null, "k" + id + "_" + i + "_" + a.length());
                }
            } catch (RuntimeException e) { } catch (JSONException e) { }
            finally { try { tts.setLanguage(new Locale("ar")); tts.setPitch(1f); } catch (RuntimeException e) { } }
        }
        @JavascriptInterface public void copy(final String t) {
            runOnUiThread(new Runnable() { @Override public void run() {
                ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Калям", t));
            } });
        }
    }

    @Override public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("!!(window.__back&&__back())", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) { if (!"true".equals(v)) moveTaskToBack(true); }
        });
    }
    @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); if (voice) tts.stop(); }
    @Override protected void onResume() { super.onResume(); if (web != null) { web.onResume(); told(Remind.allowed(this)); if ("perm".equals(Update.state) && Update.mayInstall(this)) Update.start(getApplicationContext()); } }
    @Override protected void onDestroy() {
        voice = false;
        if (Update.seen == seen) Update.seen = null;
        if (Sound.seen == heard) Sound.seen = null;
        if (tts != null) tts.shutdown();
        if (web != null) { ((android.view.ViewGroup) web.getParent()).removeView(web); web.destroy(); }
        super.onDestroy();
    }
}
