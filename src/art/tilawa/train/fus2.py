import json,re,sys,zlib,csv,numpy as np
VW='َُِ';MD='اۥۦ'
def L(D):return [json.loads(l) for l in open(D+'/mk0.jsonl')]
MM={D:{m['n']:m for m in json.load(open(D+'/m.json'))} for D in('d2','d4','d7')};K={D:L(D) for D in MM}
def auc(y,p):y=np.array(y);p=np.array(p)+1e-9*np.arange(len(p));r=p.argsort().argsort();a=y==1;return round((r[a].mean()-(a.sum()-1)/2)/max(1,(~a).sum()),3)
def ft(u):
    c,n,b,ln,m,no,s,any_,al,am,t,h=u;m=max(-20,m);no=max(-20,no);return [m,max(0,m+4),no,max(0,no+2),s,max(0,s+1),max(0,any_),float(al==am),float(h==0),min(ln,3),1.*(c in VW)*s]
def fit(X,y,l=.1,w0=None):
    X=np.c_[X,np.ones(len(X))];w=np.zeros(X.shape[1])
    for _ in range(80):
        p=1/(1+np.exp(-np.clip(X@w,-30,30)));H=(X*(p*(1-p))[:,None]).T@X+l*np.eye(len(w));d=np.linalg.solve(H,X.T@(p-y)+l*w);w-=d
        if abs(d).max()<1e-6:break
    return w
NAME={'a':'َ','u':'ُ','i':'ِ'};TR=[]
for j in K['d7']:
    m=MM['d7'][j['n']]
    if m['kind']=='мадд':continue
    f=NAME.get(m.get('frm'),m.get('frm'))
    for w in j['o']:
        for u in w.get('u') or []:
            if u[0] in MD:continue
            hit=m['kind']!='верно' and w['w']==m['w'] and u[2]==m['b'] and u[0]==f
            if hit or m['kind']=='верно':TR.append((hit,u[0] in VW,zlib.crc32(str(m['id']).encode())//10%5,ft(u)))
if __name__=='__main__':
    WW={}
    for g,nm in((0,'согласные'),(1,'гласные')):
        T=[t for t in TR if t[1]==bool(g)];y=np.array([t[0] for t in T]);X=np.array([t[3] for t in T]);f=np.array([t[2] for t in T]);mu,sd=X.mean(0),X.std(0)+1e-9;Z=(X-mu)/sd;p=np.zeros(len(y))
        for k in range(5):
            if (f==k).any():w=fit(Z[f!=k],y[f!=k]);p[f==k]=np.c_[Z[f==k],np.ones((f==k).sum())]@w
        print(nm,int(y.sum()),len(y),'AUC модель',auc(y,X[:,0]),'слух',auc(y,X[:,4]),'вместе',auc(y,p),[(q,round((p[y]>np.quantile(p[~y],1-q)).mean(),3),round(float(np.quantile(p[~y],1-q)),2)) for q in(.001,.002,.005,.01,.02)])
        w=fit(Z,y);WW[g]=(np.r_[w[:-1]/sd,w[-1]-(w[:-1]*mu/sd).sum()])
    json.dump({k:v.tolist() for k,v in WW.items()},open('wf.json','w'))
    sc=lambda u:float(np.dot(WW[int(u[0] in VW)],ft(u)+[1]))
    bs=lambda s:re.sub('[^\u0621-\u064a]','',re.sub('[ٱأإآا]','ا',s.replace('ٰ','')))
    A={(s[0],v+1):a[0].split() for s in json.load(open('/home/user/kalyam/src/data/quran.json')) for v,a in enumerate(s[5])}
    R=[]
    for D in('d2','d4'):
        for j in K[D]:
            m=MM[D][j['n']]
            for w in j['o']:
                if w.get('skip'):R.append((D,m,w,None,99,1));continue
                P=[(sc(u),u) for u in w['u'] or [] if u[0] not in MD];b=max(P,key=lambda z:z[0]) if P else (-9,None);R.append((D,m,w,b[1],b[0],len(w['f'])>0))
    # Ихлас
    csvr={f[0].split('/')[-1][:-4]:f for f in list(csv.reader(open('../best/ikh.csv')))[1:]}
    ok=[];vo=[];sob=[]
    for D,m,w,u,s,f in R:
        if D!='d2':continue
        t=A[(m['s'],m['v'])];x=bs(t[w['w']]) if w['w']<len(t) else ''
        if m['n'] in csvr:
            c=csvr[m['n']];lc=[bs(z.strip().split()[-1]) if z.strip() else '' for z in c[6].split(',')];xp=[z.strip() for z in re.split('[،,]',c[7])]
            if x in lc:
                e=xp[lc.index(x)] if lc.index(x)<len(xp) else '';
                if re.search('الضمة|الفتحة',e):vo.append((s,f))
            elif c[1]=='1':ok.append((s,f,x,u))
        elif 'err' in m:
            E={bs(k):e[0] for k,e in m['err'].items()}
            if E.get(x)=='Letters':sob.append((1,s,f,x,u))
            elif x not in E:sob.append((0,s,f,x,u))
    lk=[r for r in R if r[0]=='d4' and r[1]['l']=='correct' and len(r[1]['a'])>1 and all(a=='correct' for a in r[1]['a'])]
    print('старое: гласные',np.mean([f for _,f in vo]).round(3),len(vo),'Ихлас ложных',np.mean([z[1] for z in ok]).round(3),len(ok),'| буквы',sum(z[2] for z in sob if z[0]),sum(z[0] for z in sob),'ложных',np.mean([z[2] for z in sob if not z[0]]).round(3),'| люди верно',np.mean([r[5] for r in lk]).round(3),len(lk))
    print('AUC буквы',auc([z[0] for z in sob],[z[1] for z in sob]),'старое',auc([z[0] for z in sob],[float(z[2]) for z in sob]))
    for t in(-3,-2,-1,0,1,2,3):print('порог',t,'гласные',np.mean([s>t for s,_ in vo]).round(3),'Ихлас ложных',np.mean([z[0]>t for z in ok]).round(3),'| буквы',sum(z[1]>t for z in sob if z[0]),'ложных',np.mean([z[1]>t for z in sob if not z[0]]).round(3),'| люди верно',np.mean([r[4]>t for r in lk]).round(3))
    F={}
    for r in R:
        m=r[1]
        if r[0]=='d4' and m['l'] and len(m['a'])>1 and len(set(m['a']))==1:F.setdefault(m['n'],[m['l']!='correct',[]])[1].append((min(r[4],6),r[5]))
    y=[v[0] for v in F.values()];print('записи людей: AUC новое',auc(y,[np.mean([1/(1+np.exp(-a)) for a,_ in v[1]]) for v in F.values()]),'старое',auc(y,[np.mean([b for _,b in v[1]]) for v in F.values()]),len(y))
    if len(sys.argv)>1:
        for z in sorted(sob,key=lambda z:-z[1])[:60]:print(z[0],z[3],round(z[1],1),z[2],z[4])
