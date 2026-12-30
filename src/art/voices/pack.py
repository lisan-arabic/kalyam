'собрать записи: один mp3-файл на диалог, строки в нём отдельными кусками; указатель data/voice.json'
import sys,os,json,glob,subprocess,collections,re
O=sys.argv[1];A=os.path.abspath(sys.argv[2])+'/';os.makedirs(A+'v',exist_ok=True)
for f in glob.glob(A+'v/*.mp3'):os.remove(f)
G=collections.defaultdict(dict)
for f in glob.glob(O+'/*.json'):x=json.load(open(f));G[x['u']][x['i']]=f[:-5]+'.wav'
IX={};n=0;S=0
def enc(w):
    d=subprocess.run(['ffmpeg','-hide_banner','-i',w,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    m=float(re.search(r'mean_volume: (-?[\d.]+)',d)[1]);k=float(re.search(r'max_volume: (-?[\d.]+)',d)[1]);g=min(-19.5-m,-1-k+4)
    return subprocess.run(['ffmpeg','-v','error','-i',w,'-af',f'volume={g:.2f}dB,alimiter=limit=0.89:level=0','-ar','24000','-ac','1','-c:a','libmp3lame','-b:a','48k','-map_metadata','-1','-id3v2_version','0','-write_id3v1','0','-f','mp3','-'],capture_output=True,check=True).stdout
from concurrent.futures import ThreadPoolExecutor
P=ThreadPoolExecutor(3)
for u,d in sorted(G.items()):
    k=u[1:] if u[0]=='t' else u;b=b'';ix=[]
    assert sorted(d)==list(range(len(d))),u
    for e in P.map(enc,[d[i] for i in range(len(d))]):ix.append([len(b),len(e)]);b+=e;n+=1
    open(A+'v/'+k+'.mp3','wb').write(b);IX[k]=ix;S+=len(b)
json.dump(IX,open(A+'data/voice.json','w'),separators=(',',':'));print(n,'строк',len(IX),'файлов',round(S/2**20,1),'МБ')
