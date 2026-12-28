package app.arabicquran;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import org.json.JSONObject;

/** Обновление из самого приложения: сведения о версии, загрузка, проверка и установка. */
public class Update extends BroadcastReceiver {
    interface Seen { void changed(); }
    static final int MAX = 200 << 20;
    static Seen seen;
    /** idle, check, none, new, load, perm, install, err */
    static volatile String state = "idle", error = "";
    static volatile int percent;
    static volatile JSONObject latest;
    private static boolean busy;

    static void go(String s) { state = s; Seen x = seen; if (x != null) x.changed(); }

    /** Адреса файла версии по порядку: если первый сервер недоступен, спрашиваем следующий. */
    static String[] address(Context c) {
        try { return new String(read(c.getAssets().open("update.txt"), 1000), "UTF-8").trim().split("\\s+"); } catch (IOException e) { return new String[0]; }
    }

    static byte[] read(InputStream in, int max) throws IOException {
        try {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > max) throw new IOException("слишком большой ответ"); }
            return o.toByteArray();
        } finally { in.close(); }
    }

    static HttpURLConnection open(String u) throws IOException {
        HttpURLConnection h = (HttpURLConnection) new URL(u).openConnection();
        h.setConnectTimeout(15000); h.setReadTimeout(30000);
        if (h.getResponseCode() != 200) { h.disconnect(); throw new IOException("ответ " + h.getResponseCode()); }
        return h;
    }

    static PackageInfo me(Context c) {
        try { return c.getPackageManager().getPackageInfo(c.getPackageName(), 0); } catch (Exception e) { throw new IllegalStateException(e); }
    }

    private static synchronized boolean take() { if (busy) return false; busy = true; return true; }

    static void check(final Context c) {
        if (!take()) return;
        go("check");
        new Thread() { @Override public void run() {
            try { find(c, address(c)); } catch (Exception e) { error = "net"; busy = false; go("err"); return; }
            busy = false;
            go(latest == null ? "none" : "new");
        } }.start();
    }

    static void find(Context c, String... address) throws Exception {
        Exception bad = new IOException("нет адреса");
        for (String a : address) try {
            JSONObject j = new JSONObject(new String(read(open(a).getInputStream(), 100000), "UTF-8"));
            latest = j.getInt("code") > me(c).versionCode ? j : null;
            return;
        } catch (Exception e) { bad = e; }
        throw bad;
    }

    static boolean mayInstall(Context c) { return Build.VERSION.SDK_INT < 26 || c.getPackageManager().canRequestPackageInstalls(); }

    static void start(final Context c) {
        if (latest == null) return;
        if (!mayInstall(c)) { go("perm"); return; }
        if (!take()) return;
        percent = 0;
        go("load");
        new Thread() { @Override public void run() {
            try {
                File f = download(c, latest);
                verify(c, f, latest);
                Sound.keep(c);
                install(c, f);
            } catch (Exception e) { error = e instanceof SecurityException ? "bad" : "net"; busy = false; go("err"); return; }
            busy = false;
            go("install");
        } }.start();
    }

    /** Сначала адрес из файла версии, при обрыве тот же файл рядом с запасными адресами. */
    static File download(Context c, JSONObject j) throws Exception {
        String u = j.getString("url"), n = u.substring(u.lastIndexOf('/') + 1);
        Exception bad;
        try { return load(c, j, u); } catch (Exception e) { bad = e; }
        for (String a : address(c)) {
            String s = a.substring(0, a.lastIndexOf('/') + 1) + n;
            if (!s.equals(u)) try { return load(c, j, s); } catch (Exception e) { bad = e; }
        }
        throw bad;
    }

    /** Качает во временный файл и сверяет отпечаток. */
    private static File load(Context c, JSONObject j, String url) throws Exception {
        File f = new File(c.getCacheDir(), "update.apk");
        MessageDigest d = MessageDigest.getInstance("SHA-256");
        long size = j.getLong("size"), got = 0;
        if (size <= 0 || size > MAX) throw new SecurityException("размер");
        InputStream in = open(url).getInputStream();
        OutputStream o = new FileOutputStream(f);
        try {
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) {
                got += n;
                if (got > size) throw new SecurityException("размер");
                o.write(b, 0, n); d.update(b, 0, n);
                int p = (int) (got * 100 / size);
                if (p != percent) { percent = p; go("load"); }
            }
        } finally { in.close(); o.close(); }
        if (got < size) throw new IOException("загрузка оборвалась");
        StringBuilder s = new StringBuilder();
        for (byte x : d.digest()) s.append(String.format("%02x", x));
        if (!s.toString().equals(j.getString("sha256"))) { f.delete(); throw new SecurityException("отпечаток"); }
        return f;
    }

    /** То ли это приложение. Подпись сверит сам Android. */
    static void verify(Context c, File f, JSONObject j) throws Exception {
        PackageInfo p = c.getPackageManager().getPackageArchiveInfo(f.getPath(), 0);
        if (p == null || !c.getPackageName().equals(p.packageName) || p.versionCode <= me(c).versionCode) { f.delete(); throw new SecurityException("пакет"); }
    }

    static void install(Context c, File f) throws IOException {
        PackageInstaller pi = c.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        sp.setAppPackageName(c.getPackageName());
        int id = pi.createSession(sp);
        PackageInstaller.Session s = pi.openSession(id);
        try {
            InputStream in = new FileInputStream(f);
            OutputStream o = s.openWrite("app", 0, f.length());
            try {
                byte[] b = new byte[65536];
                for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
                s.fsync(o);
            } finally { in.close(); o.close(); }
            // система дописывает в ответ свои данные, поэтому с Android 12 нужен изменяемый (FLAG_MUTABLE)
            int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? 1 << 25 : 0);
            s.commit(PendingIntent.getBroadcast(c, 3, new Intent(c, Update.class), fl).getIntentSender());
        } finally { s.close(); }
        f.delete();
    }

    @Override public void onReceive(Context c, Intent i) {
        int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent ask = i.getParcelableExtra(Intent.EXTRA_INTENT);
            try { c.startActivity(ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (RuntimeException e) { error = "sys"; go("err"); }
        } else if (st == PackageInstaller.STATUS_FAILURE_ABORTED) go("new");
        else if (st != PackageInstaller.STATUS_SUCCESS) {
            error = st == PackageInstaller.STATUS_FAILURE_CONFLICT || st == PackageInstaller.STATUS_FAILURE_INVALID ? "bad" : st == PackageInstaller.STATUS_FAILURE_STORAGE ? "room" : "sys";
            go("err");
        }
    }

    static String json(Context c) {
        try {
            JSONObject o = new JSONObject().put("cur", me(c).versionName).put("state", state).put("pct", percent).put("err", error), l = latest;
            if (l != null) o.put("name", l.optString("name")).put("notes", l.optString("notes")).put("size", l.optLong("size"));
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    static void allow(Context c) {
        try { c.startActivity(new Intent("android.settings.MANAGE_UNKNOWN_APP_SOURCES", Uri.parse("package:" + c.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (RuntimeException e) { }
    }
}
