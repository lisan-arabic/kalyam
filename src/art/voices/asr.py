import sys,re,unicodedata,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
M=WhisperModel('w',device='cpu',compute_type='int8',cpu_threads=2)
def nf(t):
    t=unicodedata.normalize('NFKC',t);t=re.sub('[\u064b-\u065f\u0670\u0640]','',t);t=re.sub('[أإآٱ]','ا',t).replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي');return re.sub('[^\u0621-\u064a]','',t)
def lev(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1):q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def rd(f):
    import subprocess
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
def hear(f):return ' '.join(s.text for s in M.transcribe(rd(f),language='ar',beam_size=1,condition_on_previous_text=False)[0]).strip()
def cer(ref,f):
    h=hear(f);a=nf(ref);return lev(a,nf(h))/max(1,len(a)),h
def f0(f):
    x,sr=sf.read(f);n=int(.04*sr);o=[]
    for i in range(0,len(x)-n,n):
        w=x[i:i+n]
        if np.abs(w).mean()<.02:continue
        w=w-w.mean();c=np.correlate(w,w,'full')[n-1:];lo,hi=int(sr/400),int(sr/70);k=lo+c[lo:hi].argmax()
        if c[k]>.5*c[0]:o.append(sr/k)
    return float(np.median(o)) if o else 0
