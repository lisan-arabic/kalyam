import sys,os,json,time,subprocess,numpy as np,soundfile as sf
from supertonic import TTS
from cast import lines
from phon import judge
from ar import *
me,of=int(sys.argv[1]),int(sys.argv[2]);FIX=int(len(sys.argv)>3);MAX=12 if FIX else 5
tts=TTS(model='supertonic-3',model_dir='m',auto_download=False,intra_op_num_threads=2);SR=tts.sample_rate;st={}
def cut(w):
    n=int(.01*SR);e=np.array([np.sqrt((w[i:i+n]**2).mean()) for i in range(0,len(w)-n,n)]);k=np.where(e>e.max()*.02)[0];a,b=max(0,k[0]-5)*n,min(len(w),(k[-1]+13)*n);w=w[a:b].copy();f=int(.012*SR);w[:f]*=np.linspace(0,1,f);w[-4*f:]*=np.linspace(1,0,4*f);return w
for j,(u,i,n,t,(v,sh)) in enumerate(lines()):
    if j%of!=me:continue
    f=f'out/{u}_{i}';
    x=spoken(t);old=json.load(open(f+'.json')) if os.path.exists(f+'.json') else None
    # второй проход (второй аргумент с буквой f): только изменённые и сомнительные строки
    if old and old['x']==x and not(FIX and not old.get('fx') and (old['bad'] or old['d']>.65)):continue
    s=st.setdefault(v,tts.get_voice_style(voice_name=v));w=ph(x);best=None;lim=old['d']+.25*len(old['bad']) if old and old['x']==x else 9
    for k in range(MAX):
        a,_=tts.synthesize(x,voice_style=s,lang='ar',total_steps=14,speed=.86);a=cut(np.asarray(a).squeeze());tmp=f'{f}.tmp.wav';sf.write(tmp,a,SR)
        d,bad=judge(tmp,w);z=d+.25*len(bad)
        if best is None or z<best[0]:best=(z,d,bad,a)
        if k and not best[2] and best[1]<.6:break
    if best[0]>=lim:old['fx']=1;json.dump(old,open(f+'.json','w'),ensure_ascii=False);os.remove(tmp);continue
    a=best[3];sf.write(tmp,a,SR)
    if sh:r=2**(sh/12);subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af',f'asetrate={int(SR*r)},aresample={SR},atempo={1/r:.4f}',f+'.wav'],check=True);os.remove(tmp)
    else:os.replace(tmp,f+'.wav')
    json.dump({'u':u,'i':i,'n':n,'t':t,'x':x,'v':v,'sh':sh,'d':round(best[1],2),'bad':best[2],'k':k+1,'fx':FIX,'sec':round(len(a)/SR,2)},open(f+'.json','w'),ensure_ascii=False)
