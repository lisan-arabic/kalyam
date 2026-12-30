import json,subprocess,numpy as np,onnxruntime as ort
V={v:k for k,v in json.load(open('ph/vocab.json')).items()}
o=ort.SessionOptions();o.intra_op_num_threads=2
S=ort.InferenceSession('ph/model.onnx',o)
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
def ipa(x):
    x=(x-x.mean())/np.sqrt(x.var()+1e-7);l=S.run(None,{S.get_inputs()[0].name:x[None]})[0][0].argmax(-1);o=[];p=-1
    for i in l:
        if i!=p and V[i] not in('<pad>','<s>','</s>','<unk>'):o.append(V[i])
        p=i
    return o

from ar import M
IX={v:k for k,v in V.items()};K=sorted(M);CI={c:i+1 for i,c in enumerate(K)};BL=[IX[x] for x in('<pad>','<s>','</s>','<unk>') if x in IX]
GR=[[IX[x] for x in M[c] if x in IX] for c in K]
def post(x):
    x=(x-x.mean())/np.sqrt(x.var()+1e-7);l=S.run(None,{S.get_inputs()[0].name:x[None]})[0][0];l=l-l.max(-1,keepdims=True);l=l-np.log(np.exp(l).sum(-1,keepdims=True));p=np.exp(l)
    q=np.stack([p[:,BL].sum(-1)]+[p[:,g].sum(-1) for g in GR],1);return np.log(q*.98+.02/q.shape[1])
def ctc(L,B):
    'L: кадры x классы (лог), B: пачка строк одной длины -> -лог вероятности'
    B=np.asarray(B);n,m=B.shape;E=np.zeros((n,2*m+1),int);E[:,1::2]=B;a=np.full((n,2*m+1),-1e9);a[:,0]=L[0,0];a[:,1]=L[0][E[:,1]]
    ok=np.zeros(E.shape,bool);ok[:,3::2]=B[:,1:]!=B[:,:-1]
    for t in range(1,len(L)):
        s1=np.full_like(a,-1e9);s1[:,1:]=a[:,:-1];s2=np.full_like(a,-1e9);s2[:,2:]=a[:,:-2];s2[~ok]=-1e9
        a=np.logaddexp(np.logaddexp(a,s1),s2)+L[t][E]
    return -np.logaddexp(a[:,-1],a[:,-2])
def judge(f,words):
    'насколько запись совпала с ожидаемым; список подозрительных гласных'
    x=rd(f);L=post(x);w=[];pos=[]
    for i,u in enumerate(words):
        for c in u:w.append(CI[c]);pos.append(i)
    A=[w];tag=[None];vs=[CI[c] for c in 'aiu']
    for i,c in enumerate(w):
        if c in vs:
            for o in vs:
                if o!=c:z=w[:];z[i]=o;A.append(z);tag.append((i,o))
        elif 0<i<len(w)-1:pass
    d=ctc(L,A);bad={}
    for t,v in zip(tag[1:],d[1:]):
        if d[0]-v>1.5:bad[t[0]]=(round(float(d[0]-v),1),words[pos[t[0]]],K[w[t[0]]-1]+'>'+K[t[1]-1])
    return float(d[0])/len(w),sorted(bad.values(),reverse=True)
