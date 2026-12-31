"""python3 build.py <старый APK> <папка с распакованным kluch.zip> <номер> <версия> <рабочая папка> [папка с чтением]
С папкой чтения (001.bin…114.bin) получается большой APK, который сразу работает без интернета; без неё маленький, для обновлений.
Шрифты, фото и 3D берутся из старого APK, код — из папки приложения, ключ и иконки — из kluch.zip."""
import json,os,re,shutil,subprocess as sp,sys,glob,zipfile,hashlib
old,key,code,name,T=sys.argv[1:6];Q=os.path.abspath(sys.argv[6]) if len(sys.argv)>6 else '';K=os.path.dirname(os.path.abspath(__file__))+'/';A=K+'../';T=os.path.abspath(T)+'/';old,key=map(os.path.abspath,(old,key))
run=lambda *c:sp.run(c,check=True,cwd=T,stderr=sp.PIPE)
for d in('assets','res','obj','dex','mf'):assert not os.path.exists(T+d),'рабочая папка должна быть пустой'
for d in('obj','dex','mf'):os.makedirs(T+d)
W=T+'assets/www/';z=zipfile.ZipFile(old)
for n in z.namelist():
    if n.startswith('assets/www/') and not n.startswith(('assets/www/q/','assets/www/g/','assets/www/road.js','assets/www/w/','assets/www/v/','assets/www/t/')) and not n.endswith('/'):
        assert '..' not in n;os.makedirs(os.path.dirname(T+n),exist_ok=True);open(T+n,'wb').write(z.read(n))
sha=lambda f:hashlib.sha256(open(f,'rb').read()).hexdigest()
assert sha(W+'data/quran.json')==sha(A+'data/quran.json')=='6090a152e1b6e0b361a5a1ce83c5d3e73ef59f33247be12d6e249173e09cc3f5','Коран отличается'
FAR=json.loads(open(A+'g/files.js').read().split('=',1)[1].rstrip(';\n')) # эти комнаты приложение скачивает само
for f in glob.glob(A+'data/*.json')+glob.glob(A+'g/*.js')+glob.glob(A+'w/*')+glob.glob(A+'v/*.mp3')+[f for f in glob.glob(A+'t/*') if not re.search(r'/m\d\.bin$',f)]+[f for f in glob.glob(A+'m/*/*') if os.path.basename(os.path.dirname(f)) not in FAR]+[A+'app.js',A+'room.js',A+'style.css',A+'index.html']:
    os.makedirs(os.path.dirname(W+os.path.relpath(f,A)),exist_ok=True);shutil.copy(f,W+os.path.relpath(f,A))
use=open(A+'data/photos.json').read()+open(A+'app.js').read()
for f in glob.glob(W+'p/*'): # фото, которые больше нигде не показываются
    if 'p/'+os.path.basename(f) not in use:os.remove(f)
shutil.copy(K+'phone.js',W);shutil.copy(K+'update.txt',T+'assets/')
def ed(f,*P):
    s=open(W+f).read()
    for a,b in P:assert s.count(a)==1,(f,a[:60]);s=s.replace(a,b)
    open(W+f,'w').write(s)
if Q:
    os.makedirs(W+'q')
    for i,(n,d,_) in enumerate(json.load(open(A+'data/aud.json'))['s']):
        f=f'{Q}/{i+1:03d}.bin';assert os.path.getsize(f)==n and sha(f)==d,f;os.link(f,W+f'q/{i+1:03d}.bin')
s=open(W+'index.html').read()
s,n=re.subn(r'<link rel="stylesheet" href="https://fonts[^>]+>','<link rel="stylesheet" href="fonts.css">',s);assert n==1
s,n=re.subn(r'<meta name="claude:search"[^>]*>\n?','',s);assert n==1
assert s.count('<script src="objects.js">')==1;s=s.replace('<script src="objects.js">','<script src="phone.js"></script>\n<script src="objects.js">');open(W+'index.html','w').write(s)
v=open(W+'style.css').read();L=re.findall(r'(--\w+):light-dark\(([^,()]+),([^()]+)\)',v);assert len(L)>=11
open(W+'style.css','w').write(v+'\n@supports not (color:light-dark(red,blue)){:root{'+''.join(f'{a}:{b};' for a,b,_ in L)+'}@media(prefers-color-scheme:dark){:root{'+''.join(f'{a}:{b};' for a,_,b in L)+'}}}\n')
shutil.copytree(key+'/res',T+'res')
for f in glob.glob(T+'res/mipmap*/ic.*'):os.remove(f) # старая иконка
shutil.copytree(K+'res',T+'res',dirs_exist_ok=True)
m=open(K+'AndroidManifest.xml').read();m=re.sub(r'versionCode="\d+"',f'versionCode="{code}"',m);m=re.sub(r'versionName="[^"]+"',f'versionName="{name}"',m);open(T+'AndroidManifest.xml','w').write(m)
J='/usr/lib/android-sdk/platforms/android-23/android.jar'
N=glob.glob(os.path.expanduser('~/.m2/repository/org/robolectric/android-all/8.1.0-robolectric-4611349/*.jar'))[0] # классы Android 8.1 для каналов уведомлений
run('javac','-nowarn','--release','8','-encoding','UTF-8','-cp',N,'-d','obj',*glob.glob(K+'src/app/arabicquran/*.java'))
run('dalvik-exchange','--dex','--min-sdk-version=24','--output=dex/classes.dex','obj')
run('aapt','package','-f','-M','AndroidManifest.xml','-S','res','-A','assets','-I',J,'-0','arsc','-0','glb','-0','woff2','-0','bin','-F','u.apk')
sp.run(['aapt','add',T+'u.apk','classes.dex'],check=True,cwd=T+'dex',stdout=sp.DEVNULL)
run('zipalign','-p','-f','4','u.apk','a.apk')
run('apksigner','sign','--ks',key+'/key.jks','--ks-key-alias','arabic','--ks-pass','file:'+key+'/key.pass','--min-sdk-version','24','--out',f'ArabicQuran-{name}.apk','a.apk')
assert 'Калям' in sp.run(['aapt','dump','badging',f'ArabicQuran-{name}.apk'],cwd=T,capture_output=True,text=True).stdout
u=open(K+'update.txt').read().split()[0].rsplit('/',1)[0]+f'/Kalyam-{name}.apk';f=T+f'ArabicQuran-{name}.apk'
json.dump({'code':int(code),'name':name,'notes':open(K+'notes.txt').read().strip(),'url':u,'size':os.path.getsize(f),'sha256':sha(f)},open(T+'version.json','w'),ensure_ascii=False,indent=1)
print('готово',T+f'ArabicQuran-{name}.apk')
