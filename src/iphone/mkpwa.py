"""python3 mkpwa.py <папка assets/www из APK> <папка res проекта> <новая папка сайта>"""
import shutil,os,hashlib,json,re,sys
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/';SRC,RES,W=sys.argv[1:4];W=os.path.abspath(W)+'/'
assert not os.path.exists(W),'папка сайта должна быть новой'
shutil.copytree(SRC,W);os.remove(W+'phone.js')
f=Image.open(RES+'/mipmap-xxxhdpi/kback.png').convert('RGBA');f.alpha_composite(Image.open(RES+'/mipmap-xxxhdpi/kfront.png').convert('RGBA'));f=f.convert('RGB');n=f.width;c=f.crop((n//6,n//6,n-n//6,n-n//6));os.makedirs(W+'icons')
c.resize((180,180),3).save(W+'icons/apple.png');c.resize((192,192),3).save(W+'icons/192.png');c.resize((512,512),3).save(W+'icons/512.png');f.crop((n//10,n//10,n-n//10,n-n//10)).resize((512,512),3).save(W+'icons/mask.png')
json.dump({'id':'./','name':'Калям: арабский через Коран','short_name':'Калям','description':'Арабские слова вместе с аятами Корана','lang':'ru','start_url':'./','scope':'./','display':'standalone','background_color':'#0b626a','theme_color':'#0b626a','icons':[{'src':'icons/192.png','sizes':'192x192','type':'image/png'},{'src':'icons/512.png','sizes':'512x512','type':'image/png'},{'src':'icons/mask.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},open(W+'manifest.webmanifest','w'),ensure_ascii=False)
s=open(W+'index.html').read();s=s.replace('<script src="phone.js"></script>\n','<script src="read.js"></script>\n')
s=s.replace('content="width=device-width,initial-scale=1"','content="width=device-width,initial-scale=1,viewport-fit=cover"').replace('<link rel="stylesheet" href="fonts.css">','''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple.png"><link rel="icon" href="icons/192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Калям"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" media="(prefers-color-scheme:light)" content="#ffffff"><meta name="theme-color" media="(prefers-color-scheme:dark)" content="#0b1a1d">
<link rel="stylesheet" href="fonts.css">''').replace('<script src="app.js"></script>','<script src="app.js"></script>\n<script src="pwa.js"></script>')
assert s.count('pwa.js')==1 and s.count('read.js')==1 and 'viewport-fit' in s and 'manifest' in s;open(W+'index.html','w').write(s)
for x in('pwa.js','read.js','opus.js'):shutil.copy(D+x,W)
s=open(W+'pwa.js').read();assert s.count('__VER__')==1;open(W+'pwa.js','w').write(s.replace('__VER__',json.load(open(D+'../../version.json'))['name']))
open(W+'.nojekyll','w').close();open(W+'style.css','a').write(open(D+'pwa.css').read())
# комнаты, которые скачиваются по одной: лежат на сайте, но не в общем списке для работы без интернета
M=D+'../m/';FAR=json.loads(open(D+'../g/files.js').read().split('=',1)[1].rstrip(';\n'))
for r,q in FAR.items():
    os.makedirs(W+'m/'+r)
    for x,(h,n) in q.items():
        b=open(M+r+'/'+x,'rb').read();assert len(b)==n and hashlib.sha256(b).hexdigest()[:16]==h,(r,x);open(W+'m/'+r+'/'+x,'wb').write(b)
# распознавание для проверки чтения: лежит на сайте, скачивается по желанию; ear.js и s1.bin маленькие и нужны без интернета, поэтому они в общем списке
os.makedirs(W+'t',exist_ok=True)
for x in os.listdir(D+'../t'):shutil.copy(D+'../t/'+x,W+'t/')
F={}
for r,_,fs in os.walk(W):
    for x in fs:
        if x[0]!='.' and os.path.basename(r) not in FAR and (r!=W+'t' or x in('ear.js','s1.bin')):p=os.path.join(r,x);F[os.path.relpath(p,W)]=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16]
open(W+'sw.js','w').write(open(D+'sw.src.js').read().replace('__LIST__',json.dumps(dict(sorted(F.items())),ensure_ascii=False)))
open(W+'_headers','w').write('/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n/sw.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n')
print(len(F),'файлов',sum(os.path.getsize(W+p) for p in F)//2**20,'МБ')
