'трудные строки: разные способы записать слово для голоса, отбор по звукам и по словам сразу'
import sys,json,os,re,shutil,subprocess,numpy as np,soundfile as sf
from supertonic import TTS
from phon import judge
from asr import cer
from ar import *
from cast import lines
from gen0 import cut
me=int(sys.argv[1]);L={(u,i):(t,v) for u,i,n,t,v in lines()}
W=[('t3-12',2),('t1-14',1),('t1-14',3),('t3-10',0),('t3-10',1),('t3-10',2),('t3-10',7),('t1-9',6),('t3-14',5),('t2-10',6),('t2-10',7),('t2-11',0),('s0',2),('t3-15',0),('t3-12',6),('s5',3),('s7',0),('t3-13',7),('t2-1',7),('t3-1',5)]
for (u,i) in sorted(L):
    x=json.load(open(f'out/{u}_{i}.json'))
    if (x['bad'] or x['d']>.8) and (u,i) not in W:W.append((u,i))
tts=TTS(model='supertonic-3',model_dir='m',auto_download=False,intra_op_num_threads=2);SR=tts.sample_rate
def ways(x):
    a=re.sub('ة\u064c','ت\u064fنْ',x);a=re.sub('ة\u064d','ت\u0650نْ',a);a=re.sub('\u064c','\u064fنْ',a);a=re.sub('\u064d','\u0650نْ',a)
    b=re.sub('(?<![\u0621-\u0652])أ\u064f','اُ',x);b=b.replace('ئِ','إِ')
    c=x.replace('أُ','ءُ')
    return list(dict.fromkeys([x,a,b,c]))
for n,(u,i) in enumerate(W):
    if n%2!=me or os.path.exists(f'old/{u}_{i}.json'):continue
    t,(v,sh)=L[u,i];x=spoken(t);w=ph(x);s=tts.get_voice_style(voice_name=v);C=[];f=f'out/{u}_{i}';tmp=f'r{me}.wav';ref=pre(t)
    V=ways(x)
    for y in V:
        for sp in((.86,.78,.92) if len(V)>1 else (.86,.78,.92,.82,.88,.74)):
            a,_=tts.synthesize(y,voice_style=s,lang='ar',total_steps=18,speed=sp);a=cut(np.asarray(a).squeeze(),SR);sf.write(tmp,a,SR);d,bad=judge(tmp,w);C.append((d+.25*len(bad),d,bad,a,y))
    C.sort(key=lambda c:c[0]);old=json.load(open(f+'.json'));c0,h0=cer(ref,f+'.wav');z0=old['d']+.25*len(old['bad'])+2*c0;best=None
    for z,d,bad,a,y in C[:3]:
        sf.write(tmp,a,SR);c,h=cer(ref,tmp);k=z+2*c
        if best is None or k<best[0]:best=(k,d,bad,a,y,c,h)
    if best[0]<z0-.03:
        shutil.copy(f+'.wav',f'old/{u}_{i}.wav');sf.write(tmp,best[3],SR)
        if sh:r=2**(sh/12);subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af',f'asetrate={int(SR*r)},aresample={SR},atempo={1/r:.4f}',f+'.wav'],check=True)
        else:shutil.copy(tmp,f+'.wav')
        new={**old,'d':round(best[1],2),'bad':best[2],'say':best[4],'sec':round(len(best[3])/SR,2)};json.dump(new,open(f+'.json','w'),ensure_ascii=False)
    json.dump(old,open(f'old/{u}_{i}.json','w'),ensure_ascii=False)
    print(u,i,'было',round(z0,2),old['bad'],round(c0,2),'| стало',round(best[0],2),best[2],round(best[5],2),'взято' if best[0]<z0-.03 else 'осталось',best[6],flush=True)
