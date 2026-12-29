# Дворец: арки с изразцами, колонны, зеркала на подставках, плиты с буквами, доска семьи, сундук
exec(open(__import__('os').environ['ROOM']+'/kit12.py').read())
RX,RY,RZ=3.4,2.9,3.9;random.seed(15)
C_=dict(em=(14,92,80),nv=(20,44,92),go=(196,150,78),cr=(232,224,206),tq=(38,132,134),bu=(122,28,38))
def pat(fn,W,H,g):
    if os.path.exists(B+'t/'+fn):return
    y,x=np.mgrid[0:H,0:W].astype(float);o=np.ones((H,W,3))*np.array(C_['cr'],float);g(o,x,y);n=np.random.default_rng(3).normal(1,.018,(H,W,1));Image.fromarray(np.clip(o*n,0,255).astype('uint8')).save(B+'t/'+fn,quality=93)
def st8(x,y,s,ox=0,oy=0):u=(x/s+ox)%1-.5;v=(y/s+oy)%1-.5;a=np.maximum(abs(u),abs(v));d=(abs(u)+abs(v))/1.41421;return np.minimum(a,d),np.maximum(a,d)
def zl(o,x,y):
    st,mx=st8(x,y,256.);o[:]=C_['em']
    for t,c in((.40,'go'),(.385,'nv'),(.30,'go'),(.288,'cr'),(.20,'tq'),(.12,'go'),(.105,'nv')):o[st<t]=C_[c]
    s2,_=st8(x,y,256.,.5,.5)
    for t,c in((.19,'go'),(.178,'cr'),(.11,'bu'),(.05,'go')):o[s2<t]=C_[c]
def cf(o,x,y):
    st,mx=st8(x,y,512.);o[:]=(96,58,36)
    for t,c in((.44,'go'),(.43,'nv'),(.34,'go'),(.33,'em'),(.22,'go'),(.21,'cr'),(.12,'go'),(.11,'bu')):o[st<t]=C_[c]
pat('pzel.jpg',1024,1024,zl);pat('pcof.jpg',1024,1024,cf)
once('marble_01_diff.jpg','pmar.jpg',(226,220,208),.08,.5);once('marble_01_diff.jpg','pmar2.jpg',(20,70,66),.05,.8);once('painted_plaster_wall_diff.jpg','pwl.jpg',(232,222,202),.05,.3);once('walnut_veneer_diff.jpg','pwd.jpg',(92,54,34),.2,.9)
viewmat('garden_nook_r',.30,.62,.26,.56);ledm()
M.update(flo=mat('flo',tex='pmar',nor='marble_01',rough=.22),emr=mat('emr',tex='pmar2',nor=0,rough=.25),wal=mat('walm',tex='pwl',nor='painted_plaster_wall',rough=.9),zel=mat('zel',tex='pzel',nor=0,rough=.25),cof=mat('cof',tex='pcof',nor=0,rough=.6),gold=mat('gold2',(.72,.50,.22),.28,1),mar=mat('mar',tex='pmar',nor=0,rough=.25),wd=mat('wd',tex='pwd',nor='walnut_veneer',rough=.4),mir=mat('mir',(.90,.92,.93),.03,1),navy=mat('navy',(.02,.07,.15),.5),sR=mat('sR',(.30,.025,.04),.8),blk=mat('blk',(.02,.022,.024),.45),plq=mat('plq',(.03,.20,.17),.4))
D0=(1.95,2.83,0,2.12);WN=((-1.75,-.65,2.05,3.45),(.35,1.45,2.05,3.45))
W=shell(RX,RY,RZ,'wal','flo',{'w':list(WN),'s':[D0]},.5,.8,plinth=False);rmo('ceil');n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
quad([(-RX,-RY,RZ),(-RX,RY,RZ),(RX,RY,RZ),(RX,-RY,RZ)],'cof','ceil',.72,c0)
for k,L in((n,RX),(s,RX),(w,RY),(e,RY)):
    k.box(-L,L,0,.09,RZ-.16,RZ,'gold','kr',.03,seg=3);k.box(-L,L,0,.05,RZ-.24,RZ-.16,'mar','kr',.012,seg=3)
def dado(k,a0,a1,h=1.0):
    quad([k.p(a0,.006,.12),k.p(a1,.006,.12),k.p(a1,.006,h),k.p(a0,.006,h)],'zel','bq',.8,c0);k.box(a0,a1,0,.035,h,h+.05,'gold','bc',.010,seg=3);k.box(a0,a1,0,.03,0,.12,'emr','bs',.006)
dado(n,-RX,RX);dado(e,-RY,RY);dado(w,-RY,RY);dado(s,-RX,D0[0]-.09);dado(s,D0[1]+.09,RX)
door(*D0[:2],2.12,RY,m='wd',hall='emr')
for a in WN:window(w,*a,mul=1,sill=.12);view(w,a[0]-1.2,a[1]+1.2,a[2]-1.0,a[3]+1.0)
for a in WN:
    for i in range(1,8):x=a[0]+(a[1]-a[0])*i/8;w.box(x-.006,x+.006,-.05,-.035,a[2]+.05,a[3]-.05,'gold','lat',0)
    for i in range(1,10):z=a[2]+(a[3]-a[2])*i/10;w.box(a[0]+.05,a[1]-.05,-.052,-.037,z-.006,z+.006,'gold','lat',0)
def archpts(a,wd,z0,zs,N=22,pt=.10,hs=.16):
    """Стрельчатая подковообразная арка: точки слева направо."""
    R=wd/2;P=[(a-R*.90,z0),(a-R*.90,zs-R*.42)]
    for i in range(N+1):
        t=math.pi+.42-(math.pi+.84)*i/N;x=a+R*math.cos(t);z=zs+R*math.sin(t);z+=pt*max(0,math.sin(t))**6;P.append((x,z))
    return P+[(a+R*.90,zs-R*.42),(a+R*.90,z0)]
def tubeline(k,P,d,r,m,n_='ar'):
    c=D.curves.new('ar','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=2;q=c.splines.new('POLY');q.points.add(len(P)-1)
    for a,b in zip(q.points,P):a.co=(*k.p(b[0],d,b[1]),1)
    t=D.objects.new('ar',c);S.collection.objects.link(t);C.view_layer.update();me=D.meshes.new_from_object(t.evaluated_get(C.evaluated_depsgraph_get()));D.objects.remove(t);t=D.objects.new(n_,me);S.collection.objects.link(t);return fin(t,m,n_,smooth=True)
def niche(k,a,wd,z0,zs,m):
    P=archpts(a,wd,z0,zs);me=D.meshes.new('ni');me.from_pydata([k.p(x,.012,z) for x,z in P],[],[tuple(range(len(P)))]);o=D.objects.new('ni',me);S.collection.objects.link(o);fin(o,m,'ni',uv=1.0)
    if me.polygons[0].normal.dot(V(k.p(a,1,1))-V(k.p(a,0,1)))<0:me.flip_normals()
    for r,off,mm in((.026,1.0,'gold'),(.040,1.13,'mar'),(.016,1.26,'gold')):tubeline(k,[(a+(x-a)*off,z if z<=z0 else zs+(z-zs)*(1+(off-1)*.9) if z>zs else z) for x,z in P],.02,r,mm)
MX=(-1.45,0,1.45);MY=1.72;MZ=1.39;PZ=1.93
for i,x in enumerate(MX):niche(n,x,1.02,1.05,1.95,'zel');n.box(x-.34,x+.34,.012,.05,PZ-.15,PZ+.15,'gold','pf',.008);paper('pq%d'%(i+1),n.p(x,.0515,PZ),.62,.24,(0,-1,0))
e.box(MY-.34,MY+.34,.0,.05,PZ-.15,PZ+.15,'gold','pf',.008);paper('pq4',e.p(MY,.0515,PZ),.62,.24,(-1,0,0));niche(e,MY,1.02,1.05,1.95,'zel') if False else None
n.box(-1.35,1.35,.0,.05,2.80,3.22,'gold','rf',.012);paper('rdl',n.p(0,.0515,3.01),2.60,.34,(0,-1,0))
# колонны
def column(x,y,h=2.95,r=.105):
    box(x-.17,x+.17,y-.17,y+.17,0,.16,'mar','cb',.010,seg=3);lathe('col',[(r*1.45,0),(r*1.45,.035),(r*1.2,.05),(r*1.32,.075),(r*1.28,.10),(r,.12),(r*.98,h*.5),(r*.90,h-.30),(r*1.05,h-.29),(r*1.05,h-.265),(r*.92,h-.255),(r*1.0,h-.20),(r*1.55,h-.05),(r*1.6,h-.03)],(x,y,.16),'emr',30);lathe('col',[(r*1.06,-.012),(r*1.12,0),(r*1.06,.018)],(x,y,.16+h-.28),'gold',30);lathe('col',[(r*1.30,0),(r*1.35,.012),(r*1.30,.026)],(x,y,.225),'gold',30);box(x-.19,x+.19,y-.19,y+.19,.13+h,.13+h+.12,'gold','cp',.012,seg=3);box(x-.15,x+.15,y-.15,y+.15,.25+h,RZ-.02,'mar','cp',.01)
for x,y in((-2.62,2.42),(2.62,2.42),(-2.62,-2.35),(1.42,-2.45)):column(x,y)
# светильник, зеркала
lathe('lps',[(0,0),(.17,0),(.17,.03),(.06,.06),(.035,.12),(.035,.92),(.07,.98),(.12,1.0),(.12,1.02),(0,1.02)],(-2.95,MY,0),'gold',34);join_=[cyl((-3.06,MY,MZ),(-2.82,MY,MZ),.085,'emr',v=30),cyl((-2.83,MY,MZ),(-2.79,MY,MZ),.095,'gold',v=30),cyl((-2.789,MY,MZ),(-2.785,MY,MZ),.078,'led',v=30),cyl((-2.95,MY,1.0),(-2.95,MY,MZ-.07),.016,'gold',v=12)]
for i,x in enumerate(MX):
    lathe('mst',[(0,0),(.16,0),(.165,.02),(.14,.04),(.05,.07),(.032,.12),(.030,.78),(.05,.82),(.09,.84),(.09,.86),(0,.86)],(x,MY,0),'gold',34);z0=.87
    N=40;R1,R2=.235,.315;L=[cyl((x,MY,z0-.01),(x,MY,z0+.18),.014,'gold',v=12)]
    for sy in(-1,1):
        P=[(x+R1*math.cos(2*math.pi*j/N),MY+sy*.012,z0+.52+R2*math.sin(2*math.pi*j/N)) for j in range(N)];me=D.meshes.new('mf');me.from_pydata(P,[],[tuple(range(N))]);o=D.objects.new('mf',me);S.collection.objects.link(o);fin(o,'mir','mf')
        if me.polygons[0].normal.y*sy<0:me.flip_normals()
        L.append(o)
    bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.085,major_segments=48,minor_segments=10,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((x,MY,z0+.52))@Matrix.Diagonal((R1+.01,.24,R2+.01,1))@Matrix.Rotation(math.pi/2,4,'X'));L.append(fin(t,'gold','mfr',smooth=True));join(L,'mi%d'%(i+1),(x,MY,z0),'d')
# пол из шестнадцати плит с буквами
GX,GY,G=-.10,-.55,.47
box(GX-2*G-.09,GX+2*G+.09,GY-2*G-.09,GY+2*G+.09,-.01,.010,'gold','gb',.004);box(GX-2*G-.055,GX+2*G+.055,GY-2*G-.055,GY+2*G+.055,0,.014,'emr','gb2',.003)
for r in range(4):
    for c in range(4):x=GX+(c-1.5)*G;y=GY+(1.5-r)*G;box(x-G/2+.012,x+G/2-.012,y-G/2+.012,y+G/2-.012,.010,.022,'mar','gt',.004);paper('ft%d'%(r*4+c+1),(x,y,.0232),G-.07,G-.07,(0,-.0001,1))
# доска семьи на западной стене
TY_=-.15;w.box(TY_-.95,TY_+.95,.0,.05,1.10,1.96,'gold','tf',.012,seg=3);w.box(TY_-.90,TY_+.90,.05,.054,1.15,1.91,'plq','tfi',.001);paper('tre',w.p(TY_,.0552,1.53),1.76,.72,(1,0,0))
# пюпитр с запиской
LX,LY=-1.75,-1.75
lathe('lec',[(0,0),(.20,0),(.205,.03),(.15,.06),(.05,.10),(.04,.16),(.038,.80),(.07,.86),(0,.86)],(LX,LY,0),'wd',34);z_=box(-.24,.24,-.17,.17,0,.025,'wd','lt',.006);T_=Matrix.Translation((LX,LY,.93))@Matrix.Rotation(math.radians(40),4,'Z')@Matrix.Rotation(math.radians(24),4,'X') if False else Matrix.Translation((LX,LY,.93))@Matrix.Rotation(math.radians(135),4,'Z')@Matrix.Rotation(math.radians(24),4,'X');z_.data.transform(T_);q_=box(-.24,.24,-.17,-.155,.025,.05,'wd','lt',.003);q_.data.transform(T_);p_=T_@V((0,.01,.0265));nr=T_.to_3x3()@V((0,0,1));paper('note1',p_,.24,.18,nr)
# сундук на возвышении у восточной стены, ковёр, вазы, диван
CX,CY=2.86,-.55;box(CX-.52,RX,CY-.72,CY+.72,0,.10,'mar','da',.010);box(CX-.50,RX-.05,CY-.70,CY+.70,.10,.104,'sR','da2',.002);box(CX-.505,RX-.05,CY-.705,CY-.67,.1035,.106,'gold','da3',0);box(CX-.505,RX-.05,CY+.67,CY+.705,.1035,.106,'gold','da3',0)
Q=parts('treasure_chest',(CX,CY,.106),-90,.86,{'chL':(['treasure_chest_lid','treasure_chest_lock'],lambda a,b:(b[0]-.02,(a[1]+b[1])/2,a[2]))},'chest')
for o in(Q[None],Q['chL']):slim(o,.16)
key('keyG','gold',(.7,-.6,1.1),1)
for x,y,m,sc in((2.95,.55,'antique_ceramic_vase_01',1.7),(2.95,-1.65,'antique_ceramic_vase_01',1.7)):slim(mdl(m,(x,y,0),0,sc,'avas'),.5)
s.box(-1.55,.75,.05,.62,0,.24,'wd','so',.012)
for i in range(3):
    for z in cushion('cs%d'%i,s.p(-1.17+i*.76,.35,.31),.75,.56,.10,'sR',0,0,i,.06):z['dyn']=''
for i,m in enumerate(('navy','plq','navy','plq')):
    for z in cushion('cb%d'%i,s.p(-1.25+i*.58,.17,.55),.46,.40,.16,m,72,180,i+5):z['dyn']=''
mdl('potted_plant_02',(-2.9,.95,0),40,1.05,'plant',dec=.11)
o=mdl('Chandelier_03',(-.1,-.3,2.62),0,1.1,'chand',dec=.45);a,b=bb(o);print('люстра',a,b);cyl((-.1,-.3,b[2]-.02),(-.1,-.3,RZ),.012,'gold',v=10)
for i in range(6):a=i*math.pi/3;light('POINT','ch',(-.1+.42*math.cos(a),-.3+.42*math.sin(a),3.0),9,(1,.80,.55),shadow_soft_size=.05)
light('AREA','top',(-.1,-.3,2.5),26,(1,.86,.66),shape='DISK',size=1.2)
for x in(-2.02,2.02):mdl('brass_diya_lantern',n.p(x,.16,1.9),0,1.5,'dl',dec=.4);light('POINT','dl',n.p(x,.22,2.0),7,(1,.76,.48),shadow_soft_size=.05)
light('AREA','rdl',n.p(0,.75,3.45),12,(1,.88,.70),shape='RECTANGLE',size=2.6,size_y=.12);light('AREA','eas',(1.6,.3,3.4),22,(1,.90,.78),size=1.0)
world('garden_nook_r',0,1.6);sun((1,.12,-.80),9,(1,.88,.70))
for a in WN:skylight(w,a[0]+.05,a[1]-.05,a[2]+.05,a[3]-.05,55)
light('AREA','hall',(2.39,-RY-1.2,2.4),26,(1,.95,.88),size=.8)
finish('k15.blend')
