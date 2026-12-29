exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=2.7,2.4,2.95;random.seed(8)
once('floor_tiles_06_diff.jpg','sfloor.jpg',(186,180,170),.3,.8);once('painted_plaster_wall_diff.jpg','swall.jpg',(216,214,206),.05,.3);once('oak_veneer_01_diff.jpg','swood.jpg',(150,108,78),.45,1.0);once('rough_linen_diff.jpg','jute.jpg',(182,158,128),.25,1.1,512);once('terrazzo_tiles_diff.jpg','sterr.jpg',(206,204,198),.5,1.0)
viewmat('urban_street_01',.46,.70,.36,.59);ledm()
M.update(sfl=mat('sfl',tex='sfloor',nor='floor_tiles_06',rough=.4),swall=mat('swall',tex='swall',nor='painted_plaster_wall',rough=.9),sw=mat('sw',tex='swood',nor='oak_veneer_01',rough=.5),jute=mat('jute',tex='jute',nor='rough_linen',rough=1),terr=mat('terr',tex='sterr',nor=0,rough=.35),grn=mat('grn',(.025,.12,.10),.5),teal=mat('teal',(.03,.22,.22),.55),brk=mat('brk',(.36,.06,.05),.6),ivory=mat('ivory',(.80,.77,.69),.6),navy=mat('navy',(.03,.07,.17),.55),leaf=mat('leaf',(.06,.17,.05),.7),metalw=mat('metalw',(.78,.80,.81),.35),brass=mat('brass',(.62,.44,.22),.3,1),tin=mat('tin',(.72,.73,.74),.35,.9),kraft=mat('kraft',(.42,.29,.19),.9))
WN=(-2.15,.35,.62,2.35);D0=(1.55,2.43,0,2.06)
W=shell(RX,RY,RZ,'swall','sfl',{'n':[WN],'s':[D0]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(n,*WN,mul=2,sill=.10);view(n,-5,4,-1.4,4.4);door(*D0[:2],2.06,RY,m='sw',hall='sfl')
# деревянная обшивка понизу
PH=.95
def low(k,a0,a1):
    quad([k.p(a0,.004,.1),k.p(a1,.004,.1),k.p(a1,.004,PH),k.p(a0,.004,PH)],'grn','lw',1,c0);k.box(a0,a1,0,.024,PH,PH+.035,'sw','lc',.005);a=a0+.02
    while a<a1:k.box(a,a+.012,.003,.010,.12,PH,'grn','lr',.003);a+=.14
low(e,-RY,RY);low(w,-RY,RY);low(s,-RX,D0[0]-.076);low(n,.40,RX)
# --- прилавок у восточной стены
CX0,CX1,CY0,CY1,CH=1.02,1.52,-.62,1.62,.92
box(CX0+.03,CX1,CY0+.03,CY1-.03,.08,CH-.04,'sw','cnt',.004);box(CX0+.06,CX1-.03,CY0+.06,CY1-.06,0,.081,'dark','cplt',.002);box(CX0-.02,CX1+.03,CY0,CY1,CH-.04,CH,'terr','ctop',.006)
N=5
for i in range(N):
    a=CY0+.05+i*(CY1-CY0-.1)/N;b=a+(CY1-CY0-.1)/N
    for q in((a+.02,b-.02,.12,.18),(a+.02,b-.02,CH-.12,CH-.06),(a+.02,a+.08,.18,CH-.12),(b-.08,b-.02,.18,CH-.12)):box(CX0+.012,CX0+.032,q[0],q[1],q[2],q[3],'sw','cf',.004)
rg=parts('CashRegister_01',(1.27,.92,CH),-90,.82,{'regD':(('CashRegister_011_drawer',),None)},'reg',.8);D.objects['regD'].location.x+=.155;C.view_layer.update();print('ящик кассы',bb(D.objects['regD']))
# на прилавке: корзина с выпечкой, записка, пакет
mdl('wicker_basket_01',(1.28,.10,CH),90,.85,'bsk',dec=.3)
for i in range(7):mdl('croissant',(1.28+[-.06,.06,0,-.07,.07,-.02,.05][i],.10+[-.13,-.12,0,.05,.07,.14,.15][i],CH+[.05,.05,.06,.05,.05,.05,.09][i]),i*53+20,.85,'crs%d'%i,dec=.6)
paper('note1',(1.14,.47,CH+.0012),.13,.18,(0,-.0001,1));D.objects['note1'].data.transform(Matrix.Rotation(math.radians(-90),4,'Z'))
# --- полка за прилавком: четыре коробки с ценниками, рядом товары
SX=RX;SH=(1.18,1.56,1.94)
for z in SH:e.box(-1.15,1.75,0,.30,z,z+.028,'sw','shb',.004)
for a in(-1.15,.27,1.722):e.box(a,a+.028,0,.298,1.10,2.28,'sw','shv',.004)
e.box(-1.18,1.78,0,.33,2.28,2.32,'sw','sht',.006);e.box(-1.12,1.75,.0,.008,1.10,2.28,'grn','shk',0)
BC=['brk','navy','teal','ivory']
for i,y in enumerate((-.92,-.58,-.24,.10)):
    z=SH[1]+.028;L=[e.box(y-.115,y+.115,.05,.25,z,z+.135,BC[i],'gb',.004),e.box(y-.014,y+.014,.0485,.2515,z,z+.12,'ivory' if i!=3 else 'brk','gr',.002),e.box(y-.1165,y+.1165,.136,.164,z,z+.12,'ivory' if i!=3 else 'brk','gr',.002)];G=[e.box(y-.121,y+.121,.044,.256,z+.115,z+.165,BC[i],'gl',.005),e.box(y-.1225,y+.1225,.136,.164,z+.113,z+.1668,'ivory' if i!=3 else 'brk','gr',.002),e.box(y-.014,y+.014,.0425,.2575,z+.113,z+.1666,'ivory' if i!=3 else 'brk','gr',.002)]
    for q in(-1,1):
        bpy.ops.mesh.primitive_torus_add(major_radius=.026,minor_radius=.0085,major_segments=24,minor_segments=8,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation(V(e.p(y+q*.026,.15,z+.180)))@Matrix.Rotation(math.radians(90),4,'Y')@Matrix.Rotation(math.radians(q*24),4,'Z')@Matrix.Diagonal((1,1.15,2.2,1)));t.matrix_basis.identity();G.append(fin(t,'ivory' if i!=3 else 'brk','bow',smooth=True))
    join(L,'gb%d'%(i+1),e.p(y,.15,z),'d');join(G,'gl%d'%(i+1),e.p(y,.046,z+.14),'d');paper('pr%d'%(i+1),e.p(y,.318,SH[1]+.012),.17,.085,(-1,0,0))
cs=['brk','navy','teal','ivory','grn','tin','kraft']
def cans(k,a0,a1,d,z,H=.11,r=.038):
    a=a0
    while a<a1:
        m=random.choice(cs[:5]);k.cyl((a,d,z+.001),(a,d,z+H),r-.001,'tin',v=22);k.cyl((a,d,z+.012),(a,d,z+H-.012),r,m,v=22,cap=False);k.cyl((a,d,z+H-.03),(a,d,z+H-.022),r+.0004,'ivory',v=22,cap=False);a+=r*2+.012
def boxes(k,a0,a1,d,z,h=(.16,.26)):
    a=a0
    while a<a1:
        t=random.uniform(.07,.12);H=random.uniform(*h);m=random.choice(cs[:5]);k.box(a,a+t,d-.06,d+.06,z+.0005,z+H,m,'pk',.002);k.box(a-.0005,a+t+.0005,d-.0605,d+.0605,z+H*.55,z+H*.8,'ivory' if m!='ivory' else 'brk','pks',0);a+=t+.008
def jars(k,a0,a1,d,z):
    a=a0
    while a<a1:
        p=k.p(a,d,z);m=random.choice(['brk','kraft','leaf','ivory']);lathe('jar',[(0,0),(.040,0),(.043,.01),(.043,.10),(.034,.118),(.034,.122),(0,.122)],p,m,24);lathe('jl',[(0,.120),(.037,.120),(.037,.140),(.034,.143),(0,.143)],p,'tin',24);a+=.10
cans(e,-1.06,.18,.10,SH[0]+.028);cans(e,-1.02,.18,.20,SH[0]+.028);boxes(e,.32,1.60,.14,SH[0]+.028);jars(e,.38,1.65,.10,SH[1]+.028);jars(e,.42,1.65,.21,SH[1]+.028);boxes(e,-1.05,.15,.14,SH[2]+.028);cans(e,.36,1.0,.12,SH[2]+.028,.14,.045)
mdl('brass_pot_01',e.p(1.38,.15,SH[2]+.028),0,.75,'bpot',dec=.7)
# --- фрукты под витриной: наклонные ящики
for i,(x,m,fr,sc) in enumerate(((-1.75,'sw','food_apple_01',1.0),(-1.06,'sw','lemon',1.0),(-.37,'sw','food_avocado_01',.8))):
    y0,y1=1.62,2.12;zf,zb=.46,.62;w2=.32
    for x0,x1 in((x-w2,x-w2+.018),(x+w2-.018,x+w2)):
        o=box(x0,x1,y0,y1,0,.16,m,'cr',.003)
        for v in o.data.vertices:v.co.z+=zf+(v.co.y-y0)/(y1-y0)*(zb-zf)
    for yy,zz in((y0,zf),(y1-.018,zb)):box(x-w2,x+w2,yy,yy+.018,zz,zz+.16,m,'cr',.003)
    o=box(x-w2+.01,x+w2-.01,y0+.01,y1-.01,0,.10,'kraft','crb',0)
    for v in o.data.vertices:v.co.z+=zf+(v.co.y-y0)/(y1-y0)*(zb-zf)
    for x0 in(x-w2+.02,x+w2-.06):
        for yy,zz in((y0+.02,zf),(y1-.06,zb)):box(x0,x0+.04,yy,yy+.04,0,zz+.01,m,'crl',.003)
    base=mdl(fr,(x,1.9,1),0,sc,'fr0',dec={'food_apple_01':.032,'lemon':.05,'food_avocado_01':.035}[fr]);a,b=bb(base);sx,sy=b[0]-a[0],b[1]-a[1];nx,ny=int(.60/sx),int(.44/sy)
    for l in range(2):
        for iy in range(ny-l):
            for ix in range(nx-l):
                if l and random.random()<.35:continue
                px=x-(nx-l-1)*sx/2+ix*sx+random.uniform(-.004,.004);py=(y0+y1)/2-(ny-l-1)*sy/2+iy*sy;pz=zf+(py-y0)/(y1-y0)*(zb-zf)+.10+l*(b[2]-a[2])*.72;q=base.copy();q.data=base.data.copy();S.collection.objects.link(q);q.data.transform(Matrix.Translation((px,py,pz))@Matrix.Rotation(random.uniform(0,6.28),4,'Z')@Matrix.Translation((-x,-1.9,-1)));q['dyn']='';OB.append(q)
    D.objects.remove(base)
# --- стол с весами и мешками у западной стены
TX,TY0,TY1,TH=-RX+.03,-.95,.95,.80;TW=.72
box(TX,TX+TW,TY0,TY1,TH-.045,TH,'sw','tt',.006)
for y in(TY0+.05,TY1-.12):
    for x in(TX+.04,TX+TW-.11):box(x,x+.07,y,y+.07,0,TH-.044,'sw','tl',.005)
box(TX+.06,TX+TW-.06,TY0+.08,TY1-.08,TH-.14,TH-.044,'sw','tr',.004);box(TX+.05,TX+TW-.05,TY0+.06,TY1-.06,.20,.225,'sw','ts',.004)
for i,(y,q) in enumerate(((-.62,.34),(-.12,.38),(.42,.33))):sack('fs%d'%i,TX+.36,y,.226,q,q,.42,'jute',seed=40+i)
for i in range(5):
    y=-.80+i*.255;L=sack('sk',TX+.17,y,TH+.001,.20,.18,.25,'jute',seed=i);join(L,'sk%d'%(i+1),(TX+.17,y,TH+.001),'d');paper('sl%d'%(i+1),(TX+.282,y,TH+.095),.135,.09,(1,0,.03))
# весы
qx,qy=TX+.40,.66;L=[box(qx-.12,qx+.12,qy-.17,qy+.17,TH,TH+.075,'metalw','wsb',.012,seg=3)];box(qx-.10,qx+.10,qy-.02,qy+.02,TH+.07,TH+.10,'dark','wsm',.003);box(qx-.13,qx+.13,qy-.20,qy+.20,TH+.10,TH+.112,'tin','wsp',.005,seg=3)
o=box(qx+.119,qx+.124,qy-.10,qy+.10,TH+.014,TH+.062,'dark','wsd',.001);paper('disp',(qx+.1252,qy,TH+.038),.185,.042,(1,0,0));paper('note2',(TX+TW+.0,-.60,TH-.09),.20,.13,(1,0,0))
D.objects['note2'].data.transform(Matrix.Translation((-.0585,0,0)))
# --- три сундука у южной стены
for i,(x,k) in enumerate(((-1.95,.95),(-1.02,.72),(-.33,.52))):
    k_=i+1;y=-RY+.05+.205*k;parts('wooden_crate_01',(x,y,.0),180,k,{f'lid{k_}':(('wooden_crate_01_lid','wooden_crate_01_latch'),lambda a,b:((a[0]+b[0])/2,a[1]+.0,a[2]+.01))},'wc%d'%k_,.7);print('сундук',k_,bb(D.objects['wc%d'%k_]),bb(D.objects['lid%d'%k_]))
# полка над сундуками, часы, доска с приветствием
s.box(-2.35,.55,0,.24,1.52,1.548,'sw','sp',.004)
for a in(-2.2,-.9,.40):s.box(a,a+.025,0,.20,1.36,1.52,'sw','spk',.004)
for i,(m_,x,k) in enumerate((('ceramic_vase_02',-2.05,.7),('jug_01',-1.55,.9),('ceramic_vase_03',-1.1,.62),('wicker_basket_02',-.55,.95),('antique_ceramic_vase_01',.25,.62))):
    if os.path.exists(B+f'm/{m_}'):mdl(m_,(x,-RY+.125,1.549),i*40,k*.8,'dc%d'%i,dec=.2)
paper('sgn',s.p(-.90,.012,2.12),1.5,.42,(0,1,0))
for q in((-1.68,-.12,1.875,1.905),(-1.68,-.12,2.335,2.365),(-1.68,-1.65,1.905,2.335),(-.15,-.12,1.905,2.335)):s.box(q[0],q[1],0,.03,q[2],q[3],'sw','sgf',.004)
mdl('hand_truck',(.95,-RY+.30,0),180,.85,'truck',dec=.45);mdl('cardboard_box_01',(2.25,2.0,0),12,1.05,'cbx',dec=.3);mdl('cardboard_box_01',(2.27,2.02,.35),-20,.85,'cbx2',dec=.3)
mdl('potted_plant_02',(.72,2.05,0),0,.95,'plant',dec=.11)
for y in(-.35,.95):mdl('hanging_industrial_lamp',(1.27,y,1.95),0,.62,'hl%d'%int(y*10),dec=.6);a,b=bb(D.objects['hl%d'%int(y*10)]);cyl((1.27,y,b[2]-.02),(1.27,y,RZ),.004,'dark');light('POINT','hp%d'%int(y*10),(1.27,y,a[2]-.02),7,(1,.88,.74),shadow_soft_size=.06)
key('keyG','gold',(.7,-.6,1.1),1);key('keyS','silver',(.7,-.8,1.1),1)
L=sack('purse',.7,-1.0,1.1,.13,.11,.12,'navy','gold',seed=3);join(L,'purse',(.7,-1.0,1.1),'d')
w.box(-1.25,1.25,0,.26,1.62,1.648,'sw','wsf',.004)
for a in(-1.1,-.01,1.08):w.box(a,a+.025,0,.22,1.46,1.62,'sw','wsk',.004)
for i,(m_,y,k) in enumerate((('wicker_basket_01',-.95,.9),('brass_pot_02',-.42,.8),('wicker_basket_02',.12,1.0),('jug_01',.55,.95),('wicker_basket_01',.98,.9))):mdl(m_,w.p(y,.14,1.649),90 if 'basket_01' in m_ else i*50,k,'wd%d'%i,dec=.22)
tubes((-.95,),-1.4,1.3,RZ,58)
world('palermo_square',90,2.2);sun((.42,-1,-.72),6.0,(1,.88,.74));skylight(n,WN[0]+.05,WN[1]-.05,.75,2.25,62)
light('AREA','hall',(2.0,-RY-1.2,2.4),30,(1,.92,.84),size=.8);light('AREA','cl',(1.9,.4,RZ-.05),16,(1,.95,.88),shape='RECTANGLE',size=.3,size_y=1.8)
finish('k5.blend')
