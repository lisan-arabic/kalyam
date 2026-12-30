"""python3 mkweb.py <новая папка>: файлы версии по ссылке. Фото слов собираются в листы по 16 штук."""
import json,os,shutil,sys,glob
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__))+'/../';W=os.path.abspath(sys.argv[1])+'/';assert not os.path.exists(W);os.makedirs(W+'s');os.makedirs(W+'data');os.makedirs(W+'g')
for f in('style.css','room.js','objects.js','web/photos.js'):
    if os.path.exists(A+f):shutil.copy(A+f,W+('web.js' if f.startswith('web/') else f))
for f in glob.glob(A+'g/*.js'):shutil.copy(f,W+'g/')
for f in glob.glob(A+'data/*.json'):
    if not f.endswith('aud.json'):shutil.copy(f,W+'data/')
FAR=json.loads(open(A+'g/files.js').read().split('=',1)[1].rstrip(';\n'))
for f in glob.glob(A+'v/*.mp3')+[f for f in glob.glob(A+'m/*/*') if os.path.basename(os.path.dirname(f)) not in FAR]:os.makedirs(os.path.dirname(W+os.path.relpath(f,A)),exist_ok=True);shutil.copy(f,W+os.path.relpath(f,A))
P=json.load(open(A+'data/photos.json'));F=list(dict.fromkeys(p['f'] for p in P if p['f'].startswith('w/')));L=[]
for n in range(0,len(F),16):
    S=Image.new('RGB',(2240,1840),'white');c=[]
    for i,f in enumerate(F[n:n+16]):
        im=Image.open(A+f).convert('RGB');assert im.width<=560 and im.height<=460,f;x,y=i%4*560,i//4*460;S.paste(im,(x,y));c.append([f,x,y,im.width,im.height])
    S.crop((0,0,2240,460*((len(c)+3)//4))).save(W+f's/{n//16}.jpg',quality=80,optimize=True,progressive=True);L.append(c)
json.dump(L,open(W+'data/sheets.json','w'),separators=(',',':'))
s=open(A+'app.js').read()
for a,b in(("'more','book','talk','doodle']","'more','book','talk','doodle','sheets']"),("mo,bk,tk,dd]=await","mo,bk,tk,dd,sh]=await"),("PIC=Object.fromEntries(ph.map(x=>[x.a,x]));","PIC=Object.fromEntries(ph.map(x=>[x.a,x]));webPhotos(PIC,sh);")):
    assert s.count(a)==1,a;s=s.replace(a,b)
open(W+'app.js','w').write(s)
# гостям по открытой ссылке claude.ai не отдаёт модели: говорим правду, а не «закрой приложения»
s=open(A+'g/escape.js').read();a='Комната не открылась. Закрой другие приложения и попробуй снова.';n='Комната не скачалась. Нужен интернет, только один раз: ${mbs(sizeOf(RM.id))} МБ.';d="const dlm=id=>FL(id)&&";assert s.count(a)==s.count(n)==s.count(d)==1;s=s.replace(n,a).replace(d,d+'0&&')
open(W+'g/escape.js','w').write(s.replace(a,'По этой ссылке комната не открывается. Она работает в приложении «Калям» на Android и iPhone.'))
s=open(A+'index.html').read();a='<script src="objects.js">';assert s.count(a)==1;open(W+'index.html','w').write(s.replace(a,'<script src="web.js"></script>\n'+a))
print(len(F),'фото',len(L),'листов',sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(W) for f in fs)//2**20,'МБ')
