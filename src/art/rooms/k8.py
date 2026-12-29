exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=3.0,2.6,3.2;random.seed(8)
once('marble_01_diff.jpg','gfloor.jpg',(206,198,188),.5,1.0);once('painted_plaster_wall_diff.jpg','gwall.jpg',(206,196,182),.05,.35);once('walnut_veneer_diff.jpg','gwood.jpg',(98,62,46),.45,1.0);once('velour_velvet_diff.jpg','gvel.jpg',(22,62,72),0,1.1,512);once('floral_jacquard_diff.jpg','gwp.jpg',(66,96,98),.0,1.0);once('velour_velvet_diff.jpg','gcur.jpg',(24,52,70),0,1.1,512)
def rug8():
    W,H=1024,700;y,x=np.mgrid[0:H,0:W].astype(float);b=np.asarray(Image.open(B+'t/denim_fabric_diff.jpg').convert('L').resize((W,H))).astype(float)/255;b=b/b.mean();o=np.ones((H,W,3))*np.array([24,58,70.]);li=np.array([206,196,178.]);s=88.;u=((x-W/2)/s)%1-.5;v=((y-H/2)/s)%1-.5;d=abs(u)+abs(v);o[abs(d-.5)<.03]=li*.8;o[d<.12]=li*.7;e=np.minimum(np.minimum(x,W-x),np.minimum(y,H-y))
    for lo,hi,c in((0,80,np.array([92,34,42.])),(12,18,li),(62,68,li)):o[(e>=lo)&(e<hi)]=c
    Image.fromarray(np.clip(o*(.75+.25*b[...,None]),0,255).astype('uint8')).save(B+'t/rug8.jpg',quality=90)
rug8();viewmat('residential_garden',.30,.52,.33,.60);ledm()
M.update(gfl=mat('gfl',tex='gfloor',nor=0,rough=.18),gwall=mat('gwall',tex='gwall',nor='painted_plaster_wall',rough=.9),gw=mat('gw',tex='gwood',nor='walnut_veneer',rough=.38),wp=mat('wp',tex='gwp',nor=0,rough=.8),vel=mat('vel',tex='gvel',nor='velour_velvet',rough=.9),brass=mat('brass',(.62,.42,.20),.25,1),rug8=mat('rug8',tex='rug8',nor=0,rough=1),stl=mat('stl',(.52,.54,.55),.32,1),stl2=mat('stl2',(.36,.38,.40),.38,1),blk=mat('blk',(.02,.022,.025),.35),green=mat('green',(.02,.16,.15),.5),mar=mat('mar',(.05,.07,.08),.15),ivory=mat('ivory',(.80,.77,.69),.6),cab=mat('cab',(.62,.60,.56),.45))
D.materials.remove(M['cur']);M['cur']=mat('cur',tex='gcur',nor='velour_velvet',rough=.9)
WN=(-.55,1.35,.70,2.55);D0=(1.80,2.68,0,2.06);EL=(-.15,.95,0,2.12)
W=shell(RX,RY,RZ,'gwall','gfl',{'w':[WN],'s':[D0],'e':[EL]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(w,*WN,mul=2,sill=.14);view(w,-3.4,4.4,-1.0,4.2);door(*D0[:2],2.06,RY,m='gw',hall='rug8')
PH=1.0
def pan(k,a0,a1,h=PH):
    k.box(a0,a1,0,.014,.1,h,'gw','pn',.002);k.box(a0,a1,0,.034,h,h+.05,'gw','pc',.010,seg=3);k.box(a0,a1,0,.024,.1,.2,'gw','pb',.006);m=max(1,round((a1-a0)/.62));q=(a1-a0)/m
    for i in range(m):
        b0,b1=a0+i*q+.07,a0+(i+1)*q-.07
        for r in((b0,b1,.28,.305),(b0,b1,h-.105,h-.08),(b0,b0+.025,.305,h-.105),(b1-.025,b1,.305,h-.105)):k.box(r[0],r[1],.012,.026,r[2],r[3],'gw','pm',.005)
pan(n,-RX,RX);pan(s,-RX,D0[0]-.076);pan(w,-RY,WN[0]-.03,.94);pan(w,WN[1]+.03,RY,.94);pan(w,WN[0]-.03,WN[1]+.03,.60);pan(e,-RY,EL[0]-.12);pan(e,EL[1]+.12,RY)
for k,a0,a1 in((n,-RX,RX),(s,-RX,D0[0]-.076),(e,-RY,EL[0]-.12),(e,EL[1]+.12,RY)):quad([k.p(a0,.004,PH+.05),k.p(a1,.004,PH+.05),k.p(a1,.004,2.78),k.p(a0,.004,2.78)],'wp','wpq',1.1,c0);k.box(a0,a1,0,.03,2.78,2.82,'gw','wpm',.008)
# --- стойка
SX0,SX1,SY0,SY1,SH=-1.95,.75,1.02,1.62,1.06
box(SX0+.05,SX1-.05,SY0+.10,SY1-.04,.10,SH-.05,'gw','st',.004);box(SX0+.09,SX1-.09,SY0+.13,SY1-.07,0,.101,'blk','stp',.002);box(SX0,SX1,SY0,SY1,SH-.05,SH,'mar','stt',.012,seg=3);box(SX0+.02,SX1-.02,SY0+.07,SY0+.09,.10,.16,'brass','stb',.004)
m=5;q=(SX1-SX0-.14)/m
for i in range(m):
    a=SX0+.07+i*q
    for r in((a+.05,a+q-.05,.24,.265),(a+.05,a+q-.05,SH-.17,SH-.145),(a+.05,a+.075,.265,SH-.17),(a+q-.075,a+q-.05,.265,SH-.17)):box(r[0],r[1],SY0+.085,SY0+.101,r[2],r[3],'brass','stm',.003)
paper('note1',(-.62,1.25,SH+.0012),.21,.15,(0,-.0001,1))
lathe('bell',[(0,0),(.045,0),(.047,.006),(.04,.010),(.042,.014),(.04,.03),(.028,.045),(.010,.053),(.006,.054),(.006,.064),(.0,.066)],(-.25,1.22,SH),'brass',36);mdl('potted_plant_04',(.52,1.36,SH),0,1.1,'pp4',dec=.8);mdl('desk_lamp_arm_01',(-1.65,1.42,SH),-60,.60,'dlm',dec=.5)
for i,(dx,m_) in enumerate(((0,'green'),(.004,'ivory'),(-.006,'mar'))):box(-1.35+dx,-1.08+dx,1.22+dx,1.42+dx,SH+i*.028,SH+.026+i*.028,m_,'bk',.003)
# --- доска с ключами: 3 ряда по 4
KX,KZ=-.62,1.80;n.box(KX-.62,KX+.62,0,.03,KZ-.56,KZ+.50,'gw','kb',.006);n.box(KX-.57,KX+.57,.03,.034,KZ-.52,KZ+.45,'green','kbf',.001)
for q_ in((KX-.62,KX+.62,KZ+.47,KZ+.50),(KX-.62,KX+.62,KZ-.56,KZ-.53),(KX-.62,KX-.59,KZ-.53,KZ+.47),(KX+.59,KX+.62,KZ-.53,KZ+.47)):n.box(q_[0],q_[1],.03,.044,q_[2],q_[3],'brass','kbr',.004)
def rkey(nm,a,z):
    x,y,z0=n.p(a,.050,z);L=[]
    bpy.ops.mesh.primitive_torus_add(major_radius=.021,minor_radius=.0045,major_segments=22,minor_segments=8,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((x,y,z0-.019))@Matrix.Rotation(math.radians(90),4,'X'));t.matrix_basis.identity();L.append(fin(t,'brass','rk',smooth=True))
    L+=[cyl((x,y,z0-.040),(x,y,z0-.118),.0048,'brass',v=10),box(x+.002,x+.022,y-.002,y+.002,z0-.116,z0-.106,'brass','rt',.0004),box(x+.002,x+.017,y-.002,y+.002,z0-.100,z0-.090,'brass','rt',.0004)]
    L.append(box(x-.088,x+.088,y+.004,y+.010,z0-.225,z0-.125,'mar','rp',.003));return join(L,nm,(x,y,z0),'d')
for i in range(12):
    a=KX+.42-(i%4)*.28;z=KZ+.34-(i//4)*.30;n.cyl((a,.034,z+.004),(a,.066,z+.004),.0035,'brass',v=10);rkey('hk%d'%(i+1),a,z);paper('hn%d'%(i+1),n.p(a,.0475,z-.175),.164,.088,(0,-1,0))
# --- лифт
e.box(EL[0]-.10,EL[0]+.002,-.12,.03,0,EL[3]+.10,'stl','ef',.006);e.box(EL[1]-.002,EL[1]+.10,-.12,.03,0,EL[3]+.10,'stl','ef',.006);e.box(EL[0]-.002,EL[1]+.002,-.12,.03,EL[3]-.002,EL[3]+.10,'stl','ef',.006)
mid=(EL[0]+EL[1])/2
for nm,a0,a1 in(('elL',mid+.001,EL[1]+.02),('elR',EL[0]-.02,mid-.001)):
    L=[e.box(a0,a1,-.075,-.045,.012,EL[3]-.004,'stl','ed',.003)]
    for q_ in((a0+.08,a1-.08,.35,.36),(a0+.08,a1-.08,1.75,1.76),(a0+.08,a0+.09,.36,1.75),(a1-.09,a1-.08,.36,1.75)):L.append(e.box(q_[0],q_[1],-.046,-.0425,q_[2],q_[3],'brass','edl',.001))
    join(L,nm,e.p((a0+a1)/2,-.06,0),'d')
cx=(RX+.10,RX+1.35);c=box(cx[0],cx[1],EL[0]-.12,EL[1]+.12,0,2.35,'cab','cabin',0,inv=True);me=c.data;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().x<cx[0]+.01],context='FACES');bm.to_mesh(me);bm.free()
box(RX,cx[1],EL[0]-.12,EL[1]+.12,.0005,.010,'rug8','cfl',.001);box(cx[1]-.02,cx[1],EL[0]-.10,EL[1]+.10,.95,2.2,'gw','cbk',.002);cyl((cx[1]-.09,EL[0]+.05,.95),(cx[1]-.09,EL[1]-.05,.95),.016,'brass')
for y in(EL[0]+.12,EL[1]-.12):cyl((cx[1]-.09,y,.95),(cx[1],y,.95),.010,'brass')
box(cx[1]-.028,cx[1]-.018,mid-.2,mid+.2,1.18,1.62,'green','cpl',.003);box(RX+.35,RX+1.05,mid-.35,mid+.35,2.33,2.349,'led','cled',0)
light('AREA','cbl',(RX+.72,mid,2.30),14,(1,.95,.88),size=.7)
# панель лифта
PY=EL[0]-.36;e.box(PY-.10,PY+.10,0,.022,1.10,1.72,'stl','pp',.006,seg=3);paper('lcd',e.p(PY,.0232,1.61),.14,.14,(-1,0,0))
for nm,z,m_ in(('btU',1.44,'brass'),('btD',1.32,'brass'),('btO',1.19,'green')):
    L=[e.cyl((PY,.020,z),(PY,.034,z),.038,m_,v=36)];join(L,nm,e.p(PY,.027,z),'d');paper(nm+'t',e.p(PY,.0345,z),.050,.050,(-1,0,0))
# --- телефон на южной стене
s.box(-1.62,-.98,0,.03,.92,1.98,'gw','tb',.006);s.box(-1.58,-1.02,.03,.034,.96,1.94,'green','tbf',.001);mdl('korean_public_payphone_01',s.p(-1.30,.20,1.12),180,.95,'phn',dec=.35);s.box(-1.62,-.98,0,.30,.90,.925,'gw','tsh',.006);print('телефон',bb(D.objects['phn']))
s.box(-1.45,-1.12,.06,.24,.925,.955,'mar','tbk',.004);paper('sgT',s.p(-1.30,.036,1.885),.34,.075,(0,1,0))
# --- гостиная у окна
rx,ry=-1.75,.05;o=box(rx-.95,rx+1.0,ry-1.15,ry+1.0,0,.011,'rug8','rug',.003);u=o.data.uv_layers['UVMap'].data
for l in o.data.loops:c_=o.data.vertices[l.vertex_index].co;u[l.index].uv=((c_.y-ry+1.15)/2.15,(c_.x-rx+.95)/1.95)
mdl('sofa_02',(-2.48,.38,.010),90,.98,'sofa');mdl('coffee_table_round_01',(-1.55,.30,.010),0,.62,'ctb');mdl('modern_arm_chair_01',(-1.75,-1.18,.010),160,.88,'arm',dec=.6);print('стол',bb(D.objects['ctb'])[1])
mdl('vintage_suitcase',(-2.35,-2.25,0),12,.95,'case',dec=.7);mdl('potted_plant_02',(-2.5,2.05,0),0,1.0,'plant',dec=.11);mdl('potted_plant_02',(2.45,2.05,0),70,1.0,'plan2',dec=.11);mdl('brass_vase_02',(-1.55,.30,bb(D.objects['ctb'])[1][2]),0,.55,'bva',dec=.7)
mdl('ornate_mirror_01',(2.03,2.55,1.35),0,1.5,'mir',dec=.6);mdl('ClassicConsole_01',(1.95,2.30,0),0,.80,'cons',dec=.5);print('зеркало',bb(D.objects['mir']),'консоль',bb(D.objects['cons']));mdl('antique_ceramic_vase_01',(1.62,2.28,bb(D.objects['cons'])[1][2]),0,.75,'acv',dec=.2)
# шторы
for a0,a1 in((WN[0]-.30,WN[0]+.12),(WN[1]-.12,WN[1]+.30)):
    P=[];F=[];n_=48
    for j in range(2):
        for i in range(n_+1):t=i/n_;P.append(w.p(a0+(a1-a0)*t,.13+.035*math.sin(t*math.pi*2*5.5),(.06,2.70)[j]))
    for i in range(n_):F.append((i,i+1,i+n_+2,i+n_+1))
    me=D.meshes.new('cur');me.from_pydata(P,[],F);o=D.objects.new('curt',me);S.collection.objects.link(o);fin(o,'cur','curt',smooth=True);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.006;ap(o)
w.cyl((WN[0]-.4,.13,2.72),(WN[1]+.4,.13,2.72),.014,'brass')
m_=mdl('Chandelier_01',(-.2,-.3,2.28),0,1.05,'chd',dec=.5);a,b=bb(m_);print('люстра',a,b);cyl((-.2,-.3,b[2]-.02),(-.2,-.3,RZ),.008,'brass')
key('keyG','gold',(.7,-.6,1.1),1)
light('POINT','chl',(-.2,-.3,2.15),70,(1,.86,.70),shadow_soft_size=.25);light('AREA','rec',(-.62,1.25,2.95),26,(1,.88,.74),shape='RECTANGLE',size=2.2,size_y=.3);light('AREA','kbl',n.p(KX,.35,2.55),5,(1,.9,.78),shape='RECTANGLE',size=1.1,size_y=.1);light('AREA','elt',(2.4,.3,3.1),12,(1,.92,.82),size=.5);light('AREA','phl',(-1.3,-1.9,3.0),9,(1,.9,.78),size=.4)
world('residential_garden',0,2.2);sun((1,.18,-.62),6,(1,.88,.74));skylight(w,WN[0]+.05,WN[1]-.05,.8,2.45,70)
light('AREA','hall',(2.24,-RY-1.2,2.4),26,(1,.92,.82),size=.8)
finish('k8.blend')
