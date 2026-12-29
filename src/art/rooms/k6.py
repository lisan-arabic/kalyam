exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=2.8,2.4,2.85;random.seed(6)
once('terrazzo_tiles_diff.jpg','hfloor.jpg',(176,190,190),.3,.9);once('painted_plaster_wall_diff.jpg','hwall.jpg',(222,226,224),.05,.25);once('white_oak_veneer_diff.jpg','hwood.jpg',(188,166,142),.4,.9);once('denim_fabric_diff.jpg','sheet.jpg',(214,224,226),0,.35,512);once('leather_white_diff.jpg','hlea.jpg',(52,104,112),.0,.9,512);once('denim_fabric_diff.jpg','scr.jpg',(120,168,172),0,.4,512)
viewmat('suburban_garden',.28,.52,.33,.60);ledm()
M.update(hfl=mat('hfl',tex='hfloor',nor=0,rough=.3),hwall=mat('hwall',tex='hwall',nor='painted_plaster_wall',rough=.85),hw=mat('hw',tex='hwood',nor='white_oak_veneer',rough=.45),mint=mat('mint',(.25,.46,.46),.55),sheet=mat('sheet',tex='sheet',nor='denim_fabric',rough=.95),hlea=mat('hlea',tex='hlea',nor='leather_white',rough=.5),scr=mat('scr',tex='scr',nor='denim_fabric',rough=.95),cab=mat('cab',(.80,.83,.83),.35),top=mat('top',(.68,.72,.72),.25),teal=mat('teal',(.02,.20,.21),.45),amber=mat('amber',(.20,.07,.02),.2),pw=mat('pw',(.86,.86,.84),.4),pr=mat('pr',(.50,.03,.03),.4),pb=mat('pb',(.03,.10,.42),.4),pg=mat('pg',(.03,.30,.10),.4),black=mat('black',(.03,.035,.04),.5),rubb=mat('rubb',(.10,.12,.13),.8),lbx=mat('lbx',(1,1,1),.5,em=((.92,.97,1),2.4)))
M['lbx'].name='globe_lbx'
WN=(-1.35,1.05,.98,2.30);D0=(1.62,2.5,0,2.06)
W=shell(RX,RY,RZ,'hwall','hfl',{'n':[WN],'s':[D0]},.45);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(n,*WN,mul=2,sill=.12);view(n,-3.6,3.4,-.7,3.9);door(*D0[:2],2.06,RY,m='hw',hall='hfl')
PH=1.05
def low(k,a0,a1):quad([k.p(a0,.003,.1),k.p(a1,.003,.1),k.p(a1,.003,PH),k.p(a0,.003,PH)],'mint','lw',1,c0);k.box(a0,a1,0,.03,PH-.05,PH+.05,'hw','lc',.012,seg=3)
low(e,-RY,RY);low(w,-RY,RY);low(s,-RX,D0[0]-.076);low(n,-RX,WN[0]-.06);low(n,WN[1]+.06,RX);quad([n.p(WN[0]-.06,.003,.1),n.p(WN[1]+.06,.003,.1),n.p(WN[1]+.06,.003,WN[2]-.03),n.p(WN[0]-.06,.003,WN[2]-.03)],'mint','lw',1,c0)
# --- кушетка
bx0,bx1,by0,by1=-2.74,-2.06,.25,2.12
for y in(by0+.08,by1-.08):
    for x in(bx0+.05,bx1-.05):cyl((x,y,.04),(x,y,.56),.016,'steel');lathe('wh',[(0,0),(.03,0),(.034,.02),(.03,.04),(0,.04)],(x,y,.0),'rubb',16)
    cyl((bx0+.05,y,.22),(bx1-.05,y,.22),.011,'steel')
for x in(bx0+.05,bx1-.05):cyl((x,by0+.08,.22),(x,by1-.08,.22),.011,'steel')
box(bx0+.02,bx1-.02,by0+.02,by1-.02,.54,.58,'cab','bf',.006);box(bx0,bx1,by0,by1,.58,.69,'hlea','mt',.03,seg=5)
box(bx0+.05,bx1+.004,by0+.02,by1-.62,.686,.698,'sheet','pp',.004);box(bx1-.002,bx1+.006,by0+.02,by1-.62,.42,.694,'sheet','pp2',.002)
cushion('pil',(-2.40,1.84,.755),.52,.36,.13,'sheet',rz=0)
# --- негатоскоп на западной стене
LY,LZ=-.95,1.55;w.box(LY-.62,LY+.62,0,.075,LZ-.36,LZ+.36,'cab','lb',.012,seg=3);w.box(LY-.58,LY+.58,.07,.0765,LZ-.30,LZ+.30,'lbx','lbs',0);w.box(LY-.008,LY+.008,.07,.080,LZ-.30,LZ+.30,'cab','lbd',.002);w.box(LY-.58,LY+.58,.07,.088,LZ+.285,LZ+.31,'steel','clip',.003)
for a in(-.5,-.44):w.cyl((LY-a,.074,LZ-.33),(LY-a,.084,LZ-.33),.012,'dark',v=16)
paper('film',w.p(LY+.29,.081,LZ),.40,.55,(1,0,0));paper('film0',w.p(LY-.29,.081,LZ),.40,.55,(1,0,0));light('AREA','lbl',w.p(LY,.14,LZ),6,(.9,.96,1),shape='RECTANGLE',size=.5,size_y=1.1).rotation_euler=(0,math.radians(-90),0)
# --- таблица для зрения
paper('chart',s.p(-.75,.028,1.52),.74,1.0,(0,1,0));s.box(-1.135,-.365,0,.025,1.0,2.04,'cab','chb',.006);s.box(-1.1,-.4,.02,.13,2.09,2.13,'cab','chl',.008);s.box(-1.08,-.42,.03,.12,2.086,2.091,'led','chl2',0);s.box(-.8,-.7,0,.06,2.05,2.12,'steel','chh',.004)
light('AREA','chlt',s.p(-.75,.12,2.07),2.2,(1,.96,.9),shape='RECTANGLE',size=.6,size_y=.06)
mdl('vintage_crutches_01',(.55,-RY+.16,0),90,.86,'crut',dec=.35);mdl('wheelchair_01',(-2.2,-1.62,0),140,.92,'whl',dec=.32);mdl('metal_stool_02',(-1.62,.85,0),20,1.05,'stl',dec=.6);mdl('potted_plant_02',(2.35,1.98,0),40,.85,'plant',dec=.18)
# --- стол врача у окна
TX0,TX1,TY0,TY1,TH=-1.15,.75,1.62,2.33,.75
box(TX0,TX1,TY0,TY1,TH-.035,TH,'hw','tt',.005)
for x0,x1 in((TX0+.03,TX0+.45),(TX1-.45,TX1-.03)):
    box(x0,x1,TY0+.05,TY1-.03,.05,TH-.036,'cab','pd',.004);box(x0+.02,x1-.02,TY0+.07,TY1-.05,0,.051,'dark','pdp',.002)
    for z0,z1 in((.07,.38),(.39,.55),(.56,.705)):box(x0+.008,x1-.008,TY0+.034,TY0+.052,z0,z1,'cab','dr',.003);cyl(((x0+x1)/2-.06,TY0+.022,z1-.05),((x0+x1)/2+.06,TY0+.022,z1-.05),.005,'steel')
box(TX0+.44,TX1-.44,TY1-.08,TY1-.06,.3,TH-.036,'hw','mod',.003)
mdl('classic_laptop',(-.05,2.03,TH),0,.72,'lap',dec=.6);mdl('industrial_microscope',(.50,2.0,TH),150,.85,'mic',dec=.5)
paper('note1',(-.62,1.83,TH+.0012),.17,.23,(0,-.0001,1));box(-.715,-.525,1.70,1.955,TH,TH+.0008,'hw','clb',0)
L=[box(-.27,-.03,1.68,1.82,TH+.0005,TH+.012,'teal','fo',.002),box(-.262,-.036,1.684,1.816,TH+.0118,TH+.0145,'pages','fo2',.001),box(-.27,-.03,1.68,1.822,TH+.0143,TH+.0165,'teal','fo3',.001)];join(L,'fold',(-.15,1.75,TH),'d')
paper('note2',(.17,1.77,TH+.0012),.16,.21,(0,-.0001,1))
cyl((-1.0,1.78,TH),(-1.0,1.78,TH+.10),.036,'dark',v=28)
for i,(dx,dy,mm) in enumerate(((.012,.01,'pb'),(-.012,.004,'pr'),(.0,-.014,'black'))):cyl((-1.0+dx,1.78+dy,TH+.02),(-1.0+dx*2.6,1.78+dy*2.6,TH+.16),.0042,mm,v=12)
mdl('desk_lamp_arm_01',(-.95,2.12,TH),-35,.62,'dlm',dec=.5)
mdl('metal_stool_02',(.02,1.28,0),70,1.05,'st2',dec=.6)
# --- тумбы с лекарствами у восточной стены
CY0,CY1,CD,CH=-1.55,.62,.52,.90
e.box(CY0,CY1,0,CD-.02,.09,CH-.04,'cab','cn',.003);e.box(CY0+.02,CY1-.02,0,CD-.06,0,.091,'dark','cnp',.002);e.box(CY0-.01,CY1+.01,0,CD+.02,CH-.04,CH,'top','cnt',.008,seg=3)
q=(CY1-CY0)/4
for i in range(4):front(e,CY0+i*q,CY0+(i+1)*q,CD,.10,.66,'cab','l' if i%2 else 'r');front(e,CY0+i*q,CY0+(i+1)*q,CD,.665,.855,'cab','u',shaker=False)
# органайзер: три ящичка без крышек
OY=-.42
for i in range(3):
    y=OY+.15-i*.15;p=lambda a,d,z:e.p(a,d,z)
    for a0,a1,d0,d1 in((y-.07,y+.07,.20,.206),(y-.07,y+.07,.334,.34),(y-.07,y-.064,.20,.34),(y+.064,y+.07,.20,.34)):e.box(a0,a1,d0,d1,CH,CH+.045,'teal','og',.002)
    e.box(y-.068,y+.068,.202,.338,CH,CH+.005,'pw','ogb',0);paper('pl%d'%(i+1),e.p(y,.3412,CH+.023),.125,.04,(-1,0,0))
# блюдце с таблетками
lathe('dish',[(0,0),(.075,0),(.082,.006),(.095,.016),(.093,.018),(.078,.009),(0,.006)],e.p(-.95,.27,CH),'cab',40)
for i,(k,da,dd) in enumerate((('w',.035,.03),('r',-.035,.03),('b',.035,-.035),('g',-.035,-.035))):lathe('pil_'+k,[(0,0),(.017,0),(.0205,.003),(.0205,.008),(.017,.011),(0,.012)],e.p(-.95+da,.27+dd,CH+.0085),'p'+k,28,'d');o=D.objects['pil_'+k];o['dyn']='';join([o],'pil_'+k,e.p(-.95+da,.27+dd,CH+.0085),'d')
# аптечка
mb=parts('medical_box',e.p(.25,.26,CH),-90,.92,{'boxL':(('medical_box_lid',),lambda a,b:(b[0],(a[1]+b[1])/2,a[2]))},'mbox');print('крышка',bb(D.objects['boxL']),'короб',bb(D.objects['mbox']))
paper('note3',(.7,-1.0,1.1),.19,.13,(0,-.0001,1))
# полка над тумбами: склянки
e.box(-1.45,.52,0,.20,1.62,1.645,'hw','sh1',.004);e.box(-1.45,.52,0,.20,1.98,2.005,'hw','sh2',.004)
for a in(-1.45,-.475,.496):e.box(a,a+.024,0,.198,1.50,2.12,'hw','shv',.004)
def bottle(p,r,h,m,cap='pw'):lathe('bt',[(0,0),(r,0),(r,h*.68),(r*.45,h*.82),(r*.45,h*.88),(0,h*.88)],p,m,22);lathe('bc',[(0,h*.86),(r*.55,h*.86),(r*.55,h),(0,h)],p,cap,18);lathe('bl',[(r+.0006,h*.18),(r+.0006,h*.55)],p,'pw',22)
for z in(1.645,2.005):
    a=-1.38
    while a<.46:
        if abs(a+.463)<.05:a+=.09;continue
        if random.random()<.68:bottle(e.p(a,.09+random.uniform(-.01,.02),z),random.uniform(.026,.04),random.uniform(.11,.20),random.choice(['amber','amber','teal','pw','pb']),random.choice(['pw','black']));a+=random.uniform(.085,.10)
        else:
            m_=random.choice(['teal','pw','pb','pr']);H=random.uniform(.08,.15);e.box(a-.03,a+.05,.05,.13,z,z+H,m_,'bx',.002);e.box(a-.0303,a+.0503,.0497,.1303,z+H*.55,z+H*.75,'pw' if m_!='pw' else 'teal','bxs',0);a+=.12
# --- высокий шкаф
KY0,KY1,KD,KH=.80,1.42,.42,1.92
for a0,a1,z0,z1 in((KY0,KY0+.02,0,KH),(KY1-.02,KY1,0,KH),(KY0+.02,KY1-.02,KH-.02,KH),(KY0+.02,KY1-.02,.08,.10),(KY0+.02,KY1-.02,.62,.635),(KY0+.02,KY1-.02,1.06,1.075),(KY0+.02,KY1-.02,1.48,1.495)):e.box(a0,a1,0,KD-.002,z0,z1,'cab','kb',.003)
e.box(KY0+.02,KY1-.02,0,.01,.1,KH-.02,'cab','kbk',0)
L=front(e,KY0,KY1,KD+.018,.10,KH-.002,'cab',None,shaker=True);L+=[e.cyl((KY0+.05,KD+.045,1.02),(KY0+.05,KD+.045,1.20),.007,'steel'),e.cyl((KY0+.05,KD+.016,1.04),(KY0+.05,KD+.045,1.04),.005,'steel'),e.cyl((KY0+.05,KD+.016,1.18),(KY0+.05,KD+.045,1.18),.005,'steel'),e.box(1.06,1.16,KD+.012,KD+.0195,1.44,1.54,'teal','plq',.004),e.box(1.10,1.12,KD+.0195,KD+.0215,1.455,1.525,'pw','cr',0),e.box(1.075,1.145,KD+.0195,KD+.0215,1.48,1.50,'pw','cr',0)];join(L,'cabD',e.p(KY1-.003,KD,0),'d')
for z in(.635,1.495):
    a=KY0+.09
    while a<KY1-.06:bottle(e.p(a,.16,z),.034,random.uniform(.13,.2),random.choice(['amber','teal','pw']));a+=.10
box(e.p(0,.30,0)[0],e.p(0,.06,0)[0],KY0+.35,KY1-.06,1.075,1.13,'sheet','twl',.02,seg=4);mdl('medical_tape',e.p(KY0+.10,.12,1.075),0,1.3,'tp',dec=1)
key('keyG','gold',(.7,-.6,1.1),1)
# умывальник не нужен: ширма у кушетки
for x0,yy in((-2.72,.04),(-2.20,.10),(-1.68,.02)):
    x1=x0+.5
    for x in(x0,x1):cyl((x,yy,.06),(x,yy,1.62),.012,'steel');box(x-.014,x+.014,yy-.16,yy+.16,.045,.065,'steel','sft',.004)
    for z in(.22,1.60):cyl((x0,yy,z),(x1,yy,z),.010,'steel')
    P=[];F=[];n_=60
    for i in range(n_+1):
        a=i/n_;P+= [(x0+.02+a*.46,yy+.016*math.sin(a*2*math.pi*9),.24),(x0+.02+a*.46,yy+.010*math.sin(a*2*math.pi*9),1.585)]
    for i in range(n_):F.append((2*i,2*i+2,2*i+3,2*i+1))
    me=D.meshes.new('scr');me.from_pydata(P,[],F);o=D.objects.new('scr',me);S.collection.objects.link(o);fin(o,'scr','scr',smooth=True);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.003;ap(o)
tubes((-1.1,1.1),-1.0,1.2,RZ,34,(.96,.98,1))
world('residential_garden',60,1.9);sun((.35,-1,-.62),4.2,(1,.92,.82));skylight(n,WN[0]+.05,WN[1]-.05,1.05,2.2,55)
light('AREA','hall',(2.05,-RY-1.2,2.4),26,(.95,.97,1),size=.8)
finish('k6.blend')
