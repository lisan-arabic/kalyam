# покадровая сеть с коротким слухом (около 0,25 с): какой звук звучит прямо сейчас, без знания слова
import sys,json,time,zlib,numpy as np,torch,torch.nn as nn,torch.nn.functional as F
from ds import CL,NC,NAME
SIL=NC;K=NC+1
def chunks(D,parts):
    M={m['n']:m for m in json.load(open(D+'/m.json'))};I=json.load(open(D+'/mel.json'));O=[]
    for p in parts:
        for l in open(f'{D}/al{p}.jsonl'):
            j=json.loads(l)
            if j['n'] not in I or not j['o']:continue
            o,n=I[j['n']];W=sorted(j['o'],key=lambda w:w['s']);cur=None
            for w in W:
                U=[u for u in w['u'] if u[0] in CL]
                if not U:continue
                a,b=max(0,w['s']*4-33),min(n,w['e']*4-27)
                if cur and w['w']==cur['lw']+1 and a<=cur['b']+8:pass
                else:
                    cur=dict(D=D,n=j['n'],o=o,N=n,a=a,b=b,ph=[],id=str(M[j['n']]['id']),h=zlib.crc32(str(M[j['n']]['id']).encode())%10);O.append(cur)
                cur['lw']=w['w'];cur['b']=max(b,cur['b'])
                for i,u in enumerate(U):cur['ph'].append((CL[u[0]],(u[2]+u[3])*2-31,w['w'],u[5],i==0,u[4],u[1],w['r'],w['z'],u[0],w['v']))
    return O
class Net(nn.Module):
    def __init__(s,w=16,h=128,k=K):
        super().__init__();c=lambda i,o,st:nn.Sequential(nn.Conv2d(i,o,3,st,1,bias=False),nn.BatchNorm2d(o),nn.ReLU())
        s.f=nn.Sequential(c(1,w,(1,2)),c(w,2*w,(2,2)),c(2*w,2*w,(1,2)));s.p=nn.Sequential(nn.Conv1d(2*w*10,h,1,bias=False),nn.BatchNorm1d(h),nn.ReLU())
        r=lambda:nn.Sequential(nn.Conv1d(h,h,3,1,1,bias=False),nn.BatchNorm1d(h),nn.ReLU());s.t=nn.ModuleList([r(),r(),r()]);s.d=nn.Dropout(.15);s.o=nn.Conv1d(h,k,1)
    def forward(s,x): # B,T,80 → B,T/2,K
        z=s.f(x[:,None]*.3);z=s.p(z.permute(0,1,3,2).flatten(1,2))
        for l in s.t:z=z+l(s.d(z))
        return s.o(z).transpose(1,2)
def mean(X,o,N,a,b):
    a=max(0,a-50);b=min(N,b+50);return X[o+a:o+b].astype(np.float32).mean(0)
def viterbi(lp,ph,skip=-1.0): # lp T×K; тишина возможна перед каждым словом и в конце
    st=[];
    for i,p in enumerate(ph):
        if p[4]:st.append((SIL,-1))
        st.append((p[0],i))
    st.append((SIL,-1));S=len(st);c=np.array([x[0] for x in st]);opt=c==SIL;T=len(lp);E=lp[:,c];a=np.full(S,-1e9);a[0]=E[0,0];a[1]=E[0,1];B=np.zeros((T,S),np.int8)
    for t in range(1,T):
        x1=np.r_[-1e9,a[:-1]];x2=np.r_[-1e9,-1e9,a[:-2]];x2[~np.r_[False,opt[:-1]]]=-1e9
        m=a.copy();g=np.zeros(S,np.int8);k=x1>m;m[k]=x1[k];g[k]=1;k=x2>m;m[k]=x2[k];g[k]=2;a=m+E[t];B[t]=g
    i=S-1 if a[S-1]>=a[S-2] else S-2;path=np.zeros(T,int)
    for t in range(T-1,-1,-1):path[t]=i;i-=B[t,i]
    seg=np.full((len(ph),2),-1)
    for t,s in enumerate(path):
        q=st[s][1]
        if q>=0:
            if seg[q,0]<0:seg[q,0]=t
            seg[q,1]=t+1
    return seg,c[path]
