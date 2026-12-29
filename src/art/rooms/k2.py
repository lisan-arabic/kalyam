exec(open(__import__('os').environ['ROOM']+'/kit.py').read())
RX,RY,RZ=2.3,2.0,2.66
once('floor_tiles_06_diff.jpg','kfloor.jpg',(150,156,158),.25,.9);once('long_white_tiles_diff.jpg','ktile.jpg',(214,222,220),.0,.8);once('oak_veneer_01_diff.jpg','oak.jpg',(178,142,108),.4,.9);once('painted_plaster_wall_diff.jpg','kwall.jpg',(206,212,208),.05,.35);once('terrazzo_tiles_diff.jpg','kstone.jpg',(212,212,208),.1,.5)
viewpic('suburban_garden',.20,.42,.33,.62,'view2.jpg')
D.materials.remove(M['view']);M['view']=mat('view',tex='view2',nor=0)
M.update(kfl=mat('kfl',tex='kfloor',nor='floor_tiles_06',rough=.45),tile=mat('tile',tex='ktile',nor='long_white_tiles',rough=.22),oak=mat('oak',tex='oak',nor='oak_veneer_01',rough=.5),kwall=mat('kwall',tex='kwall',nor='painted_plaster_wall',rough=.9),stone=mat('stone',tex='kstone',nor=0,rough=.25),
 cab=mat('cab',(.045,.15,.155),.42),cabw=mat('cabw',(.72,.74,.73),.4),inner=mat('inner',(.82,.83,.82),.5),blk=mat('blk',(.012,.014,.016),.12),fridge=mat('fridge',(.74,.76,.77),.3),ice=mat('ice',(.62,.80,.86),.08),hot=mat('hot',(.9,.12,.05),.5),
 cr=mat('cr',(.62,.045,.04),.25),cb=mat('cb',(.035,.13,.46),.25),cg=mat('cg',(.05,.33,.13),.25),cw=mat('cw',(.85,.85,.83),.25),enam=mat('enam',(.78,.80,.80),.25))
WX=(-.55,.75,1.12,2.14)
W=shell(RX,RY,RZ,'kwall','kfl',{'n':[WX],'s':[(.32,1.2,0,2.06)]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e']
window(n,*WX,mul=1,sill=.12);view(n,-3.2,3.6,-.6,3.7)
door(.32,1.2,2.06,RY)
# --- нижние шкафы вдоль окна и справа
T0,T1=.862,.90
def base(k,a0,a1,d,ends=()):
    k.box(a0,a1,.03,d-.06,0,.10,'dark','tsk',.003);k.box(a0,a1,0,d-.019,.10,T0,'cab','crp',.002)
base(n,-1.42,1.66,.60);base(e,-.58,2.0,.60)
L=[]
for a0,a1,h in((-1.42,-.95,'r'),(-.95,-.48,'l'),(-.48,.02,'r'),(.02,.52,'l'),(.52,1.09,'r')):front(n,a0,a1,.60,.10,T0,'cab',h)
n.box(1.09,1.66,.58,.598,.10,T0,'cab','fil',.002)
front(e,1.02,1.36,.60,.10,T0,'cab','r');front(e,-.58,.0,.60,.10,.36,'cab');front(e,-.58,.0,.60,.36,.62,'cab');front(e,-.58,.0,.60,.62,T0,'cab')
# столешница с вырезом под мойку
SX0,SX1,SD0,SD1=-.18,.42,.12,.50
n.box(-1.44,SX0,0,.625,T0,T1,'stone','top',.004);n.box(SX1,1.677,0,.625,T0,T1,'stone','top',.004);n.box(SX0,SX1,0,SD0,T0,T1,'stone','top',.002);n.box(SX0,SX1,SD1,.625,T0,T1,'stone','top',.004)
e.box(-.60,2.0,0,.625,T0,T1,'stone','top',.004)
for q in((SX0,SX1,SD0,SD0+.004,.70,T1),(SX0,SX1,SD1-.004,SD1,.70,T1),(SX0,SX0+.004,SD0,SD1,.70,T1),(SX1-.004,SX1,SD0,SD1,.70,T1),(SX0,SX1,SD0,SD1,.70,.704)):n.box(*q,'steel','sink',0)
for q in((SX0-.012,SX1+.012,SD0-.012,SD0+.004),(SX0-.012,SX1+.012,SD1-.004,SD1+.012),(SX0-.012,SX0+.004,SD0,SD1),(SX1-.004,SX1+.012,SD0,SD1)):n.box(*q,T1-.001,T1+.003,'steel','srim',.001)
n.cyl((.12,.31,.704),(.12,.31,.707),.028,'dark')
n.cyl((.12,.065,T1),(.12,.065,T1+.03),.024,'steel');P=[(.065+.10*(1-math.cos(t)),T1+.24+.10*math.sin(t)) for t in [i*math.pi/10 for i in range(11)]];n.cyl((.12,.065,T1),(.12,.065,T1+.245),.011,'steel')
for a,b in zip(P,P[1:]):n.cyl((.12,a[0],a[1]),(.12,b[0],b[1]),.011,'steel')
n.cyl((.12,P[-1][0],P[-1][1]),(.12,P[-1][0],P[-1][1]-.05),.012,'steel');n.cyl((.145,.065,T1+.05),(.20,.075,T1+.075),.006,'steel')
# фартук
def apron(k,a0,a1,z0,z1):quad([k.p(a0,.004,z0),k.p(a1,.004,z0),k.p(a1,.004,z1),k.p(a0,.004,z1)],'tile','apr',1.6,(0,0,1.3))
apron(n,-1.42,WX[0],T1,1.42);apron(n,WX[1],2.3,T1,1.42);apron(n,WX[0],WX[1],T1,WX[2]-.03);apron(e,-.60,2.0,T1,1.62)
# --- верхний шкаф с двумя дверцами: внутри четыре кружки
UX0,UX1,UD,UZ0,UZ1=.98,1.78,.34,1.42,2.14;t=.018
n.box(UX0+t-.002,UX1-t+.002,.001,UD-.0215,UZ0+.0012,UZ0+t,'cabw','up',.001);n.box(UX0+t-.002,UX1-t+.002,.001,UD-.0215,UZ1-t,UZ1-.0012,'cabw','up',.001);n.box(UX0,UX0+t,0,UD-.02,UZ0,UZ1,'cabw','up',.002);n.box(UX1-t,UX1,0,UD-.02,UZ0,UZ1,'cabw','up',.002);n.box(UX0+t,UX1-t,.002,.008,UZ0+t,UZ1-t,'inner','upb',0);n.box(UX0+t,UX1-t,.006,UD-.03,1.80,1.80+t,'inner','ups',.002)
um=(UX0+UX1)/2;join(front(n,UX0,um,UD,UZ0,UZ1,'cabw','r'),'cabL',n.p(UX0+.002,UD-.01,1.8),'d');join(front(n,um,UX1,UD,UZ0,UZ1,'cabw','l'),'cabR',n.p(UX1-.002,UD-.01,1.8),'d')
n.box(1.78,2.3,0,UD-.02,UZ0,UZ1,'cabw','cor',.002)
def mug(nm,at,m):
    r=.040;h=.088;o=lathe(nm,[(0,h),(r-.004,h),(r,h-.005),(r,.002),(r-.004,0),(r-.005,.004),(r-.005,h-.008),(0,h-.008)],at,m,36)
    bpy.ops.mesh.primitive_torus_add(major_radius=.024,minor_radius=.0052,major_segments=24,minor_segments=10,location=(at[0]+r+.008,at[1],at[2]+.045),rotation=(math.pi/2,0,0));g=fin(C.active_object,m,'h',smooth=True);return join([o,g],nm,at,'d')
for i,c in enumerate(('cr','cb','cg','cw')):
    x=UX0+.13+i*.18;mug('cup_'+c[1],(x,RY-.19,UZ0+t+.0005),c)
for i in range(5):lathe('pl%d'%i,[(0,.004),(.05,.004),(.09,.016),(.092,.018),(.05,.008),(0,.008)],(UX0+.22,RY-.17,1.818+i*.009),'enam',36)
for i in range(3):lathe('bw%d'%i,[(0,.004),(.03,.004),(.062,.05),(.065,.052),(.034,.01),(0,.009)],(UX0+.50,RY-.17,1.818+i*.018),'cb',36)
# --- варочная панель, духовка и вытяжка
CY0,CY1=.10,.70;e.box(CY0,CY1,.05,.575,T1,T1+.007,'blk','hob',.003)
ZN=[(.27,.44),(.27,.19),(.54,.44),(.54,.19)] # (y,d) зоны
RG=[.078,.066,.066,.084]
for i,(a,d) in enumerate(ZN):
    x,y,_=e.p(a,d,0);bpy.ops.mesh.primitive_torus_add(major_radius=RG[i],minor_radius=.0022,major_segments=56,minor_segments=6,location=(x,y,T1+.0066));o=C.active_object;o.scale.z=.3;bpy.ops.object.transform_apply(scale=True);fin(o,'steel','zr',smooth=True)
    o=lathe('ring%d'%(i+1),[(0,.0004),(RG[i]-.004,.0004)],(x,y,T1+.0072),'hot',48);join([o],'ring%d'%(i+1),(x,y,T1+.0072),'d')
e.box(CY0+.001,CY1-.001,0,.585,.101,T0-.001,'dark','ovb',0);e.box(CY0+.003,CY1-.003,.585,.602,.745,T0-.004,'steel','ovp',.003);e.box(CY0+.003,CY1-.003,.585,.606,.22,.738,'blk','ovd',.004);e.box(CY0+.003,CY1-.003,.585,.602,.104,.214,'steel','ovl',.003)
e.cyl((CY0+.06,.645,.69),(CY1-.06,.645,.69),.009,'steel')
for a in(CY0+.09,CY1-.09):e.cyl((a,.60,.69),(a,.645,.69),.006,'steel')
for i in range(4):
    a=CY0+.12+i*.12;q=e.p(a,.602,.79);join([e.cyl((a,.600,.785),(a,.618,.785),.0185,'steel',v=32),e.cyl((a,.617,.785),(a,.6195,.785),.012,'dark',v=28)],'btn%d'%(i+1),e.p(a,.60,.785),'d');paper('lab%d'%(i+1),e.p(a,.6032,.834),.036,.030,(-1,0,0))
e.box(CY0,CY1,.0,.50,1.62,1.70,'steel','hd',.004);
bm=bmesh.new();vs=[bm.verts.new(e.p(*q)) for q in((CY0,0,1.70),(CY1,0,1.70),(CY1,.50,1.70),(CY0,.50,1.70),(CY0+.17,0,2.0),(CY1-.17,0,2.0),(CY1-.17,.26,2.0),(CY0+.17,.26,2.0))]
for f in((0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)):bm.faces.new([vs[i] for i in f])
bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=D.meshes.new('hd');bm.to_mesh(me);bm.free();o=D.objects.new('hd',me);S.collection.objects.link(o);fin(o,'steel','hd');e.box(CY0+.17,CY1-.17,0,.26,1.99,RZ,'steel','hdt',.003)
# сковорода с ручкой: место на зоне задаёт игра
x,y,_=e.p(*ZN[2],0);mdl('brass_pan_01',(x,y+.1035,T1+.0075),0,.82,'pan','d',dec=.6,piv=(x,y,T1+.0075))
# --- холодильник
FX0,FX1,FY,FD=-2.24,-1.50,0,.66;FZ=1.88;t=.045
def fb(*q,m='fridge',nm='fb',b=.003):n.box(*q,m,nm,b)
fb(FX0+t-.002,FX1-t+.002,.022,.598,.032,.03+t);fb(FX0+t-.002,FX1-t+.002,.022,.598,FZ-t,FZ-.0015);fb(FX0,FX0+t,.02,.60,.03,FZ);fb(FX1-t,FX1,.02,.60,.03,FZ);fb(FX0+t-.002,FX1-t+.002,.021,.05,.031,FZ-.002,b=0);fb(FX0+t,FX1-t,.05,.054,.07,FZ-t,m='inner',b=0)
for q in((FX0+t,FX0+t+.003),(FX1-t-.003,FX1-t)):fb(q[0],q[1],.05,.60,.07,FZ-t,m='inner',b=0)
fb(FX0+t,FX1-t,.05,.60,.075,.079,m='inner',b=0);fb(FX0+t,FX1-t,.05,.60,FZ-t-.004,FZ-t,m='inner',b=0)
for z in(.42,.74,1.08,1.42):fb(FX0+t+.003,FX1-t-.003,.06,.54,z,z+.008,m='cw',nm='fsh',b=.002)
D1=.66;L=[n.box(FX0,FX1,.605,D1,.04,FZ,'fridge','fd',.012,seg=3),n.box(FX0+.03,FX1-.03,.597,.606,.07,FZ-.03,'inner','fdi',.003),n.cyl((FX1-.05,D1+.035,.85),(FX1-.05,D1+.035,1.35),.010,'steel'),n.cyl((FX1-.05,D1-.002,.88),(FX1-.05,D1+.035,.88),.007,'steel'),n.cyl((FX1-.05,D1-.002,1.32),(FX1-.05,D1+.035,1.32),.007,'steel'),n.box(FX1-.075,FX1-.025,D1-.002,D1+.006,.70,.79,'steel','flk',.003),n.cyl((FX1-.05,D1+.004,.745),(FX1-.05,D1+.0075,.745),.011,'dark')]
for z in(.35,1.2):L.append(n.box(FX0+.07,FX1-.07,.53,.60,z,z+.05,'cw','frk',.006))
join(L,'fridgeD',n.p(FX0+.004,D1-.01,.9),'d')
paper('note1',n.p(-1.86,D1+.003,1.44),.21,.15,(0,-1,0));o=n.cyl((-1.86,D1,1.505),(-1.86,D1+.010,1.505),.014,'cr',v=28);o.name='mag';join([o],'magnet',n.p(-1.86,D1,1.505),'d')
# внутри холодильника
X=(FX0+FX1)/2
mdl('metal_jug',(X-.18,RY-.30,.75),20,.8,'jugm',dec=.4);mdl('food_pears_asian_01',(X+.16,RY-.32,.43),0,1,'prs',dec=.5);mdl('yellow_onion',(X-.12,RY-.30,.43),0,1,'on2',dec=.5);mdl('yellow_onion',(X-.20,RY-.36,.43),70,.95,'on3',dec=.5)
lathe('bowl',[(0,.004),(.045,.004),(.10,.06),(.103,.062),(.05,.012),(0,.010)],(X+.02,RY-.34,1.088),'enam',44)
bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=5,use_grid_fill=True)
for v_ in bm.verts:
    c=v_.co;r=V((c.x*.105,c.y*.08,c.z*.052));q=c.normalized();k=.80;v_.co=V((r.x*(k+.2*(1-abs(c.y*c.z)*4)),r.y*(k+.2*(1-abs(c.x*c.z)*4)),r.z*(k+.2*(1-abs(c.x*c.y)*4))))+V([random.uniform(-.0016,.0016) for _ in range(3)])
me=D.meshes.new('ice');bm.to_mesh(me);bm.free();o=D.objects.new('ice',me);S.collection.objects.link(o);fin(o,'ice','ice',smooth=True,dyn='d');o.location=(X+.02,RY-.34,1.135);C.view_layer.update()
lathe('bot',[(0,0),(.036,0),(.038,.004),(.038,.15),(.014,.21),(.014,.245),(0,.246)],(X+.22,RY-.28,.75),'cg',32);lathe('bot2',[(0,0),(.033,0),(.035,.004),(.035,.14),(.018,.18),(.018,.20),(0,.201)],(X+.02,RY-.24,1.428),'cw',32);mdl('lemon',(X-.17,RY-.30,1.428),40,1,'lm2',dec=.4)
# --- обеденный стол с корзиной на весах
TX,TY=-1.52,-.62;TH=.76
box(TX-.58,TX+.40,TY-.72,TY+.72,TH-.034,TH,'oak','dt',.008,seg=3);box(TX-.50,TX+.32,TY-.64,TY+.64,TH-.10,TH-.034,'oak','da',.003)
for a in(TX-.50,TX+.32):
    for b in(TY-.64,TY+.64):cyl((a,b,0),(a,b,TH-.04),.020,'oak',r2=.031)
mdl('dining_chair_02',(TX-.08,TY+.98,0),172,1,'chair',dec=.22);mdl('dining_chair_02',(TX-.06,TY-.98,0),6,1,'chair2',dec=.22)
BX,BY=TX-.12,TY+.02
box(BX-.13,BX+.13,BY-.13,BY+.13,TH,TH+.030,'steel','scale',.008,seg=3);box(BX+.13,BX+.175,BY-.07,BY+.07,TH,TH+.028,'dark','scf',.006);paper('lcd',(BX+.1755,BY,TH+.015),.09,.020,(1,0,0),'lcd')
mdl('wicker_basket_01',(BX,BY,TH+.031),90,.92,'basket',dec=.35)
fd=[('apple','food_apple_01',None,1,.5),('pome','food_pomegranate_01',None,.9,.45),('lemon','lemon',None,1.05,.6),('onion','yellow_onion',None,1,.55),('pear','food_pears_asian_01',('food_pears_asian_01_c',),1.45,1),('banana','bananas',('bananas_d',),1,.6),('bread','hamburger_buns',('hamburger_buns_02',),1.05,.8),('cake','carrot_cake',None,.62,.3)]
FP=[(.27,-.55),(.27,-.33),(.27,.31),(.27,.53),(.06,-.40),(.10,.38),(-.17,.50),(-.14,-.50)]
for (nm,mo,on,sc,dc),(a,b) in zip(fd,FP):mdl(mo,(TX+a,TY+b,TH+.0008),{'banana':20,'pear':0}.get(nm,random.uniform(0,360)),sc,'f_'+nm,'d',dc,on)
# --- мелочи
mdl('vintage_electric_kettle',(-1.12,RY-.30,T1),-60,.8,'kettle',dec=.35);mdl('wooden_cutting_board',(1.98,1.0,T1),90,1,'cbd');mdl('jug_01',(1.32,RY-.26,T1),-40,1,'jug',dec=.5);mdl('potted_plant_04',(.60,1.955,WX[2]),30,.85,'plant',dec=.5);mdl('wall_clock',(-2.255,-.62,1.86),90,1.05,'clock');mdl('modern_ceiling_lamp_01',(-1.55,-.62,1.98),0,.70,'ceilamp',dec=.6);mdl('wooden_bowl_02',(1.92,-.30,T1),0,1.7,'bwl',dec=.6)
mdl('food_kiwi_01',(0,0,0)) if os.path.exists(B+'m/food_kiwi_01') else None
# --- ключи и записки: светлые места для просчёта
key('keyS','silver',(.62,-.9,.5),1);key('keyG','gold',(.62,-.7,.5),1);box(.45,.85,-1.0,-.6,.46,.48,'white','tmpbox',.002).name='zz_tmp'
paper('note2',n.p(UX0+.40,.0100,1.68),.17,.12,(0,-1,0));paper('note3',n.p(X-.02,.0560,1.26),.17,.12,(0,-1,0));paper('note4',e.p(.88,.0062,1.22),.18,.13,(-1,0,0))
D.objects.remove(D.objects['zz_tmp'])
# --- свет
world('suburban_garden',30,2.4);sun((.42,-1,-.72),7.0);skylight(n,-.45,.65,1.2,2.05,56)
light('POINT','bulb',(-1.55,-.62,1.86),26,(1,.86,.72),shadow_soft_size=.12);light('POINT','bulb2',(.5,-.2,2.45),22,(1,.90,.80),shadow_soft_size=.2);light('AREA','hd',(1.98,.40,1.60),5,(1,.9,.78),size=.3)
light('POINT','fri',(X,RY-.42,1.76),2.2,(.92,.97,1),shadow_soft_size=.05);light('POINT','fri2',(X,RY-.52,.95),1.1,(.92,.97,1),shadow_soft_size=.05);light('POINT','cup',(um,RY-.27,1.74),.55,(1,.96,.9),shadow_soft_size=.04);light('AREA','hall',(.76,-3.2,2.4),34,(1,.90,.80),size=.8)
for i in range(4):D.objects['ring%d'%(i+1)].hide_render=True
finish('k2.blend',noshadow=('ceilamp',))
