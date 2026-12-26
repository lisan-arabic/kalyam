package app.arabicquran;

import android.content.Context;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.security.MessageDigest;
import org.json.JSONArray;
import org.json.JSONObject;

/** Чтение Корана без интернета: сура лежит либо внутри APK, либо в памяти приложения. Обновления её не трогают. */
class Sound {
    interface Seen { void changed(); }
    static final int ALL = 114;
    static Seen seen;
    static volatile boolean busy;
    static volatile String error = "";
    static volatile int percent;
    private static volatile JSONObject index;
    private static final boolean[] has = new boolean[ALL + 1];

    static File dir(Context c) { return new File(c.getNoBackupFilesDir(), "q"); }
    static String name(int s) { return String.format(java.util.Locale.ROOT, "%03d.bin", s); }

    static synchronized JSONObject index(Context c) throws Exception {
        if (index == null) index = new JSONObject(new String(Update.read(c.getAssets().open("www/data/aud.json"), 1 << 20), "UTF-8"));
        return index;
    }
    /** Строка суры: размер, отпечаток, длины аятов. */
    static JSONArray row(Context c, int s) throws Exception { return index(c).getJSONArray("s").getJSONArray(s - 1); }

    static InputStream asset(Context c, int s) { try { return c.getAssets().open("www/q/" + name(s), android.content.res.AssetManager.ACCESS_RANDOM); } catch (IOException e) { return null; } }

    static boolean has(Context c, int s) {
        if (s < 1 || s > ALL) return false;
        if (has[s]) return true;
        try {
            File f = new File(dir(c), name(s));
            if (f.length() == row(c, s).getLong(0)) return has[s] = true;
            InputStream a = asset(c, s);
            if (a != null) { a.close(); return has[s] = true; }
        } catch (Exception e) { }
        return false;
    }
    static int count(Context c) { int n = 0; for (int s = 1; s <= ALL; s++) if (has(c, s)) n++; return n; }

    /** Кусок файла суры с одним аятом. */
    static InputStream part(Context c, String file, String o, String n) throws IOException {
        int s, from, len;
        try { s = Integer.parseInt(file.substring(0, 3)); from = Integer.parseInt(o); len = Integer.parseInt(n); } catch (RuntimeException e) { throw new IOException("адрес"); }
        if (!has(c, s) || from < 0 || len < 1 || len > 20 << 20) throw new IOException("нет суры");
        File f = new File(dir(c), name(s));
        InputStream in = f.exists() ? new FileInputStream(f) : asset(c, s);
        if (in == null) throw new IOException("нет суры");
        try {
            for (long left = from; left > 0; ) { long k = in.skip(left); if (k <= 0) throw new IOException("конец"); left -= k; }
            byte[] b = new byte[len];
            for (int i = 0; i < len; ) { int k = in.read(b, i, len - i); if (k < 0) throw new IOException("конец"); i += k; }
            return new ByteArrayInputStream(b);
        } finally { in.close(); }
    }

    static void tell() { Seen x = seen; if (x != null) x.changed(); }

    /** Пишет суру во временный файл, сверяет отпечаток и только потом ставит на место. */
    private static void put(Context c, int s, InputStream in, long[] sum, long all) throws Exception {
        JSONArray r = row(c, s);
        File d = dir(c), t = new File(d, name(s) + ".part");
        if (!d.isDirectory() && !d.mkdirs()) throw new IOException("папка");
        MessageDigest m = MessageDigest.getInstance("SHA-256");
        OutputStream o = new FileOutputStream(t);
        try {
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) {
                o.write(b, 0, n); m.update(b, 0, n); sum[0] += n;
                int p = (int) Math.min(100, sum[0] * 100 / all);
                if (p != percent) { percent = p; tell(); }
            }
        } finally { in.close(); o.close(); }
        StringBuilder h = new StringBuilder();
        for (byte x : m.digest()) h.append(String.format("%02x", x));
        if (t.length() != r.getLong(0) || !h.toString().equals(r.getString(1)) || !t.renameTo(new File(d, name(s)))) { t.delete(); throw new IOException("файл"); }
    }
    static long total(Context c) throws Exception { long n = 0; for (int s = 1; s <= ALL; s++) n += row(c, s).getLong(0); return n; }

    static void load(final Context c) {
        synchronized (Sound.class) { if (busy) return; busy = true; }
        error = ""; percent = 0; tell();
        new Thread() { @Override public void run() {
            try {
                long all = total(c); long[] sum = {0};
                for (int s = 1; s <= ALL; s++) if (has(c, s)) sum[0] += row(c, s).getLong(0);
                if (all - sum[0] + (30 << 20) > c.getNoBackupFilesDir().getUsableSpace()) throw new IllegalStateException();
                String base = index(c).getString("u");
                for (int s = 1; s <= ALL; s++) {
                    if (has(c, s)) continue;
                    long was = sum[0];
                    for (int k = 0; ; k++) try {
                        HttpURLConnection h = Update.open(base + name(s));
                        put(c, s, h.getInputStream(), sum, all); break;
                    } catch (IOException e) { sum[0] = was; if (k > 2) throw e; Thread.sleep(1500 << k); }
                }
            } catch (IllegalStateException e) { error = "room"; } catch (Exception e) { error = "net"; }
            busy = false; tell();
        } }.start();
    }

    /** Перед обновлением: чтение из большого APK переезжает в память, чтобы маленькое обновление его не стёрло. */
    static void keep(Context c) {
        try {
            long all = total(c); long[] sum = {0};
            if (c.getNoBackupFilesDir().getUsableSpace() < all + (150 << 20)) return;
            for (int s = 1; s <= ALL; s++) {
                if (new File(dir(c), name(s)).length() == row(c, s).getLong(0)) continue;
                InputStream a = asset(c, s);
                if (a != null) put(c, s, a, sum, all);
            }
        } catch (Exception e) { } // не вышло: новая версия предложит скачать
    }

    static String json(Context c) {
        try { return new JSONObject().put("have", count(c)).put("load", busy).put("pct", percent).put("err", error).put("size", total(c)).put("net", index(c).getString("u").length() > 0).toString(); } catch (Exception e) { return "{\"have\":0}"; }
    }
}
