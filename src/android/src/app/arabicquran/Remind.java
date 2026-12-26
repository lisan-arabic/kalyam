package app.arabicquran;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/** Ежедневное напоминание. Работает и при закрытом приложении, и после перезагрузки телефона. */
public class Remind extends BroadcastReceiver {
    static final String FIRE = "app.arabicquran.REMIND", CH = "daily", PERM = "android.permission.POST_NOTIFICATIONS";

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("remind", Context.MODE_PRIVATE); }

    static boolean set(Context c, String t) {
        if (t == null || !t.matches("|([01]\\d|2[0-3]):[0-5]\\d")) return false;
        prefs(c).edit().putString("time", t).apply();
        plan(c);
        return true;
    }

    static PendingIntent fire(Context c) {
        return PendingIntent.getBroadcast(c, 1, new Intent(c, Remind.class).setAction(FIRE), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Следующее время строго в будущем. */
    static long next(String t, long now) {
        Calendar k = Calendar.getInstance();
        k.setTimeInMillis(now);
        k.set(Calendar.HOUR_OF_DAY, Integer.parseInt(t.substring(0, 2)));
        k.set(Calendar.MINUTE, Integer.parseInt(t.substring(3)));
        k.set(Calendar.SECOND, 0);
        k.set(Calendar.MILLISECOND, 0);
        if (k.getTimeInMillis() <= now) k.add(Calendar.DAY_OF_MONTH, 1);
        return k.getTimeInMillis();
    }

    static void plan(Context c) {
        AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        String t = prefs(c).getString("time", "");
        a.cancel(fire(c));
        if (!t.isEmpty()) a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next(t, System.currentTimeMillis()), fire(c));
    }

    static NotificationManager man(Context c) {
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26)
            m.createNotificationChannel(new NotificationChannel(CH, "Ежедневное напоминание", NotificationManager.IMPORTANCE_HIGH));
        return m;
    }

    static boolean allowed(Context c) {
        NotificationManager m = man(c);
        if (!m.areNotificationsEnabled()) return false;
        return Build.VERSION.SDK_INT < 26 || m.getNotificationChannel(CH).getImportance() != NotificationManager.IMPORTANCE_NONE;
    }

    static void show(Context c) {
        String[] l = prefs(c).getString("lines", "").split("\n");
        String s = l[Calendar.getInstance().get(Calendar.DAY_OF_WEEK) % l.length];
        if (s.isEmpty()) s = "Один урок, около 10 минут.";
        Intent open = new Intent(c, Main.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CH) : new Notification.Builder(c).setDefaults(Notification.DEFAULT_ALL).setPriority(Notification.PRIORITY_HIGH);
        int icon = c.getResources().getIdentifier("note", "drawable", c.getPackageName());
        man(c).notify(1, b.setSmallIcon(icon != 0 ? icon : android.R.drawable.ic_popup_reminder).setColor(0xFF0B626A)
            .setContentTitle("Время для арабского").setContentText(s).setStyle(new Notification.BigTextStyle().bigText(s))
            .setContentIntent(PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).setAutoCancel(true).build());
    }

    @Override public void onReceive(Context c, Intent i) {
        if (FIRE.equals(i.getAction()) && !prefs(c).getString("time", "").isEmpty()) {
            String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
            if (!today.equals(prefs(c).getString("done", ""))) try { show(c); } catch (RuntimeException e) { }
        }
        plan(c);
    }
}
