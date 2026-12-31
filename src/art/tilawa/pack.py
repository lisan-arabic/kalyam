"""python3 pack.py <encoder int4 .tflite> <processor .tflite> <litert wasm папка> <ref.json>
ear.js и веса второго слуха s1.bin уже лежат в src/t и едут вместе с приложением.
Готовит src/t: сжатые файлы проверки чтения и их контрольные суммы в g/tilawa.js."""
import gzip,hashlib,os,re,sys,shutil
D=os.path.dirname(os.path.abspath(__file__))+'/../../';T=D+'t/';enc,proc,lw,ref=sys.argv[1:5];gz=lambda b:gzip.compress(b,9,mtime=0);rd=lambda f:open(f,'rb').read()
F={'litert.js':rd(lw+'/litert_wasm_compat_internal.js'),'litert.bin':gz(rd(lw+'/litert_wasm_compat_internal.wasm')),'rapid.js':rd(lw+'/litert_wasm_internal.js'),'rapid.bin':gz(rd(lw+'/litert_wasm_internal.wasm')),'proc.bin':gz(rd(proc)),'ref.bin':gz(rd(ref)),'ear.js':rd(T+'ear.js'),'s1.bin':rd(T+'s1.bin')}
m=gz(rd(enc));n=-(-len(m)//3)
for i in range(3):F[f'm{i}.bin']=m[i*n:(i+1)*n]
L=[]
for k,b in F.items():
    if k not in('ear.js','s1.bin'):open(T+k,'wb').write(b)
    L.append(f"'{k}':['{hashlib.sha256(b).hexdigest()[:16]}',{len(b)}]")
f=D+'g/tilawa.js';s=open(f).read();s,c=re.subn(r'const FILES=\{[^}]*\}','const FILES={'+','.join(L)+'}',s);assert c==1;open(f,'w').write(s);print({k:len(b) for k,b in F.items()})
