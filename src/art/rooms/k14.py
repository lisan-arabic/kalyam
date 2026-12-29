# Рынок: лавки с тканями, медью, фруктами и пряностями, сундук торговца
exec(open(__import__('os').environ['ROOM']+'/kit12.py').read())
RX,RY,RZ=3.3,2.8,3.0;random.seed(14);JJ=__import__('json')
once('white_sandstone_bricks_03_diff.jpg','mbrk.jpg',(214,182,140),.05,.7);once('painted_plaster_wall_diff.jpg','mwall.jpg',(226,204,170),.05,.35);once('oak_veneer_01_diff.jpg','moak.jpg',(134,88,54),.1,.7)
for nm,c in(('mred',(150,30,34)),('mgrn',(18,104,90)),('mblu',(28,62,120)),('mcrm',(226,214,190)),('mvio',(92,46,110))):once('hessian_230_diff.jpg',nm+'.jpg',c,.05,.55)
dome('kloofendal_48d_partly_cloudy_puresky',v1=.54);ledm()
M.update(flo=mat('flo',tex='patio_tiles_diff',nor='patio_tiles',rough=.8),brk=mat('brk',tex='mbrk',nor='white_sandstone_bricks_03',rough=.9),wal=mat('walm',tex='mwall',nor='painted_plaster_wall',rough=.9),wd=mat('wd',tex='moak',nor='oak_veneer_01',rough=.6),capm=mat('capm',(.60,.48,.34),.85),blk=mat('blk',(.02,.022,.024),.45),brass=mat('brass',(.62,.42,.20),.28,1),rope=mat('rope',(.42,.33,.20),.9),sR=mat('sR',tex='mred',nor='hessian_230',rough=.9),sG=mat('sG',tex='mgrn',nor='hessian_230',rough=.9),sB=mat('sB',tex='mblu',nor='hessian_230',rough=.9),sC=mat('sC',tex='mcrm',nor='hessian_230',rough=.9),sV=mat('sV',tex='mvio',nor='hessian_230',rough=.9),clay=mat('clay',(.40,.16,.08),.75),navy=mat('navy',(.02,.07,.15),.5))
def grain(n,c,k=.25):
    f=B+'t/%s.jpg'%n
    if not os.path.exists(f):
        r=np.random.RandomState(3);a=r.normal(0,1,(256,256,1));b=np.asarray(Image.fromarray(((a[...,0]*40+128).clip(0,255)).astype('uint8')).resize((512,512),Image.BICUBIC)).astype('f')[...,None]/255-.5;Image.fromarray((np.array(c,'f')*(1+b*k*4)).clip(0,255).astype('uint8')).save(f,quality=92)
    M[n]=mat(n,tex=n,nor=0,rough=.95)
grain('spK',(134,92,48));grain('spS',(186,38,14));grain('spF',(46,38,32),.5);grain('spN',(70,104,44),.4)
D0=(1.95,2.83,0,2.1)
W=shell(RX,RY,RZ,'wal','flo',{'s':[D0]},.55,.8,plinth=False);rmo('ceil','kr');n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
for k,L in((n,RX),(s,RX),(w,RY),(e,RY)):k.box(-L-.08,L+.08,-.14,.07,RZ,RZ+.09,'capm','cap',.014,seg=3)
def dado(k,a0,a1,h=.62):quad([k.p(a0,.006,0),k.p(a1,.006,0),k.p(a1,.006,h),k.p(a0,.006,h)],'brk','bq',.8,c0);k.box(a0,a1,0,.03,h,h+.045,'capm','bc',.008,seg=3)
dado(n,-RX,RX);dado(e,-RY,RY);dado(w,-RY,RY);dado(s,-RX,D0[0]-.076);dado(s,D0[1]+.076,RX)
door(*D0[:2],2.1,RY,m='wd',hall='capm');rmo('hall');disc('gr2',0,0,-.02,13.5,'flo',.55,40)
def awning(k,a0,a1,z0,z1,d,ms,front=None):
    """Полосатый навес над лавкой: у стены выше, к покупателю ниже."""
    N=round((a1-a0)/.26);st=(a1-a0)/N
    for i in range(N):
        a=a0+i*st;A,B_,C_,D_=k.p(a,.04,z1),k.p(a+st,.04,z1),k.p(a+st,d,z0),k.p(a,d,z0);P=[];F=[];n_=8
        for j in range(n_+1):
            t=j/n_
            for q in(0,1):
                x=a+q*st;P.append(k.p(x,.04+(d-.04)*t,z1+(z0-z1)*t-.05*math.sin(math.pi*t)))
        for z,q_ in((z0-.05,0),(z0-.13,.5),(z0-.16,1)):
            for q in(0,1):P.append(k.p(a+q*st,d+.004,z if q_<1 else z0-.13))
        for j in range(n_+2):b=j*2;F.append((b,b+1,b+3,b+2))
        b=(n_+2)*2;P.append(k.p(a+st/2,d+.004,z0-.185));F.append((b,b+1,len(P)-1))
        me=D.meshes.new('aw');me.from_pydata(P,[],F);o=D.objects.new('aw',me);S.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.008;q.offset=0;ap(o);fin(o,ms[i%2],'aw',uv=.9)
    for a in(a0+.03,a1-.03):k.cyl((a,d-.02,0),(a,d-.02,z0),.024,'wd',v=12)
    k.cyl((a0,d-.02,z0-.02),(a1,d-.02,z0-.02),.018,'wd',v=10)
def counter(k,a0,a1,d0,d1,h,m='wd'):
    k.box(a0,a1,d0,d1-.02,0,h-.04,m,'ct',.006);k.box(a0-.03,a1+.03,d0-.01,d1+.02,h-.04,h,'wd','ctt',.010,seg=3);nn=max(2,round((a1-a0)/.42));st=(a1-a0)/nn
    for i in range(nn):
        a=a0+i*st
        for q in((a+.03,a+st-.03,.08,.10),(a+.03,a+st-.03,h-.12,h-.10),(a+.03,a+.05,.10,h-.12),(a+st-.05,a+st-.03,.10,h-.12)):k.box(q[0],q[1],d1-.02,d1-.008,q[2],q[3],'wd','cm',.003)
def sign(n_,k,a,z,wd,h,d=.05):k.box(a-wd/2-.03,a+wd/2+.03,.0,d,z-h/2-.03,z+h/2+.03,'wd','sg',.008);paper(n_,k.p(a,d+.0015,z),wd,h,tuple(x-y for x,y in zip(k.p(0,1,0),k.p(0,0,0))))
# --- пряности, северная стена
NA=(-1.75,.75);awning(n,NA[0],NA[1],2.05,2.52,1.05,('sG','sC'));counter(n,NA[0]+.12,NA[1]-.12,.30,.86,.80)
def heap(n_,p,r,h,m,seed):
    q=random.Random(seed);N=36;K=9;P=[];F=[]
    for j in range(K+1):
        t=j/K
        for i in range(N):a=2*math.pi*i/N;z=h*(1-t)**1.15;R=r*t*(1+.02*math.sin(3*a+seed));P.append((p[0]+R*math.cos(a),p[1]+R*math.sin(a),p[2]+z+q.uniform(-.0015,.0015)))
    for j in range(K):
        for i in range(N):F.append((j*N+i,(j+1)*N+i,(j+1)*N+(i+1)%N,j*N+(i+1)%N))
    me=D.meshes.new(n_);me.from_pydata(P,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0025);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=D.objects.new(n_,me);S.collection.objects.link(o);return fin(o,m,n_,smooth=True,uv=4)
SX=[NA[0]+.42+i*.40 for i in range(4)]
for i,m in enumerate(('spK','spS','spF','spN')):
    p=n.p(SX[i],.50,.80);L=[lathe('bw',[(0,0),(.075,0),(.08,.006),(.135,.055),(.160,.100),(.168,.100),(.166,.108),(.150,.106),(.128,.066),(0,.05)],p,'clay',40),heap('hp',(p[0],p[1],p[2]+.085),.152,.125,m,i)];join(L,'sp%d'%(i+1),p,'d');paper('sl%d'%(i+1),n.p(SX[i],.885,.695),.27,.10,(0,-1,0))
JX=NA[1]-.38;TP=n.p(JX,.52,.80);lathe('tray',[(0,0),(.17,0),(.185,.010),(.200,.030),(.206,.030),(.204,.036),(.192,.034),(.178,.014),(0,.012)],TP,'brass',52)
def wedge(n_,q,m,seed):
    r=random.Random(seed);NA_=12;K=6;P=[];F=[];g=.05
    for j_ in range(K+1):
        t=j_/K
        for i_ in range(NA_+1):
            u=i_/NA_;a=q*math.pi/2+g+u*(math.pi/2-2*g);R=.018+.145*t;h=.062*(math.sin(math.pi*min(1,max(0,u)))**.55)*(math.sin(math.pi*(.12+.88*t))**.7)+r.uniform(-.001,.001);P.append((TP[0]+R*math.cos(a),TP[1]+R*math.sin(a),TP[2]+.013+max(0,h)))
    for j_ in range(K):
        for i_ in range(NA_):a=j_*(NA_+1)+i_;F.append((a,a+NA_+1,a+NA_+2,a+1))
    me=D.meshes.new(n_);me.from_pydata(P,[],F);o=D.objects.new(n_,me);S.collection.objects.link(o);o=fin(o,m,n_,smooth=True,uv=4)
    if me.polygons[0].normal.z<0:me.flip_normals()
    join([o],n_,(TP[0],TP[1],TP[2]+.013),'d')
for q in range(4):
    for i,m in enumerate(('spK','spS','spF','spN')):wedge('ml%d%d'%(q+1,i+1),q,m,q*4+i)
sign('sgN',n,-.5,1.62,1.30,.34);
for i,(m,sc) in enumerate((('brass_vase_02',.8),('jug_01',1.0),('brass_pot_02',.9))):mdl(m,n.p(-1.35+i*.85,.42,.0) if False else n.p(-1.45+i*.40,.17,.80) if False else n.p(NA[1]+.28+i*.30,.30,0),i*50,sc*1.1,'dec',dec=.35)
# --- медь, восточная стена
EA=(-.05,1.95);awning(e,EA[0],EA[1],2.02,2.46,1.0,('sB','sC'));counter(e,EA[0]+.10,EA[1]-.10,.28,.80,.80);sign('sgE',e,.95,1.62,1.10,.34)
for i,(m,sc,d) in enumerate((('brass_vase_01',.60,.4),('brass_goblets',.95,.45),('brass_diya_lantern',1.0,.4),('brass_vase_03',.62,.4))):mdl(m,e.p(.28+i*.27,.44,.80),i*40,sc,'br%d'%i,dec=d)
o=mdl('jug_01',e.p(1.52,.52,.80),200,1.0,'gdE');slim(o,.45);k_=mdl('brass_vase_04',e.p(1.68,.36,.80),0,.55,'br9',dec=.4);join([o],'gd1',e.p(1.52,.52,.80),'d')
# --- фрукты, западная стена
WA=(-.95,1.15);awning(w,WA[0],WA[1],2.02,2.46,1.0,('sR','sC'));counter(w,WA[0]+.10,WA[1]-.10,.28,.84,.72);sign('sgW',w,.10,1.62,1.10,.34)
def heapf(m,sc,a0,d0,nx,ny,st,z,dc,seed):
    q=random.Random(seed);nn=[x['name'] for x in JJ.load(open(B+f'm/{m}/{m}.gltf'))['nodes'] if 'mesh' in x][:1];b0=mdl(m,(0,0,-9),0,sc,'fsrc',only=nn);slim(b0,dc)
    for lv in range(3):
        for i in range(nx-lv):
            for j in range(ny-lv):cp(b0,w.p(a0+(i+lv/2)*st+q.uniform(-.006,.006),d0+(j+lv/2)*st+q.uniform(-.006,.006),z+lv*st*.72),q.uniform(0,360),1,'fru')
    D.objects.remove(b0)
def tray(a0,a1,d0,d1,z,h=.07):
    w.box(a0,a1,d0,d1,z,z+.012,'wd','tr',.002)
    for q in((a0,a1,d0,d0+.014),(a0,a1,d1-.014,d1),(a0,a0+.014,d0,d1),(a1-.014,a1,d0,d1)):w.box(*q,z,z+h,'wd','tr',.003)
for i,(m,sc,nx,st,dc) in enumerate((('food_pomegranate_01',1.0,4,.112,.028),('food_apple_01',1.0,5,.088,.028),('food_lime_01',1.0,6,.068,.028))):
    a0=-.78+i*.50;tray(a0,a0+.47,.33,.80,.72);heapf(m,sc,a0+.075-(.018*(i>0))-(.01*(i>1)),.33+.065-(.012*(i>0))-(.01*(i>1)),nx,nx,st,.734,dc,i)
o=one('bananas','bananas_bunch',w.p(.88,.55,.72),60,1.15,'gdW');slim(o,.35);join([o],'gd2',w.p(.90,.55,.72),'d')
# --- ткани, южная стена
SA=(-1.55,.75);awning(s,SA[0],SA[1],2.02,2.46,.98,('sV','sC'));counter(s,SA[0]+.10,SA[1]-.10,.28,.78,.72);sign('sgS',s,-.40,1.62,1.10,.34)
ms=['sR','sG','sB','sC','sV'];random.seed(6)
for j in range(3):
    z=.72
    for i in range(4 if j<2 else 3):h=random.uniform(.055,.075);a=-1.38+j*.44;s.box(a+random.uniform(-.01,.01),a+.38+random.uniform(-.01,.01),.33,.72,z,z+h,ms[(i+j*2)%5],'cl',.018,seg=3);z+=h+.002
for i in range(5):r=.055;x=.20+i*.0;s.cyl((-.02+.0,.36,.72+.056) if False else (SA[0]+.10+i*.02,.12,.0) if False else (.90+i*.13,.12+.03*(i%2),.0),(.93+i*.13,.06,1.25+.1*(i%3)),.052,ms[i],v=20)
L=[s.cyl((.02,.55,.778),(.50,.55,.778),.056,'sG',v=26),s.cyl((.015,.55,.778),(.505,.55,.778),.012,'wd',v=12)];join(L,'gd3',s.p(.26,.55,.72),'d')
# --- столик с запиской и книгой
mdl('round_wooden_table_01',(-.15,-.05,0),0,.62,'rtab',dec=.5);o=D.objects['rtab'];TZ=bb(o)[1][2];print('столик',TZ,bb(o));paper('note1',(-.02,-.14,TZ+.0015),.21,.16,(0,.0001,1) if False else (0,-.0001,1))
o=mdl('book_encyclopedia_set_01',(0,0,0),0,1.0,'gdB',only=['book_encyclopedia_set_01_book02']);a,b=bb(o);c=V([(p+q)/2 for p,q in zip(a,b)]);o.data.transform(Matrix.Rotation(math.radians(20),4,'Z')@Matrix.Rotation(math.radians(90),4,'Y')@Matrix.Translation(-c));a,b=bb(o);o.data.transform(Matrix.Translation((-.33,.02,TZ+.001-a[2])));join([o],'gd0',(-.33,.02,TZ),'d')
# --- сундук торговца на ковре
CX,CY=2.35,-1.02
quad([(CX-.62,CY-.52,.008),(CX+.72,CY-.52,.008),(CX+.72,CY+.52,.008),(CX-.62,CY+.52,.008)],'sR','rg',.8,(0,0,1));quad([(CX-.54,CY-.44,.010),(CX+.64,CY-.44,.010),(CX+.64,CY+.44,.010),(CX-.54,CY+.44,.010)],'sB','rg',.8,(0,0,1))
Q=parts('treasure_chest',(CX+.22,CY,.012),-90,.80,{'chL':(['treasure_chest_lid','treasure_chest_lock'],lambda a,b:(b[0]-.02,(a[1]+b[1])/2,a[2]))},'chest')
for o in(Q[None],Q['chL']):slim(o,.16)
key('keyG','gold',(.7,-.6,1.1),1);paper('sgC',e.p(CY,.0015+.05,1.45),.62,.26,(-1,0,0));e.box(CY-.34,CY+.34,0,.05,1.29,1.61,'wd','sg',.008)
o=sack('purse',.7,-1.0,1.1,.13,.11,.12,'sV','brass',seed=3);join(o,'purse',(.7,-1.0,1.1),'d')
# балки и полотна над рядами
for x in(-2.4,-.8,.8,2.4):cyl((x,-RY-.1,RZ-.10),(x,RY+.1,RZ-.10),.055,'wd',v=14)
for i,(x,y0,y1,m) in enumerate(((-1.6,-2.0,.1,'sC'),(0,-.6,1.6,'sR'),(1.6,-2.1,.2,'sG'),(-1.55,.6,2.3,'sB'),(1.6,.8,2.4,'sC'))):cloth('sail',(x-.80,y0,RZ-.05),(x+.80,y0,RZ-.05),(x+.80,y1,RZ-.05),(x-.80,y1,RZ-.05),m,.20,10,10,.008)
for x,y in((-.8,-1.1),(.8,.9)):
    cyl((x,y,2.42),(x,y,RZ-.1),.005,'blk',v=6);mdl('wooden_lantern_01',(x,y,1.93),20,.9,'wlan',dec=.5);light('POINT','wl',(x,y,1.86),7,(1,.75,.48),shadow_soft_size=.08)
# бочка, корзины, кувшины
sack('sk',-2.86,-2.38,0,.46,.42,.58,'sC','rope',seed=9);mdl('wicker_basket_02',(-2.2,-2.45,0),20,1.1,'bk2',dec=.3);mdl('brass_pot_01',(2.95,2.45,0),0,1.2,'pt1');slim(mdl('antique_ceramic_vase_01',(-2.95,2.4,0),0,1.5,'avas'),.5)
mdl('sweet_potato',(-2.2,-2.45,.10),0,1.2,'swp',dec=.4)
for i in range(4):z_=sack('sk',-2.95+.0*i,-1.55 if i==0 else -9,0,.42,.38,.52,'sC','rope',seed=i) if i==0 else None
SD=sundir('kloofendal_48d_partly_cloudy_puresky',.62,.24);world('kloofendal_48d_partly_cloudy_puresky',0,1.5);sun((-.42,.50,-.95),7.5,(1,.88,.70))
light('AREA','fill',(0,0,2.6),18,(1,.93,.84),size=2.5)
finish('k14.blend')
