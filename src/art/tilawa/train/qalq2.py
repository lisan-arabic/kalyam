# калькала د: маленькая сеть на отметках учителей (Аль-Ихлас), люди разделены на 5 групп
import json,sys,numpy as np,torch,torch.nn as nn,torch.nn.functional as F,zlib
torch.set_num_threads(1);FO=int(sys.argv[1]);M={m['n']:m for m in json.load(open('d2/m.json'))};I=json.load(open('d2/mel.json'));X=np.load('d2/mel.npy');S=[]
import re
b=lambda s:re.sub('[^\u0621-\u064a]','',s)
for l in open('d2/al0.jsonl'):
    j=json.loads(l);m=M[j['n']]
    if 'l' not in m:continue
    loc=[b(x) for x in m['loc'].split(',')];W={1:{3:'أحد'},2:{1:'الصمد'},3:{1:'يلد',3:'يولد'},4:{4:'أحد'}}[m['v']];ex=re.split('[,،]',m['exp'])
    for w in j['o']:
        if w['w'] not in W or w['v']<2 and w['w']!=1:continue
        u=[z for z in w['u'] if z[0]=='د']
        if not u:continue
        y=0;t=W[w['w']][1:]
        for q,x in enumerate(loc):
            if x.endswith(t):y=1 if (q<len(ex) and 'قلقلة' in ex[q] or len(ex)<len(loc) and 'قلقلة' in m['exp']) else -1
        if y<0:continue
        o,n=I[j['n']];S.append((o,n,u[-1][3]*4-31,y,zlib.crc32(m['id'].encode())%5,m['v']))
S=np.array(S);print(len(S),S[:,3].mean())
def cut(o,n,c,a=-24,bb=40):
    i=np.arange(c+a,c+bb);z=X[o:o+n].astype(np.float32);mu=z[max(0,c-100):c+100].mean(0);v=np.full((bb-a,80),z.min(0),np.float32);k=(i>=0)&(i<n);v[k]=z[i[k]];return v-mu
def net():
    c=lambda i,o,s:nn.Sequential(nn.Conv2d(i,o,3,s,1,bias=False),nn.BatchNorm2d(o),nn.ReLU());return nn.Sequential(c(1,16,(1,2)),c(16,32,2),c(32,32,2),c(32,48,2),nn.Flatten(),nn.Dropout(.4),nn.Linear(48*8*5,1))
rng=np.random.default_rng(0);P=np.zeros(len(S))
def auc(y,p):r=p.argsort().argsort();a=y==1;return (r[a].mean()-(a.sum()-1)/2)/(~a).sum()
for f in [FO]:
    tr=S[S[:,4]!=f];te=S[:,4]==f if FO<5 else S[:,4]>=0;m=net();o=torch.optim.AdamW(m.parameters(),2e-3,weight_decay=.05);N=900;sc=torch.optim.lr_scheduler.OneCycleLR(o,3e-3,N)
    for i in range(N):
        k=rng.integers(0,len(tr),64);x=np.stack([cut(*tr[q,:2],tr[q,2]+rng.integers(-3,4))+np.interp(np.arange(80),[0,40,79],rng.normal(0,1,3)).astype(np.float32) for q in k]);
        for z in x:
            if rng.random()<.5:a0=rng.integers(0,70);z[:,a0:a0+8]=0
            if rng.random()<.4:z[:]=np.logaddexp(z,rng.normal(rng.uniform(-6,-1.5),.8,z.shape))
        l=F.binary_cross_entropy_with_logits(m(torch.from_numpy(x)[:,None]*.3)[:,0],torch.from_numpy(tr[k,3]).float());o.zero_grad();l.backward();o.step();sc.step()
    m.eval()
    with torch.no_grad():P[te]=m(torch.from_numpy(np.stack([cut(*s[:3]) for s in S[te]]))[:,None]*.3)[:,0].numpy()
    print(f,round(auc(S[te,3],P[te]),3),flush=True)
np.save(f'q{FO}.npy',np.c_[P[te],S[te]]);torch.save(m.state_dict(),f'ql{FO}.pt')
