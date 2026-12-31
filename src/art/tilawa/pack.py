"""python3 pack.py <encoder int4 .tflite> <processor .tflite> <litert wasm папка> <ref.json>
Готовит src/t: сжатые файлы проверки чтения и их контрольные суммы в g/tilawa.js."""
import gzip,hashlib,os,re,sys,shutil
D=os.path.dirname(os.path.abspath(__file__))+'/../../';T=D+'t/';enc,proc,lw,ref=sys.argv[1:5];gz=lambda b:gzip.compress(b,9,mtime=0);rd=lambda f:open(f,'rb').read()
F={'litert.js':rd(lw+'/litert_wasm_compat_internal.js'),'litert.bin':gz(rd(lw+'/litert_wasm_compat_internal.wasm')),'proc.bin':gz(rd(proc)),'ref.bin':gz(rd(ref)),'ear.js':rd(T+'ear.js')}
m=gz(rd(enc));n=-(-len(m)//3)
for i in range(3):F[f'm{i}.bin']=m[i*n:(i+1)*n]
L=[]
for k,b in F.items():
    if k!='ear.js':open(T+k,'wb').write(b)
    L.append(f"'{k}':['{hashlib.sha256(b).hexdigest()[:16]}',{len(b)}]")
f=D+'g/tilawa.js';s=open(f).read();s,c=re.subn(r'const FILES=\{[^}]*\}','const FILES={'+','.join(L)+'}',s);assert c==1;open(f,'w').write(s);print({k:len(b) for k,b in F.items()})
