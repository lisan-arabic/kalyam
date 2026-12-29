# Лагерь ночью: палатка, костёр, стол с картой, вещи на ковре, карта звёзд
exec(open(__import__('os').environ['ROOM']+'/kit12.py').read())
RX,RY=3.3,2.9;random.seed(13);JJ=__import__('json')
once('sandy_gravel_02_diff.jpg','csand.jpg',(176,132,92),.25,.9);once('oak_veneer_01_diff.jpg','coak.jpg',(140,98,62),.1,.7);once('hessian_230_diff.jpg','ctent.jpg',(196,178,138),.05,.6);once('hessian_230_diff.jpg','ctent2.jpg',(30,82,74),.05,.6);once('hessian_230_diff.jpg','crug.jpg',(122,30,34),.05,.7)
dome('rogland_clear_night',v1=.58,mul=1.35);ledm()
# языки огня: переход от белого к красному
g=np.zeros((256,64,3),'f');t=np.linspace(1,0,256)[:,None,None]
for c,(a,b,d) in enumerate(((1,1,.86),(.93,.60,.16),(.62,.14,.02))):g[...,c]=(np.where(t<.45,a+(b-a)*(t/.45),b+(d-b)*((t-.45)/.55)))[...,0]
Image.fromarray((np.clip(g,0,1)**.8*255).astype('uint8')).save(B+'t/cfire.jpg',quality=95)
M.update(sand=mat('sand',tex='csand',nor='sandy_gravel_02',rough=.95),wd=mat('wd',tex='coak',nor='oak_veneer_01',rough=.7),tnt=mat('tnt',tex='ctent',nor='hessian_230',rough=.95),tn2=mat('tn2',tex='ctent2',nor='hessian_230',rough=.95),rug=mat('rugc',tex='crug',nor='hessian_230',rough=.95),blk=mat('blk',(.02,.022,.024),.45),rope=mat('rope',(.42,.33,.20),.9),stl=mat('stl',(.40,.42,.43),.4,1),emb=mat('emb',(.05,.012,.004),.9,em=((1,.22,.03),1.2)),fire=mat('fire',tex='cfire',nor=0),ivo=mat('ivo',(.80,.76,.64),.6),navy=mat('navy',(.02,.07,.15),.5))
M['fire'].name='globe_fire'
def seam(o,face):return o
quad([(-RX-.2,-RY-.2,0),(RX+.2,-RY-.2,0),(RX+.2,RY+.2,0),(-RX-.2,RY+.2,0)],'sand','floor',.5,(0,0,1));disc('gr2',0,0,-.02,13.5,'sand',.35,40)
# ограда: столбы и две жерди, у ворот столбы выше
def post(x,y,h,r=.05):
    cyl((x,y,-.02),(x,y,h),r,'wd',v=14,r2=r*.86);cyl((x,y,h-.001),(x,y,h+.03),r*.86,'wd',v=14,r2=r*.35)
def rail(a,b,z,seed):
    r=random.Random(seed);cyl((a[0],a[1],z+r.uniform(-.03,.03)),(b[0],b[1],z+r.uniform(-.03,.03)),.034,'wd',v=10)
D0=(1.95,2.83);S1=[-RX,-2.0,-.7,.6,1.88]
for i,x in enumerate(S1):post(x,-RY,1.15 if x<1.8 else 2.15,.05 if x<1.8 else .07)
post(2.90,-RY,2.15,.07);post(RX,-RY,1.15)
for i in range(len(S1)-1):
    for z in(.45,.92):rail((S1[i],-RY),(S1[i+1],-RY),z,i*7+int(z*10))
for z in(.45,.92):rail((2.90,-RY),(RX,-RY),z,3)
for k,xs in((RY,(-RX,-1.98,-.66,.66,1.98,RX)),):
    for i,x in enumerate(xs):
        post(x,k,1.15)
        if i:
            for z in(.45,.92):rail((xs[i-1],k),(x,k),z,40+i*3+int(z*10))
for X in(-RX,RX):
    ys=(-RY,-1.45,0,1.45,RY)
    for i,y in enumerate(ys):
        if 0<i<4:post(X,y,1.15)
        if i:
            for z in(.45,.92):rail((X,ys[i-1]),(X,y),z,80+i*3+int(z*10)+int(X))
# ворота
cyl((1.80,-RY,2.02),(2.98,-RY,2.02),.055,'wd',v=12)
L=[]
for i in range(6):a=1.965+i*.142;L.append(box(a,a+.134,-RY-.015,-RY+.015,.06,1.72+.05*math.sin(i*1.9),'wd','leaf',.004))
for z in(.32,1.42):L.append(box(1.97,2.81,-RY+.015,-RY+.045,z,z+.10,'wd','leaf',.004))
d_=box(-.06,.06,-RY+.0155,-RY+.040,-.62,.62,'wd','leaf',.003);d_.data.transform(Matrix.Translation((2.39,0,.92))@Matrix.Rotation(.64,4,'Y'));L.append(d_)
L+=[box(1.99,2.05,-RY+.045,-RY+.055,.86,1.06,'blk','pl',.003),cyl((2.02,-RY+.05,1.0),(2.02,-RY+.10,1.0),.010,'blk'),cyl((2.02,-RY+.095,1.0),(2.13,-RY+.095,1.0),.010,'blk')]
join(L,'door',(2.82,-RY,0),'d')
# палатка в северо-западном углу, вход к костру
TX,TY,RW,TLN,HH=-1.95,1.55,1.05,1.05,1.95;TR=math.radians(52)
def tp(a,b,z):return (TX+a*math.cos(TR)-b*math.sin(TR),TY+a*math.sin(TR)+b*math.cos(TR),z)
def cloth(n,A,B_,C_,D_,m,sag=.06,NU=12,NV=10,th=.012):
    """Полотно между четырьмя точками, слегка провисает."""
    P=[];F=[];A,B_,C_,D_=map(V,(A,B_,C_,D_));nn=(B_-A).cross(D_-A).normalized()
    for j in range(NV+1):
        for i in range(NU+1):
            u,v=i/NU,j/NV;p=(A*(1-u)+B_*u)*(1-v)+(D_*(1-u)+C_*u)*v;k=math.sin(math.pi*u)*math.sin(math.pi*v)*sag+.010*math.sin(9*u*math.pi)*math.sin(math.pi*v);P.append(tuple(p-nn*k))
    for j in range(NV):
        for i in range(NU):a=j*(NU+1)+i;F.append((a,a+1,a+NU+2,a+NU+1))
    me=D.meshes.new(n);me.from_pydata(P,[],F);o=D.objects.new(n,me);S.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=th;q.offset=0;ap(o);return fin(o,m,n,smooth=True,uv=.9)
def fr(b):return -TLN if b<0 else TLN
# вход смотрит в сторону -b
for sg in(-1,1):
    cloth('tent',tp(0,-TLN,HH),tp(0,TLN,HH),tp(sg*RW,TLN,.02),tp(sg*RW,-TLN,.02),'tnt',.05*(1 if sg>0 else -1))
    cloth('tflap',tp(0,-TLN-.005,HH-.02),tp(sg*.10,-TLN-.02,1.70),tp(sg*(RW+.02),-TLN-.10,.03),tp(sg*.62,-TLN-.12,.03),'tn2',.03*sg,8,8)
quad([tp(-RW,TLN,.02),tp(RW,TLN,.02),tp(0,TLN,HH),tp(0,TLN,HH)],'tnt','tback',.9,tp(0,0,.6))
cyl(tp(0,-TLN-.12,HH+.01),tp(0,TLN+.05,HH+.01),.022,'wd',v=12)
for b in(-TLN-.02,TLN-.02):
    for sg in(-1,1):cyl(tp(sg*.02,b,HH+.12),tp(sg*(RW+.04),b,-.02),.020,'wd',v=10)
for sg in(-1,1):
    for b in(-TLN,TLN):
        a=tp(sg*RW,b,.05);q=tp(sg*(RW+.28),b*1.12,0);cyl(a,q,.005,'rope',v=6);cyl((q[0],q[1],-.02),(q[0],q[1],.09),.010,'wd',v=8)
quad([tp(-.80,-.95,.012),tp(.80,-.95,.012),tp(.80,.9,.012),tp(-.80,.9,.012)],'rug','trug',.8,(0,0,1))
q=tp(.0,.10,.012);parts('wooden_military_crate',q,math.degrees(TR),.66,{'boxL':(['wooden_military_crate_lid','wooden_military_crate_latch'],lambda a,b:(q[0]-.25*math.sin(TR)*-1*-1,q[1]+.25*math.cos(TR),a[2]))},'tbox',dec=.5)
for i,(a,b) in enumerate(((-.62,.55),(.62,.55))):
    for z in cushion('cu%d'%i,tp(a,b,.10),.42,.34,.17,'tn2' if i else 'rug',0,math.degrees(TR)+8*i,i):z['dyn']=''
# костёр
FX,FY=.15,-.10
mdl('stone_fire_pit',(FX,FY,-.03),0,.72,'pit');disc('ash',FX,FY,.075,.34,'emb')
random.seed(3)
for i in range(7):
    a=i*.9;cyl((FX+.27*math.cos(a),FY+.27*math.sin(a),.08),(FX-.05*math.cos(a+.4),FY-.05*math.sin(a+.4),.34),.030,'wd',v=10,r2=.022)
def flame(x,y,z,r,h,seed):
    q=random.Random(seed);N=12;K=9;P=[];F=[];U=[];p1,p2=q.uniform(0,6),q.uniform(0,6)
    for j in range(K+1):
        t=j/K;w=r*(math.sin(math.pi*(t*.80+.13))**1.2)*(1-t*.55) if j<K else .0005;ox=r*.55*t*math.sin(t*4+p1);oy=r*.55*t*math.cos(t*3.4+p2)
        for i in range(N):a=2*math.pi*i/N;k=1+.12*math.sin(3*a+p1+t*3);P.append((x+ox+w*k*math.cos(a),y+oy+w*k*math.sin(a),z+h*t));U.append((i/N,t))
    for j in range(K):
        for i in range(N):F.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    me=D.meshes.new('fl');me.from_pydata(P,[],F);u=me.uv_layers.new(name='UVMap')
    for l in me.loops:u.data[l.index].uv=(U[l.vertex_index][0]*.8+.1,U[l.vertex_index][1]*.98+.01)
    for p in me.polygons:p.use_smooth=True
    o=D.objects.new('fl',me);S.collection.objects.link(o);me.materials.append(M['fire']);o['dyn']='';OB.append(o);o.visible_shadow=False;return o
for i,(a,b,r,h) in enumerate(((0,0,.085,.50),(.09,.05,.06,.34),(-.09,.04,.065,.38),(.03,-.09,.06,.33),(-.05,-.07,.045,.26),(.12,-.04,.04,.22),(-.13,-.02,.036,.20))):flame(FX+a,FY+b,.10,r,h,i)
mdl('tree_stump_01',(1.02,-.98,-.05),70,.40,'stump',dec=.10);mdl('folding_wooden_stool',(1.30,.42,0),130,.9,'stool',dec=.6)
paper('note1',(1.02,-.96,.186),.21,.16,(0,.0001,1))
# стол с картой и компасом у восточной ограды
PX,PY,PH=2.62,.35,.76
for d in(-.32,-.16,0,.16):box(PX+d,PX+d+.152,PY-.62,PY+.62,PH-.035,PH,'wd','tt',.005)
for sy in(-.48,.48):
    for sx in(-1,1):cyl((PX+sx*.29,PY+sy,0),(PX-sx*.26,PY+sy,PH-.03),.022,'wd',v=10)
    cyl((PX-.30,PY+sy,PH-.05),(PX+.30,PY+sy,PH-.05),.018,'wd',v=10)
cyl((PX,PY-.48,.38),(PX,PY+.48,.38),.016,'wd',v=10)
paper('mapp',(PX-.02,PY,PH+.0015),.62,.46,(-.0001,0,1));mdl('seadogs_compass',(PX-.05,PY-.43,PH),100,1.25,'comp',dec=.6);mdl('vintage_oil_lamp',(PX+.20,PY+.48,PH),0,.52,'olamp',dec=.7)
# карта звёзд на треноге
SX,SY=.75,2.42
for a,b in((-.42,-.18),(.42,-.18),(0,.30)):cyl((SX+a*.25,SY+b*.1,1.78),(SX+a,SY+b,0),.017,'wd',v=10)
z_=box(-.56,.56,-.012,.012,-.42,.42,'wd','sb',.006);T_=Matrix.Translation((SX,SY-.085,1.26))@Matrix.Rotation(-.12,4,'X');z_.data.transform(T_);paper('star',T_@V((0,-.0135,0)),1.06,.78,(T_.to_3x3()@V((0,-1,0))));box(SX-.40,SX+.40,SY-.17,SY-.09,.80,.825,'wd','sbs',.004)
# ковёр с вещами
CX,CY=-.95,-1.95
quad([(CX-1.05,CY-.52,.010),(CX+1.05,CY-.52,.010),(CX+1.05,CY+.52,.010),(CX-1.05,CY+.52,.010)],'tn2','crug',.8,(0,0,1))
for q in((CX-1.05,CX+1.05,CY-.52,CY-.46),(CX-1.05,CX+1.05,CY+.46,CY+.52),(CX-1.05,CX-.99,CY-.46,CY+.46),(CX+.99,CX+1.05,CY-.46,CY+.46)):quad([(q[0],q[2],.012),(q[1],q[2],.012),(q[1],q[3],.012),(q[0],q[3],.012)],'rug','crb',.8,(0,0,1))
IT=(('Lantern_01',1.35,20,.16),('fishermans_hat',1.0,190,.5),('brass_pot_01',.72,0,.9),('alarm_clock_01',1.7,170,.4),('binoculars',1.05,195,.35),('book_encyclopedia_set_01',1.0,0,.6),('Camera_01',1.35,190,.35),('wooden_axe',.72,0,1))
for i,(m,sc,rz,dc) in enumerate(IT):
    x=CX+.78-(i%4)*.52;y=CY-.24+(i//4)*.46
    if m=='wooden_axe':
        o=mdl(m,(0,0,0),0,sc,'ax');a,b=bb(o);o.data.transform(Matrix.Translation((x,y,.012))@Matrix.Rotation(math.radians(62),4,'Z')@Matrix.Rotation(math.radians(90),4,'X')@Matrix.Translation((-(a[0]+b[0])/2,-(a[1]+b[1])/2,-(a[2]+b[2])/2)));a,b=bb(o);o.data.transform(Matrix.Translation((0,0,.013-a[2])));join([o],'it8',(x,y,.013),'d');continue
    on={'book_encyclopedia_set_01':None}.get(m);nn=[z['name'] for z in JJ.load(open(B+f'm/{m}/{m}.gltf'))['nodes'] if 'mesh' in z]
    if m=='book_encyclopedia_set_01':print(nn);o=mdl(m,(x,y,.012),rz,sc,'it6',dec=dc,only=nn[:1])
    else:o=mdl(m,(x,y,.012),rz,sc,'it%d'%(i+1),dec=dc)
    if m=='book_encyclopedia_set_01':
        a,b=bb(o);c=V([(p+q)/2 for p,q in zip(a,b)]);o.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(math.radians(90),4,'Y')@Matrix.Translation(-c));a,b=bb(o);o.data.transform(Matrix.Translation((0,0,.013-a[2])))
    a,b=bb(o);print('вещь',i+1,m,[round(q-p,2) for p,q in zip(a,b)],len(o.data.polygons));join([o],'it%d'%(i+1),(x,y,.012),'d')
# сундучок под камнем: внутри листок
slim(mdl('boulder_01',(2.65,2.15,-.08),200,.72,'rock'),.06);slim(mdl('boulder_01',(-3.0,-1.35,-.08),60,.42,'rock2'),.03);slim(mdl('boulder_01',(3.0,-1.55,-.05),110,.30,'rock2'),.025)
parts('wooden_crate_01',(1.98,1.62,0),-38,.62,{'crL':(['wooden_crate_01_lid','wooden_crate_01_latch'],lambda a,b:(1.98+.10,1.62+.11,a[2]))},'crt');paper('note2',(1.98,1.62,.19),.24,.17,(-.62,-.78,.0001) if False else (0,-.0001,1))
key('keyG','gold',(.7,-.6,1.1),1)
random.seed(8)
for x,y,q in((-3.0,2.5,'c'),(2.2,2.6,'d'),(3.0,1.35,'a'),(1.45,-2.6,'d'),(-2.4,-2.55,'c'),(-3.05,-.6,'a'),(2.95,-2.35,'d'),(-.3,2.65,'a')):mdl('fern_02',(x,y,-.01),random.random()*360,random.uniform(.6,.9),'fern',only=['fern_02_'+q])
for i in range(26):
    x,y=random.uniform(-3.1,3.1),random.uniform(-2.7,2.7);r=random.uniform(.02,.055);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((x,y,r*.25))@Matrix.Rotation(random.random()*6,4,'Z')@Matrix.Diagonal((1,random.uniform(.6,.9),random.uniform(.45,.7),1)));fin(t,'sand','st',smooth=True,uv=3)
# фонари на столбах ворот
for x in(1.88,2.90):mdl('Lantern_01',(x,-RY+.14,1.62),0,.62,'glan',dec=.14);cyl((x,-RY,1.98),(x,-RY+.16,1.98),.008,'blk',v=8);light('POINT','gl',(x,-RY+.32,1.72),9,(1,.72,.42),shadow_soft_size=.06)
light('POINT','fire',(FX,FY,.46),95,(1,.50,.20),shadow_soft_size=.16);light('POINT','fire2',(FX,FY,.95),30,(1,.55,.25),shadow_soft_size=.25)
light('POINT','tl',tp(0,-.25,1.25),22,(1,.74,.46),shadow_soft_size=.10);light('POINT','ol',(PX+.05,PY+.42,PH+.42),16,(1,.74,.45),shadow_soft_size=.06)
light('POINT','st',(SX,SY-.75,1.75),7,(1,.80,.55),shadow_soft_size=.10);light('POINT','rg',(CX,CY+.3,1.6),14,(1,.72,.45),shadow_soft_size=.15)
world('rogland_clear_night',0,.55);sun((.35,.55,-.75),.55,(.55,.70,1))
finish('k13.blend',noshadow=())
