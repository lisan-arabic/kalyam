package app.arabicquran;
import static org.junit.Assert.*;import org.junit.*;import org.junit.runner.RunWith;import org.robolectric.*;import org.robolectric.annotation.Config;import org.json.JSONObject;import android.content.Context;
import com.sun.net.httpserver.*;import java.io.*;import java.net.*;import java.util.*;import java.security.*;
@RunWith(RobolectricTestRunner.class) @Config(sdk=27,manifest="mf/AndroidManifest.xml",assetDir="../as")
public class U {
  static final Map<String,byte[]> W=new HashMap<>();static HttpServer s;
  @BeforeClass public static void on()throws Exception{s=HttpServer.create(new InetSocketAddress("127.0.0.1",8377),0);s.createContext("/",e->{byte[] b=W.get(e.getRequestURI().getPath());if(b==null)e.sendResponseHeaders(404,-1);else{e.sendResponseHeaders(200,b.length);e.getResponseBody().write(b);}e.close();});s.start();}
  @AfterClass public static void off(){s.stop(0);}
  @Test public void t()throws Exception{
    Context c=RuntimeEnvironment.application;int me=Update.me(c).versionCode;byte[] f=new byte[300000];new Random(1).nextBytes(f);StringBuilder h=new StringBuilder();for(byte x:MessageDigest.getInstance("SHA-256").digest(f))h.append(String.format("%02x",x));
    String[] a=Update.address(c);System.out.println("адреса "+Arrays.toString(a)+" мой номер "+me);assertEquals(2,a.length);
    JSONObject j=new JSONObject().put("code",me+1).put("name","9.9").put("url","http://127.0.0.1:1/x/K.apk").put("size",f.length).put("sha256",h.toString());
    try{Update.find(c,a);fail();}catch(IOException e){System.out.println("да оба сервера молчат: ошибка");}
    W.put("/b/version.json",j.toString().getBytes("UTF-8"));Update.find(c,a);assertNotNull(Update.latest);System.out.println("да первый недоступен, нашёл на втором "+Update.latest.getString("name"));
    try{Update.download(c,j);fail();}catch(IOException e){System.out.println("да файла нигде нет: ошибка");}
    byte[] g=f.clone();g[5]^=1;W.put("/b/K.apk",g);try{Update.download(c,j);fail();}catch(SecurityException e){System.out.println("да испорченный файл отклонён");}
    W.put("/b/K.apk",f);assertEquals(f.length,Update.download(c,j).length());System.out.println("да скачал со второго");
    j.put("url","http://127.0.0.1:8377/a/K.apk");W.put("/a/K.apk",g);assertEquals(f.length,Update.download(c,j).length());System.out.println("да первый отдал испорченный, взял со второго");
    j.put("code",me);W.put("/b/version.json",j.toString().getBytes("UTF-8"));Update.find(c,a);assertNull(Update.latest);System.out.println("да та же версия: обновления нет");
    Update.latest=null;Update.check(c);for(int i=0;i<50&&Update.state.equals("check");i++)Thread.sleep(100);System.out.println("да проверка с кнопки: "+Update.state);assertEquals("none",Update.state);
  }}
