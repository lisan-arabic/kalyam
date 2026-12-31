import multiprocessing as mp,os
from fr import *
HP=(24,192) if len(sys.argv)>5 else ()
it=int(sys.argv[1]);N=int(sys.argv[2]);torch.set_num_threads(4);rng=np.random.default_rng(it)
X5=np.load('d5/mel.npy');X6=np.load('d6/mel.npy');X4=np.load('d4/mel.npy');O=chunks('d5',[0,1,2]);O6=chunks('d6',[0]);
for c in O6:c['o']+=len(X5)
X5=np.concatenate([X5,X6]);del X6;O+=O6;O4=chunks('d4',[0])
for c in O4:c['o']+=len(X5)
X2=np.load('d2/mel.npy');O2=chunks('d2',[0]);J2={m['n']:m for m in json.load(open('d2/m.json'))};O2=[c for c in O2 if J2[c['n']].get('l')==1 and c['h']>=5]
for c in O2:c['o']+=len(X5)+len(X4)
X=np.concatenate([X5,X4,X2]);n5=len(X5);del X5,X4,X2
O=[c for c in O if len(c['ph'])>5 and np.mean([p[8]>-1.2 for p in c['ph']])>.7]+[c for c in O4+O2 if len(c['ph'])>5 and np.mean([p[5] for p in c['ph']])>.8 and np.mean([p[8] for p in c['ph']])>-.6]
print(len(O),sum(c['b']-c['a'] for c in O)/360000,'ч',flush=True)
def lab0(c):
    T=(c['b']-c['a'])//2;y=np.full(T,-100);x=X[c['o']+c['a']:c['o']+c['a']+2*T].astype(np.float32);e=x[:,5:70].mean(1).reshape(-1,2).mean(1);lo,hi=np.percentile(e,[3,85]);pk=[(p[1]-c['a'])/2 for p in c['ph']]
    for i,p in enumerate(c['ph']):
        a=(pk[i-1]+pk[i])/2 if i else pk[i]-4;b=(pk[i]+pk[i+1])/2 if i+1<len(pk) else pk[i]+5;y[int(max(0,pk[i]-min(4,pk[i]-a))):int(max(0,min(pk[i]+max(6,p[6]*5),b)))+1]=p[0]
    if hi-lo>3:y[e<lo+.12*(hi-lo)]=SIL
    return y
def realign(net):
    net.eval();L=[]
    with torch.no_grad():
        for c in O:
            T=(c['b']-c['a'])//2;x=X[c['o']+c['a']:c['o']+c['a']+2*T].astype(np.float32)-mean(X,c['o'],c['N'],c['a'],c['b']);L.append(net(torch.from_numpy(x)[None]).log_softmax(2)[0].numpy())
    global LL;LL=L
    with mp.get_context('fork').Pool(4) as P:return P.map(ral,range(len(O)),chunksize=50)
def ral(i):
    c=O[i]
    if len(LL[i])<len(c['ph'])+3:return lab0(c),None
    seg,y=viterbi(LL[i]-PR,c['ph']);return y,seg
net=Net(*HP);print(sum(p.numel() for p in net.parameters()));PR=0
if it:
    if HP and sys.argv[5]=='B':big=net;net=Net()
    net.load_state_dict(torch.load(sys.argv[3]));cnt=np.load('pr.npy');PR=.6*np.log(cnt/cnt.sum()+1e-3);t=time.time();R=realign(net);Y=[r[0] for r in R];net=big if HP and sys.argv[5]=='B' else net;print('переразметка',round(time.time()-t),flush=True)
    import pickle;pickle.dump([r[1] for r in R],open('seg.pkl','wb'))
    for i,c in enumerate(O):
        if c['o']<n5 or R[i][1] is None:continue
        bw={p[2] for p in c['ph'] if not p[5]}
        for (a,b),p in zip(R[i][1],c['ph']):
            if p[2] in bw and a>=0:Y[i][a:b]=-100
else:Y=[lab0(c) for c in O]
cnt=np.bincount(np.concatenate([y[y>=0] for y in Y]),minlength=K);np.save('pr.npy',cnt)
tr=[i for i,c in enumerate(O) if c['h']!=0];va=[i for i,c in enumerate(O) if c['h']==0]
# сегменты для вставок
SG=[[] for _ in range(K)]
for i in tr:
    y=Y[i];d=np.flatnonzero(np.diff(y))+1;z=np.r_[0,d,len(y)]
    for a,b in zip(z[:-1],z[1:]):
        if y[a]>=0 and 2<=b-a<40:SG[y[a]].append((i,a,b))
TT=100;ln=np.array([len(Y[i]) for i in tr],float);ln/=ln.sum();has=[k for k in range(NC) if len(SG[k])>20];print([(NAME[k],len(SG[k])) for k in range(NC)],flush=True)
MU={i:mean(X,O[i]['o'],O[i]['N'],O[i]['a'],O[i]['b']) for i in range(len(O))}
def one(i,rng,aug,sp):
    c=O[i];y=Y[i];s=rng.integers(0,max(1,len(y)-TT)) if aug else 0;t=y[s:s+TT];T=len(t);x=X[c['o']+c['a']+2*s:c['o']+c['a']+2*s+2*T].astype(np.float32)-MU[i];t=t.copy()
    if sp:
        d=np.flatnonzero(np.diff(t))+1;z=np.r_[0,d,T]
        for a,b in zip(z[:-1],z[1:]):
            if t[a]<0 or t[a]==SIL or rng.random()>.35 or b-a<2:continue
            k=has[rng.integers(len(has))]
            if t[a] in(28,29,30) and rng.random()<.6:k=28+rng.integers(3)
            j,p,q=SG[k][rng.integers(len(SG[k]))];w=b-a;o=O[j]['o']+O[j]['a'];q0=min(w,q-p);u=X[o+2*p:o+2*(p+q0)].astype(np.float32)-MU[j];x[2*a:2*(a+q0)]=u;t[a:a+q0]=k
            if q0<w:t[a+q0:b]=-100
    if aug:
        x+=np.interp(np.arange(80),[0,20,40,60,79],rng.normal(0,1.2,5)).astype(np.float32)
        if rng.random()<.3:x[:,rng.integers(48,76):]=-3+rng.normal(0,.5)
        if rng.random()<.5:x=np.logaddexp(x,NB[rng.integers(0,len(NB)-2*T):][:2*T]*.8+rng.uniform(-6,-1)).astype(np.float32)
        if rng.random()<.5:
            f=rng.uniform(.87,1.13);k=np.clip(np.arange(80)*f,0,79);i0=k.astype(int);i1=np.minimum(i0+1,79);x=x[:,i0]*(1-(k-i0)).astype(np.float32)+x[:,i1]*(k-i0).astype(np.float32)
    if T<TT:x=np.concatenate([x,np.full((2*(TT-T),80),-4,np.float32)]);t=np.r_[t,np.full(TT-T,-100)]
    return x.astype(np.float32),t
NB=np.random.default_rng(1).normal(0,1,(20000,80)).astype(np.float32)
def work(r,q):
    rng=np.random.default_rng(1000*it+r);torch.set_num_threads(1)
    while 1:
        z=[one(i,rng,True,rng.random()<.6) for i in rng.choice(tr,BS,p=ln)];q.put((np.stack([a for a,_ in z]),np.stack([b for _,b in z])))
BS=48;Q=mp.get_context('fork').Queue(8);P=mp.get_context('fork').Process(target=work,args=(0,Q),daemon=True);P.start()
w=torch.tensor(1/np.maximum(cnt,cnt.sum()/400)**.5,dtype=torch.float32);w/=w.mean()
opt=torch.optim.AdamW(net.parameters(),2e-3,weight_decay=.02);sch=torch.optim.lr_scheduler.OneCycleLR(opt,4e-3 if not it else 2.5e-3,N,pct_start=.15);t0=time.time();ls=0
def val():
    net.eval();r=np.random.default_rng(5);o=[]
    for sp in(0,1):
        for g in(0,1):
            V=[i for i in va if (O[i]['o']>=n5)==bool(g)];z=[one(i,r,False,sp) for i in r.choice(V,150)]
            with torch.no_grad():p=net(torch.from_numpy(np.stack([a for a,_ in z]))).argmax(2).numpy()
            y=np.stack([b for _,b in z]);k=(y>=0)&(y<28);o.append(round((p[k]==y[k]).mean(),3))
    net.train();return o
net.train()
for i in range(N):
    x,y=Q.get()
    with torch.autocast('cpu',torch.bfloat16):z=net(torch.from_numpy(x))
    l=F.cross_entropy(z.float().flatten(0,1),torch.from_numpy(y).flatten(),weight=w,ignore_index=-100);opt.zero_grad();l.backward();opt.step();sch.step();ls+=l.item()
    if i%200==199:print(i+1,round(ls/200,3),'согласные: чтецы/ученики, с подменой чтецы/ученики',val(),round(time.time()-t0),flush=True);ls=0
torch.save(net.state_dict(),sys.argv[4])
