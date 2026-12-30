'вторая, независимая проверка: распознаватель речи пишет диалог целиком, сравниваем слова'
import sys,json,glob,difflib,collections,subprocess,numpy as np
from asr import M,nf,rd,lev
me,of=int(sys.argv[1]),int(sys.argv[2]);G=collections.defaultdict(dict)
for f in glob.glob('out/*.json'):x=json.load(open(f));G[x['u']][x['i']]=x
for n,(u,d) in enumerate(sorted(G.items())):
    if n%of!=me:continue
    A=[];W=[]
    for i in sorted(d):A+=[rd(f'out/{u}_{i}.wav'),np.zeros(8000,np.float32)];W+=[(nf(w),i) for w in d[i]['t'].replace('ﷺ','صلى الله عليه وسلم').split() if nf(w)]
    h=[nf(w) for s in M.transcribe(np.concatenate(A),language='ar',beam_size=3,condition_on_previous_text=False)[0] for w in s.text.split()];h=[x for x in h if x]
    a=[w for w,_ in W];r=[]
    for t,i,j,k,l in difflib.SequenceMatcher(None,a,h,autojunk=False).get_opcodes():
        if t!='equal' and lev(''.join(a[i:j]),''.join(h[k:l]))>1:r.append(f"{W[min(i,len(W)-1)][1]}: {' '.join(a[i:j])} → {' '.join(h[k:l])}")
    print(u,round(lev(''.join(a),''.join(h))/len(''.join(a)),3),r,flush=True)
