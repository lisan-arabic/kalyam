"""python3 ref.py <часть> <частей> <папка>, потом python3 ref.py join <папка> <data/tajwid.json>
Звуковой образец чтения Хафса для каждого слова Корана: слитно, при остановке, с начала и отдельно. Текст Корана не меняется
и в файл не попадает: здесь только звуки и номера букв. Нужны quran-transcript (MIT) и Levenshtein."""
import json,re,sys,os,glob
KJ=os.path.dirname(os.path.abspath(__file__))+'/../../data/quran.json'
Q=json.load(open(KJ))
B=re.compile('[\u0621-\u063a\u0641-\u064a\u0671]|\u0640(?=[\u064b-\u0652]*[\u0654\u0655])')
CL={**{c:'A' for c in 'أإآٱاءـ'},**{c:'Y' for c in 'ىيئ'},**{c:'W' for c in 'وؤ'}}
bases=lambda s:[m.start() for m in B.finditer(s)]
def match(x,y):
    'какой букве нашего текста x отвечает каждая буква образца y'
    a=[CL.get(x[i],x[i]) for i in bases(x)];b=[CL.get(y[i],y[i]) for i in bases(y)];n,m=len(a),len(b)
    D=[[0]*(m+1) for _ in range(n+1)]
    for i in range(n+1):
        for j in range(m+1):
            if i or j:D[i][j]=min(D[i-1][j]+1 if i else 1e9,D[i][j-1]+1 if j else 1e9,D[i-1][j-1]+(0 if a[i-1]==b[j-1] else 1.9) if i and j else 1e9)
    r=[0]*m;i,j=n,m
    while j:
        if i and D[i][j]==D[i-1][j-1]+(0 if a[i-1]==b[j-1] else 1.9):r[j-1]=i-1;i-=1;j-=1
        elif D[i][j]==D[i][j-1]+1:r[j-1]=max(0,i-1);j-=1
        else:i-=1
    return r,D[n][m],n
SAME={'ا':'اٰ','ۥ':'وۥۥ','ۦ':'يىۦۧ','ء':'ءأإآٱاؤئٔٔ','ي':'يى','ں':'نN','۾':'منNۭۢ','م':'مN','ن':'نN','ت':'تة','ه':'هة','َ':'ًࣰَٗ','ُ':'ٌࣱُ','ِ':'ٍࣲِ','ٲ':'أا','ـ':'ٮ'}
TAN={'\u064b':'\u064e','\u064c':'\u064f','\u064d':'\u0650'}
NAME={'ا':'ءَلِف','ل':'لام','م':'ميم','ص':'صاد','ر':'را','ك':'كاف','ه':'ها','ي':'يا','ع':'عين','ط':'طا','س':'سين','ح':'حا','ق':'قاف','ن':'نون'}
OPEN={(2,0),(3,0),(7,0),(10,0),(11,0),(12,0),(13,0),(14,0),(15,0),(19,0),(20,0),(26,0),(27,0),(28,0),(29,0),(30,0),(31,0),(32,0),(36,0),(38,0),(40,0),(41,0),(42,0),(43,0),(44,0),(45,0),(46,0),(50,0),(68,0)}
def cost(x,p):
    if x==p or x in SAME.get(p,''):return 0
    if x in 'نN' and p in 'مويرلن':return .4      # слияние нуна и танвина
    if x=='\u0651':return 3
    if x in '\u064e\u064f\u0650' and p in '\u064e\u064f\u0650':return .8 # вокализация васлы и остановки
    return 1.6 if (x in '\u064e\u064f\u0650')==(p in '\u064e\u064f\u0650') and p not in 'اۥۦ' else 3
def attr(ws,P):
    'какому слову и какой букве принадлежит каждый звук: ws=[[(знак, буква)…]…]'
    X=[(c,(k,g)) for k,w in enumerate(ws) for c,g in w];R=[]
    for c in P:
        if c==' ':continue
        if R and R[-1][0]==c:R[-1][1]+=1
        else:R.append([c,1])
    n,m=len(X),len(R);INF=1e9;D=[[INF]*(m+1) for _ in range(n+1)];D[0][0]=0;B=[[0]*(m+1) for _ in range(n+1)];w=14;q=m/max(n,1)
    for i in range(n+1):
        lo=max(0,int(i*q)-w);hi=min(m,int(i*q)+w);d=D[i];u=D[i-1] if i else None
        for j in range(lo,hi+1):
            if not(i or j):continue
            v=INF;b=0
            if i:
                v=u[j]+(.05 if X[i-1][0] in '\u0651\u0652\u0653ٱا\u06df\u06e0' else .5);b=1
                if j:
                    z=u[j-1]+cost(X[i-1][0],R[j-1][0])
                    if z<=v:v=z;b=3
            if j:
                z=d[j-1]+(.1 if R[j-1][0]=='ڇ' else 1.1)
                if z<v:v=z;b=2
            d[j]=v;B[i][j]=b
    i,j=n,m;own=[None]*m
    while i or j:
        b=B[i][j]
        if b==3:own[j-1]=X[i-1][1];i-=1;j-=1
        elif b==2:own[j-1]=X[max(i-1,0)][1];j-=1
        else:i-=1
    return [(c,k,o) for (c,k),o in zip(R,own)],D[n][m]
def spell(w,g,opened):
    'знаки слова образца с номерами букв нашего текста'
    o=[]
    for c,x in zip(w,g):
        if opened and c in NAME:o+=[(z,x) for z in NAME[c]]
        elif opened:continue
        elif c in TAN:o+=[(TAN[c],x),('N',x)]
        elif c in '\u0652\u0640\u06d6\u06d7\u06d8\u06d9\u06da\u06db\u06de\u06e9\u06ed\u06e2':continue
        elif c=='\u0670':o.append(('ٰ',x))
        else:o.append((c,x))
    return o
def main(me,of,out):
    from quran_transcript import quran_phonetizer,MoshafAttributes,Aya
    M=MoshafAttributes(rewaya='hafs',madd_monfasel_len=4,madd_mottasel_len=4,madd_mottasel_waqf=4,madd_aared_len=4)
    R={};bad=[];memo={}
    for s in Q:
        if s[0]%of!=me:continue
        W=[]
        for v,a in enumerate(s[5]):
            y=Aya(s[0],v+1).get().uthmani;r,c,n=match(a[0],y);bs=bases(y);z={b:r[k] for k,b in enumerate(bs)};p=0
            if c>4:bad.append((s[0],v+1,'буквы',c,n))
            for w in y.split(' '):
                g=[];last=None
                for i in range(p,p+len(w)):last=z.get(i,last);g.append(last)
                f=next((x for x in g if x is not None),0);W.append((w,[f if x is None else x for x in g],v,(s[0],v) in OPEN and p==0));p+=len(w)+1
        def ph(i,j,want):
            T=W[i:j+1];t=' '.join(w[0] for w in T);sp='ضع' in re.sub('[^\u0621-\u064a]','',t);c0=min(W[want][1]);key=(t,want-i,s[0] if sp or W[want][3] else 0)
            if key not in memo:
                P=quran_phonetizer(t,M,sura_idx=s[0]).phonemes;L,d=attr([spell(w[0],[x-min(w[1]) for x in w[1]],w[3]) for w in T],P)
                memo[key]=([(c,n,o[1]) for c,n,o in L if o[0]==want-i],d/max(1,len(L)));
                if d/len(L)>.35:bad.append((s[0],W[want][2]+1,t,P,round(d,1)))
            return memo[key][0]
        for i in range(len(W)):
            a,b=max(0,i-1),min(len(W)-1,i+1);J,F,S,O=ph(a,b,i),ph(i,b,i),ph(a,i,i),ph(i,i,i)
            LJ={(c,h):n for c,n,h in J};LS={(c,h):n for c,n,h in S};c0=min(W[i][1]);c1=max(W[i][1])
            HK=re.match('[\u0648\u0641]?\u064e?[\u064a\u0647]\u064e\u0640?\u0670\u0653',W[i][0]) # يا أيها, هؤلاء: разделённый мадд
            def enc(L,stop):
                o='';p=0;fr=1
                for c,n,h in L:
                    o+='-'*max(0,h-p);p=max(p,h);t=''
                    if c in 'اۥۦوي' and n>2:
                        u=(LJ if stop else LS).get((c,h),0);t='6' if n>5 else ('a' if stop else 'f') if u and u<3 else 't'
                        if t=='t' and HK and fr:t='f'
                        if c=='ا':fr=0
                    o+=c+(str(n)+t if n>1 else '')
                return o
            if not J or not O:bad.append((s[0],W[i][2]+1,W[i][0],'нет звуков'))
            R.setdefault(f'{s[0]}:{W[i][2]+1}',[]).append([c0,c1,enc(J,0),enc(F,0),enc(S,1),enc(O,1)])
    json.dump([R,bad],open(f'{out}/r{me}.json','w'),ensure_ascii=False);print(me,len(R),len(bad),bad[:5])
def join(out,to):
    R={};bad=[]
    for f in glob.glob(out+'/r*.json'):a,b=json.load(open(f));R.update(a);bad+=b
    D={};A=[]
    for s in Q:
        for v in range(len(s[5])):
            L=[];p=0
            for c0,c1,J,F,S,O in R[f'{s[0]}:{v+1}']:
                k=[J,F if F!=J else '',S if S!=J else '','' if O==S else O]
                while k and k[-1]=='':k.pop()
                k='|'.join(k);w=(c0-p,k);p=c0;L.append(w);D[w]=D.get(w,0)+1
            A.append(L)
    K=sorted(D,key=lambda w:-D[w]);N={w:i for i,w in enumerate(K)};d='0123456789abcdefghijklmnopqrstuvwxyz'
    def b(n):
        r=''
        while True:
            r=d[n%36]+r;n//=36
            if not n:return r
    json.dump({'w':'\n'.join(f'{a} {k}' for a,k in K),'a':'\n'.join(' '.join(b(N[w]) for w in L) for L in A)},open(to,'w'),ensure_ascii=False,separators=(',',':'));print('слов',sum(map(len,A)),'разных',len(K),'байт',os.path.getsize(to),'замечаний',len(bad));print(bad[:12])
if __name__=='__main__':
    if sys.argv[1]=='join':join(sys.argv[2],sys.argv[3])
    else:main(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3])
