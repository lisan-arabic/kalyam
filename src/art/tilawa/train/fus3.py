from fus2 import *
import sys
SW={D:[json.loads(l) for l in open(D+'/sw0.jsonl')] for D in('d2','d4')};csvr={f[0].split('/')[-1][:-4]:f for f in list(csv.reader(open('../best/ikh.csv')))[1:]}
def good(D,m):return D=='d2' and m['n'] in csvr and csvr[m['n']][1]=='1' or D=='d4' and m['l']=='correct' and len(m['a'])>1 and all(a=='correct' for a in m['a'])
S=[] # hit,гласн,свёртка,набор,приметы
for h,g,f,x in TR:S.append((h,g,f,'сплайс' if h else 'чтец',x))
for D in('d2','d4'):
    for j in K[D]:
        m=MM[D][j['n']]
        if not good(D,m):continue
        for w in j['o']:
            for u in w.get('u') or []:
                if u[0] not in MD and w['r']<.35:S.append((False,u[0] in VW,zlib.crc32(str(m['id']).encode())//10%5,D,ft(u)))
    for j in SW[D]:
        m=MM[D][j['n']]
        if not good(D,m):continue
        for w in j['o']:
            z=w.get('sw')
            if not z:continue
            for u in w.get('u') or []:
                if u[2]==z[0] and u[0]==z[1]:S.append((True,u[0] in VW,zlib.crc32(str(m['id']).encode())//10%5,D+'п',ft(u)));break
            else:S.append((True,z[1] in VW,zlib.crc32(str(m['id']).encode())//10%5,D+'нет',None))
WW={}
for g,nm in((0,'согласные'),(1,'гласные')):
    T=[t for t in S if t[1]==bool(g) and t[4]];y=np.array([t[0] for t in T]);X=np.array([t[4] for t in T]);f=np.array([t[2] for t in T]);d=np.array([t[3] for t in T]);mu,sd=X.mean(0),X.std(0)+1e-9;Z=(X-mu)/sd;p=np.zeros(len(y))
    n={k:(d==k).sum() for k in set(d)};wt=np.array([1/n[k] for k in d]);wt*=len(y)/wt.sum()*.5
    def fw(Z,y,wt,l=1.):
        Q=np.c_[Z,np.ones(len(Z))];w=np.zeros(Q.shape[1])
        for _ in range(60):
            q=1/(1+np.exp(-np.clip(Q@w,-30,30)));H=(Q*(wt*q*(1-q))[:,None]).T@Q+l*np.eye(len(w));e=np.linalg.solve(H,Q.T@(wt*(q-y))+l*w);w-=e
            if abs(e).max()<1e-6:break
        return w
    for k in range(5):w=fw(Z[f!=k],y[f!=k],wt[f!=k]);p[f==k]=np.c_[Z[f==k],np.ones((f==k).sum())]@w
    w=fw(Z,y,wt);WW[g]=np.r_[w[:-1]/sd,w[-1]-(w[:-1]*mu/sd).sum()]
    print(nm,{k:int(v) for k,v in n.items()},'не разобрано',sum(1 for t in S if t[1]==bool(g) and not t[4]))
    for t in(-1,0,1,1.5,2,2.5,3,4):print('  порог',t,' '.join(f"{k}:{(p[d==k]>t).mean()*100:.1f}%" for k in('чтец','d2','d4','сплайс','d2п','d4п')))
json.dump({k:[round(float(x),4) for x in v] for k,v in WW.items()},open('wf.json','w'))
