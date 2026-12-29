"""python3 files.py: список комнат, которые приложение скачивает по одной (размер и сумма каждого файла) → src/g/files.js.
Опубликованную комнату не менять под тем же именем: старые версии приложения проверяют сумму."""
import glob,hashlib,json,os
A=os.path.dirname(os.path.abspath(__file__))+'/../../';IN={'room1','room2','room3','room4'} # эти едут внутри приложения
F={}
for d in sorted(glob.glob(A+'m/*/'),key=lambda x:int(x.rstrip('/').split('room')[-1])):
    n=os.path.basename(d.rstrip('/'))
    if n not in IN:F[n]={os.path.basename(f):[hashlib.sha256(open(f,'rb').read()).hexdigest()[:16],os.path.getsize(f)] for f in sorted(glob.glob(d+'*'))}
open(A+'g/files.js','w').write('window.EscFiles='+json.dumps(F,separators=(',',':'))+';\n');print({k:round(sum(x[1] for x in v.values())/2**20,1) for k,v in F.items()})
