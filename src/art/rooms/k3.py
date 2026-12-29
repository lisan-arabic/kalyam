exec(open(__import__('os').environ['ROOM']+'/kit.py').read())
RX,RY,RZ=2.5,2.2,2.9;random.seed(11)
once('diagonal_parquet_diff.jpg','lfloor.jpg',(116,84,64),.45,1.0);once('dark_wood_diff.jpg','dwood.jpg',(92,58,42),.45,.9);once('painted_plaster_wall_diff.jpg','lwall.jpg',(196,204,196),.05,.35);once('velour_velvet_diff.jpg','cur3.jpg',(92,34,38),0,1.1,512);once('brown_leather_diff.jpg','lea.jpg',(70,52,42),.3,1.0,512)
def rug3():
    W,H=1024,680;y,x=np.mgrid[0:H,0:W].astype(float);b=np.asarray(Image.open(B+'t/denim_fabric_diff.jpg').convert('L').resize((W,H))).astype(float)/255;b=b/b.mean()
    base=np.array([104,34,36.]);lite=np.array([212,206,196.]);acc=np.array([34,62,84.]);o=np.ones((H,W,3))*base
    s=170.;u=(x-W/2)/s;v=(y-H/2)/s;u=u-np.round(u);v=v-np.round(v);r=np.hypot(u,v);th=np.arctan2(v,u);k=.30+.055*np.cos(8*th)
    o[r<k]=lite;o[r<k-.02]=acc;o[r<k-.09]=lite;o[r<k-.105]=base;o[r<.07]=lite;o[r<.055]=acc
    u2=(x-W/2)/s+.5;v2=(y-H/2)/s+.5;u2-=np.round(u2);v2-=np.round(v2);d=abs(u2)+abs(v2);o[d<.17]=lite;o[d<.145]=acc;o[d<.06]=lite
    e=np.minimum(np.minimum(x,W-x),np.minimum(y,H-y))
    for lo,hi,c in((0,76,acc),(16,22,lite),(40,58,base),(70,76,lite)):o[(e>=lo)&(e<hi)]=c
    Image.fromarray(np.clip(o*(.75+.25*b[...,None]),0,255).astype('uint8')).save(B+'t/rug3.jpg',quality=90)
rug3();viewpic('garden_nook',.20,.42,.33,.62,'view3.jpg')
D.materials.remove(M['view']);M['view']=mat('view',tex='view3',nor=0);D.materials.remove(M['cur']);M['cur']=mat('cur',tex='cur3',nor='velour_velvet',rough=.9)
M.update(lfl=mat('lfl',tex='lfloor',nor='diagonal_parquet',rough=.35),dw=mat('dw',tex='dwood',nor='dark_wood',rough=.38),lwall=mat('lwall',tex='lwall',nor='painted_plaster_wall',rough=.9),rug3=mat('rug3',tex='rug3',nor=0,rough=1),lea=mat('lea',tex='lea',nor='brown_leather',rough=.5),brass=mat('brass',(.62,.44,.22),.3,1),pot=mat('pot',(.10,.17,.19),.35),
 br=mat('br',(.42,.035,.035),.5),bb=mat('bb',(.03,.10,.36),.5),bg=mat('bg',(.03,.25,.10),.5),bw=mat('bw',(.80,.79,.75),.5),n0=mat('n0',(.13,.085,.06),.6),n1=mat('n1',(.20,.14,.10),.6),n2=mat('n2',(.09,.09,.095),.6),n3=mat('n3',(.27,.22,.17),.6),vol=mat('vol',(.05,.13,.14),.45),art3=mat('art3',tex='view',nor=0,rough=.8))
WX=(-.85,.85,.86,2.34);D0=(.32,1.2,0,2.06)
W=shell(RX,RY,RZ,'lwall','lfl',{'n':[WX],'s':[D0]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(n,*WX,mul=2,sill=.16);view(n,-3.6,3.8,-1.1,4.2);door(.32,1.2,2.06,RY,m='dw',hall='rug3')
# панели из дерева понизу
PH=.80
def wains(k,a0,a1):
    quad([k.p(a0,.008,.1),k.p(a1,.008,.1),k.p(a1,.008,PH),k.p(a0,.008,PH)],'dw','wn',1.1,c0);k.box(a0,a1,0,.030,PH,PH+.035,'dw','wc',.008);N=max(1,round((a1-a0)/.55))
    for i in range(N):
        u0=a0+(a1-a0)*i/N+.06;u1=a0+(a1-a0)*(i+1)/N-.06
        for q in((u0,u1,.19,.215),(u0,u1,PH-.10,PH-.075),(u0,u0+.025,.215,PH-.10),(u1-.025,u1,.215,PH-.10)):k.box(q[0],q[1],.006,.020,q[2],q[3],'dw','wp',.004)
wains(n,-RX,RX);wains(e,-RY,RY);wains(s,-RX,D0[0]-.076);wains(s,D0[1]+.076,RX)
# шторы
exec(_s[_s.index("def curtain("):_s.index("curtain(-.56")]);cz=RY-.11
cyl((-1.45,cz,2.52),(1.45,cz,2.52),.014,'brass')
for x in(-1.45,1.45):bpy.ops.mesh.primitive_uv_sphere_add(radius=.026,location=(x,cz,2.52),segments=20,ring_count=12);fin(C.active_object,'brass','sp',smooth=True)
for x in(-1.40,0,1.40):cyl((x,cz,2.52),(x,RY,2.52),.008,'brass')
for i,(a,b,f,p) in enumerate(((-1.42,-.80,6,.4),(.80,1.42,6,1.7))):
    o=curtain(a,b,'cur%d'%i,None,None,f,p)
    for v_ in o.data.vertices:v_.co.z=v_.co.z*1.058+.012
# --- книжный шкаф у левой стены
BY0,BY1,BD=-1.42,1.52,.32;SH=[.42,.86,1.30,1.74];TOPZ=2.18
w.box(BY0,BY1,.0,BD-.02,0,.42,'dw','bsb',.003)
for a0,a1,h in((BY0,BY0+.735,'r'),(BY0+.735,BY0+1.47,'l'),(BY0+1.47,BY0+2.205,'r'),(BY0+2.205,BY1,'l')):front(w,a0,a1,BD,.08,.415,'dw',h)
for a in(BY0,(BY0+BY1)/2-.014,BY1-.028):w.box(a,a+.028,.0,BD,.421,TOPZ-.001,'dw','bsv',.003)
for z in SH+[TOPZ]:w.box(BY0-.001,BY1+.001,.0,BD+.004,z,z+.026,'dw','bsh',.003)
w.box(BY0-.03,BY1+.03,.0,BD+.035,TOPZ+.026,TOPZ+.085,'dw','bcr',.015,seg=3);quad([w.p(BY0,.012,.42),w.p(BY1,.012,.42),w.p(BY1,.012,TOPZ),w.p(BY0,.012,TOPZ)],'dw','bbk',1.1,c0)
def bk(y,z,t,H,dp,m,nm='bk',dyn=None):
    x1=-RX+.27;x0=x1-dp;L=[box(x0,x1,y,y+t,z,z+H,m,nm,min(.004,t*.2))]
    if dyn:L.append(box(x0+.004,x1-.006,y+.003,y+t-.003,z+H-.002,z+H+.0006,'pages','bp',0));L+=[box(x1-.0005,x1+.0006,y+.002,y+t-.002,z+H*q,z+H*q+.004,'brass','bl',0) for q in(.14,.80)];return join(L,nm,(x0,y+t/2,z),'d')
    box(x0+.004,x1-.004,y+.003,y+t-.003,z+H-.002,z+H+.0005,'pages','bp',0)
    if random.random()<.55:box(x1-.0005,x1+.0006,y+.001,y+t-.001,z+H*.8,z+H*.8+.005,'brass','bl',0)
SL={}
for i,z in enumerate(SH):
    slots=[-1.16,-.62,.42,1.02];random.shuffle(slots);CC=dict(zip('rbgw',slots))
    for c,y in CC.items():SL[y,i]=c
    for lo,hi in((BY0+.034,.032),(.068,BY1-.034)):
        y=lo+random.uniform(0,.01)
        while y<hi-.05:
            tg=[q for q in slots if q>=y-.002 and q<y+.05]
            if tg:
                q=tg[0];cc=SL[q,i];bk(q,z+.0265,.050,.295,.20,'b'+cc,'b%d%s'%(i+1,cc),'d');y=q+.0515;continue
            t=random.uniform(.020,.042);nx=min([q for q in slots if q>y]+[hi])
            if y+t>nx:
                if nx-y>.014:bk(y,z+.0265,nx-y-.001,random.uniform(.2,.27),random.uniform(.15,.2),'n%d'%random.randrange(4))
                y=nx;continue
            if random.random()<.035 and nx-y>.22:y+=random.uniform(.06,.12);continue
            bk(y,z+.0265,t,random.uniform(.20,.285),random.uniform(.15,.21),'n%d'%random.randrange(4));y+=t+.0012
    paper('sh%d'%(i+1),w.p((BY0+BY1)/2,BD+.0052,z+.013),.055,.0245,(1,0,0))
# --- письменный стол
TX,TY,TH=.95,1.02,.77
box(TX-.72,TX+.72,TY-.40,TY+.40,TH-.035,TH,'dw','tt',.008,seg=3);box(TX-.60,TX+.60,TY-.30,TY+.30,TH-.001,TH+.0025,'lea','tl',.001);box(TX-.68,TX+.68,TY-.36,TY+.36,TH-.13,TH-.035,'dw','ta',.004)
for a in(TX-.65,TX+.65):
    for b in(TY-.33,TY+.33):lathe('lg',[(0,0),(.018,0),(.022,.05),(.030,.30),(.022,.34),(.034,.38),(.034,.64),(0,.64)],(a,b,0),'dw',20)
Tt=TH+.0025
paper('note1',(TX-.24,TY-.13,Tt+.0012),.20,.14,(0,-.0001,1));mdl('desk_lamp_arm_01',(TX+.42,TY+.20,TH),215,.62,'lamp',dec=.3)
for i,(mm,ww) in enumerate((('n1',.24),('vol',.22),('n3',.20))):o=box(TX+.12-ww/2,TX+.12+ww/2,TY+.08,TY+.24,Tt+i*.034,Tt+i*.034+.032,mm,'st',.004);box(TX+.12-ww/2+.004,TX+.12+ww/2+.001,TY+.082,TY+.238,Tt+i*.034+.004,Tt+i*.034+.028,'pages','sp',0)
mdl('ArmChair_01',(TX-.10,TY-.86,0),158,.92,'arm',dec=.7)
# круглый столик с лупой
QX,QY=2.10,-.86;mdl('side_table_tall_01',(QX,QY,0),0,.92,'side',dec=.6);mdl('magnifying_glass_01',(QX,QY,.70),0,.72,'loupe','d',dec=.7)
o=D.objects['loupe'];o.data.transform(Matrix.Translation(V((0,0,0))));P=o.data.vertices;o.data.transform(Matrix.Rotation(math.radians(-90),4,'X'));o.data.transform(Matrix.Rotation(math.radians(35),4,'Z'));zz=min(v.co.z for v in o.data.vertices);cx=sum(v.co.x for v in o.data.vertices)/len(o.data.vertices);cy=sum(v.co.y for v in o.data.vertices)/len(o.data.vertices);o.data.transform(Matrix.Translation(V((-cx,-cy,-zz))));o.location=(QX,QY,.7005)
# --- низкий шкаф с ящиком, на нём четыре тома
CY0,CY1,CD,CZ=-.42,.62,.46,.86;m=(CY0+CY1)/2
e.box(CY0,CY1,.0,CD+.012,CZ-.028,CZ,'dw','ct',.005);e.box(CY0,CY0+.026,0,CD,.08,CZ-.027,'dw','cs',.003);e.box(CY1-.026,CY1,0,CD,.08,CZ-.027,'dw','cs',.003);e.box(CY0+.025,CY1-.025,0,CD-.02,.081,.60,'dw','cb',.003);e.box(CY0+.025,CY1-.025,0,.012,.60,CZ-.027,'dw','ck',0)
for a in(CY0+.05,CY1-.05):
    for d in(.06,CD-.05):e.cyl((a,d,0),(a,d,.085),.018,'dw',r2=.024)
front(e,CY0+.026,m,CD,.09,.598,'dw','r');front(e,m,CY1-.026,CD,.09,.598,'dw','l')
a,b,z0,z1=CY0+.030,CY1-.030,.606,CZ-.032;L=[e.box(a,b,CD-.02,CD,z0,z1,'dw','fr',.004)]
for q in((a+.01,a+.022,.02,CD-.018),(b-.022,b-.01,.02,CD-.018),(a+.01,b-.01,.02,.032)):L.append(e.box(q[0],q[1],q[2],q[3],z0+.012,z1-.05,'dw','sd',.002))
L.append(e.box(a+.01,b-.01,.02,CD-.018,z0+.012,z0+.022,'felt','bt',0))
for y in(m-.25,m+.25):L+=[e.cyl((y,CD-.002,(z0+z1)/2),(y,CD+.018,(z0+z1)/2),.006,'brass'),e.cyl((y,CD+.014,(z0+z1)/2),(y,CD+.026,(z0+z1)/2),.013,'brass')]
join(L,'drawerB',e.p(m,CD,(z0+z1)/2),'d')
for i in range(4):
    y=m+.345-i*.23;x=RX-.20;h=.27;L=[box(x-.022,x+.022,y-.095,y+.095,CZ+.001,CZ+.001+h,'vol','v',.005),box(x-.018,x+.018,y-.090,y+.0965,CZ+.006,CZ+h-.004,'pages','vp',0)]
    for q in((y-.083,y-.079,.012,h-.012),(y+.079,y+.083,.012,h-.012),(y-.083,y+.083,.012,.016),(y-.083,y+.083,h-.016,h-.012)):L.append(box(x-.0228,x-.0215,q[0],q[1],CZ+q[2],CZ+q[3],'brass','vb',0))
    join(L,'vol%d'%(i+1),(x,y,CZ+.001),'d');paper('vt%d'%(i+1),(x-.0236,y,CZ+.14),.150,.075,(-1,0,0))
# картина над шкафом
P0=[e.box(m-.50,m+.50,0,.014,1.44,2.10,'paper','pb',0)]
for q in((m-.54,m+.54,1.40,1.45),(m-.54,m+.54,2.09,2.14),(m-.54,m-.49,1.40,2.14),(m+.49,m+.54,1.40,2.14)):e.box(q[0],q[1],0,.036,q[2],q[3],'dw','pf',.008,seg=3)
o=quad([e.p(m+.42,.0155,1.51),e.p(m-.42,.0155,1.51),e.p(m-.42,.0155,2.03),e.p(m+.42,.0155,2.03)],'art3','pa',1,c0)
for l in o.data.loops:q=o.data.vertices[l.vertex_index].co;o.data.uv_layers['UVMap'].data[l.index].uv=((m+.42-q.y)/.84,.17+(q.z-1.51)/.52*.62)
# --- напольные часы
KX=-1.05;mdl('vintage_grandfather_clock_01',(KX,-RY+.235,0),180,1,'gclock',only=('vintage_grandfather_clock_01_Body',))
# стрелки: ось в середине циферблата
HZ=1.7319;HY=-RY+.235+.1255
for nm,src in(('hourH','HourHand'),('minH','MinuteHand')):
    old=set(D.objects);bpy.ops.import_scene.gltf(filepath=B+'m/vintage_grandfather_clock_01/vintage_grandfather_clock_01.gltf')
    for o in [o for o in D.objects if o not in old]:
        if src in o.name:keep=o
        else:D.objects.remove(o)
    C.view_layer.update();keep.data=keep.data.copy();mw=keep.matrix_world.copy();keep.parent=None;keep.data.transform(mw);keep.matrix_basis.identity();P=[v.co.copy() for v in keep.data.vertices]
    # стрелки в модели повёрнуты на 10:08; ставим обе на двенадцать
    far=max(P,key=lambda p:p.x**2+(p.z-HZ)**2);an=math.atan2(far.x,far.z-HZ);keep.data.transform(Matrix.Translation(V((0,-.004 if nm=='minH' else -.002,0)))@Matrix.Translation(V((0,-.1255,HZ)))@Matrix.Rotation(-an,4,'Y')@Matrix.Translation(V((0,.1255,-HZ))));keep.data.transform(Matrix.Rotation(math.pi,4,'Z'));keep.data.transform(Matrix.Translation(V((KX,-RY+.235,0))))
    keep.data.uv_layers[0].name='UVMap';keep.name=nm;keep['dyn']='d';OB.append(keep);join([keep],nm,(KX,HY,HZ),'d');P=[v.co for v in keep.data.vertices];print('стрелка',nm,[round(max(p[i] for p in P),3) for i in range(3)],[round(min(p[i] for p in P),3) for i in range(3)])
paper('note3',(KX,-RY+.235+.215,1.12),.17,.12,(0,1,0))
# ковёр, люстра, растение, мелочи
o=box(-1.25,1.05,-1.25,.28,.001,.013,'rug3','rug',.004)
for p in o.data.polygons:
    for l in p.loop_indices:v=o.data.vertices[o.data.loops[l].vertex_index].co;o.data.uv_layers['UVMap'].data[l].uv=((v.x+1.25)/2.3,(v.y+1.25)/1.53)
mdl('Chandelier_01',(-.1,-.35,RZ-.80*.95-.0),0,.95,'chand',dec=.42)
PX,PY=2.12,1.82;lathe('pot',[(0,.01),(.12,.01),(.125,0),(.16,.30),(.168,.31),(.168,.335),(.152,.335),(.148,.29),(0,.29)],(PX,PY,0),'pot',44);mdl('pachira_aquatica_01',(PX,PY,.27),40,.95,'tree',dec=.42,only=('pachira_aquatica_01_bark_a','pachira_aquatica_01_leaves_a'));cyl((PX,PY,.288),(PX,PY,.292),.147,'n0')
mdl('ceramic_vase_01',(RX-.22,1.02,0),0,1.1,'vase',dec=.5);mdl('alarm_clock_01',(TX-.52,TY+.22,TH),150,.9,'alarm',dec=.4,only=('alarm_clock_01','houd_hand','minute_hand','second_hand'))
key('keyS','silver',(1.0,-.6,.5),1);D.objects.remove(D.objects['keyS']);key('keyG','gold',(1.0,-.6,.6),1)
world('garden_nook',10,2.2);sun((-.30,-1,-.62),6.0,(1,.84,.66));skylight(n,-.8,.8,.95,2.25,66)
for i in range(6):a=i*math.pi/3+.5;light('POINT','ch%d'%i,(-.1+.27*math.cos(a),-.35+.27*math.sin(a),RZ-.50),5.2,(1,.82,.62),shadow_soft_size=.05)
light('POINT','fil',(-.1,-.35,RZ-.9),10,(1,.86,.70),shadow_soft_size=.25);light('POINT','desk',(TX+.18,TY+.02,1.12),4,(1,.84,.66),shadow_soft_size=.05);light('AREA','shf',(-1.2,.05,2.5),16,(1,.90,.78),size=1.2);D.objects['shf'].rotation_euler=(0,math.radians(52),0);light('POINT','drw',(RX-.24,m,CZ-.08),.5,(1,.95,.9),shadow_soft_size=.05);light('AREA','hall',(.76,-RY-1.2,2.4),34,(1,.90,.80),size=.8)
light('POINT','crn',(1.7,-1.05,2.25),16,(1,.88,.74),shadow_soft_size=.16);finish('k3.blend')
