exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=3.0,2.6,2.95;random.seed(11)
once('laminate_floor_02_diff.jpg','ofloor.jpg',(170,132,98),.1,.8);once('painted_plaster_wall_diff.jpg','owall.jpg',(222,222,216),.05,.25);once('walnut_veneer_diff.jpg','owood.jpg',(120,80,54),.3,1.0);once('velour_velvet_diff.jpg','orug.jpg',(34,66,84),0,.9,512)
viewmat('modern_buildings_2',.27,.60,.26,.60);ledm()
M.update(ofl=mat('ofl',tex='ofloor',nor='laminate_floor_02',rough=.4),owall=mat('owall',tex='owall',nor='painted_plaster_wall',rough=.9),wd=mat('wd',tex='owood',nor='walnut_veneer',rough=.42),orug=mat('orug',tex='orug',nor='velour_velvet',rough=1),stl=mat('stl',(.52,.54,.55),.32,1),stl2=mat('stl2',(.28,.30,.32),.4,1),blk=mat('blk',(.022,.024,.027),.42),scr=mat('scr',(.012,.05,.07),.18),grn=mat('grn',(.03,.17,.155),.5),navy=mat('navy',(.02,.07,.15),.5),wht=mat('wht',(.78,.79,.78),.35),key=mat('key',(.10,.11,.12),.5),slat=mat('slat',(.34,.23,.15),.5),b1=mat('b1',(.02,.20,.18),.42),b2=mat('b2',(.02,.09,.25),.42),b3=mat('b3',(.35,.04,.05),.42),b4=mat('b4',(.20,.21,.22),.42),b5=mat('b5',(.30,.16,.06),.42),mug=mat('mug',(.74,.74,.70),.2))
WN=(-1.6,1.5,.80,2.45);D0=(1.80,2.68,0,2.06)
W=shell(RX,RY,RZ,'owall','ofl',{'w':[WN],'s':[D0]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(w,*WN,mul=3,sill=.15);view(w,-3.4,3.4,-1.0,3.8);door(*D0[:2],2.06,RY,m='wd',hall='orug')
# реечная стена за столом
n.box(-2.05,.75,0,.012,.10,2.86,'blk','slb',0)
for i in range(56):a=-2.05+.012+i*.05;n.box(a,a+.030,.012,.034,.10,2.86,'wd','slt',.002)
o=box(-1.9,.9,-1.05,1.05,0,.010,'orug','rug',.003)
# --- стол директора
X0,X1,Y0,Y1,TH=-1.50,.35,1.10,1.82,.76
box(X0,X1,Y0,Y1,TH-.045,TH,'wd','dt',.008,seg=3);box(X0+.06,X1-.06,Y0+.06,Y0+.08,.22,TH-.045,'wd','dp',.003);front(type('K',(),dict(box=lambda s,a0,a1,d0,d1,z0,z1,m,n='b',bev=.004,**k:box(a0,a1,Y0+.06-d1,Y0+.06-d0,z0,z1,m,n,bev,**k),cyl=lambda s,a,b,r,m,**k:cyl((a[0],Y0+.06-a[1],a[2]),(b[0],Y0+.06-b[1],b[2]),r,m,**k),p=lambda s,a,d,z:(a,Y0+.06-d,z)))(),X0+.30,X1-.30,0,.26,.68,'wd',None,shaker=True) if False else None
for x in(X0+.03,X1-.09):box(x,x+.06,Y0+.04,Y1-.04,0,TH-.045,'blk','dl',.006)
mx,my=-.58,1.48;box(mx-.13,mx+.13,my-.09,my+.09,TH,TH+.012,'stl2','ms',.005);box(mx-.025,mx+.025,my+.02,my+.045,TH+.01,TH+.24,'stl2','mn',.004);box(mx-.36,mx+.36,my-.012,my+.020,TH+.14,TH+.58,'blk','mo',.008,seg=3);paper('mscr',(mx,my-.0135,TH+.365),.68,.40,(0,-1,0))
box(mx-.22,mx+.22,my-.27,my-.13,TH,TH+.014,'blk','kb',.005)
for r in range(4):
    for i in range(14-(r==3)*6):a=mx-.208+i*.0298+(r==3)*.09;box(a,a+.026,my-.262+(3-r)*.032,my-.234+(3-r)*.032,TH+.013,TH+.0185,'key','kk',.0015)
lathe('mou',[(0,0),(.030,0),(.032,.010),(.024,.026),(0,.031)],(mx+.31,my-.20,TH),'blk',26);o=D.objects['mou'];o.data.transform(Matrix.Translation((mx+.31,my-.2,TH))@Matrix.Diagonal((.85,1.35,1,1))@Matrix.Translation((-(mx+.31),-(my-.2),-TH))) if o.matrix_basis==Matrix() else None
lathe('mugg',[(0,0),(.036,0),(.040,.006),(.041,.092),(.0385,.094),(.036,.088),(.034,.012),(0,.010)],(.12,1.34,TH),'mug',34);paper('note1',(-1.18,1.30,TH+.0012),.20,.145,(0,-.0001,1));mdl('desk_lamp_arm_01',(-1.32,1.62,TH),-50,.62,'dlm',dec=.4);mdl('stationery_supplies',(.10,1.62,TH),0,.8,'stt',dec=.4);mdl('office_notepads',(-.02,1.22,TH),20,.7,'npd',dec=.5)
mdl('modern_arm_chair_01',(-.95,.35,.01),0,.88,'arm',dec=.5)
# --- полка с папками на восточной стене
SY0,SY1=-.80,1.10;e.box(SY0,SY1,.0,.32,1.10,1.13,'wd','sh',.004);e.box(SY0,SY1,.0,.32,1.62,1.65,'wd','sh',.004);e.box(SY0,SY0+.03,0,.32,1.13,1.62,'wd','sh',.004);e.box(SY1-.03,SY1,0,.32,1.13,1.62,'wd','sh',.004);e.box(SY0,SY1,0,.012,1.13,1.62,'blk','shb',0)
e.box(SY0,SY1,0,.42,.10,.72,'wd','lo',.006);e.box(SY0+.03,SY1-.03,.0,.38,0,.10,'blk','lop',.002)
for i in range(3):a=SY0+.01+i*.63;e.box(a,a+.615,.42,.438,.115,.705,'wd','lof',.004);e.box(a+.25,a+.365,.438,.450,.62,.632,'stl','loh',.002)
for i in range(5):
    y=.15+(2-i)*.27;x0,_,z0=e.p(0,.0,1.1305);L=[box(x0-.30,x0-.03,y-.058,y+.058,z0,z0+.33,'b%d'%(i+1),'bd',.006,seg=2),cyl((x0-.302,y,z0+.055),(x0-.296,y,z0+.055),.016,'stl',v=22)];join(L,'bd%d'%(i+1),(x0-.165,y,z0),'d');paper('bl%d'%(i+1),(x0-.3015,y,z0+.21),.102,.15,(-1,0,0))
mdl('potted_plant_04',e.p(.92,.22,.72),0,1.1,'pp4',dec=.7);mdl('mantel_clock_01',e.p(.10,.22,1.65),-90,.9,'mcl',dec=.35);mdl('book_encyclopedia_set_01',e.p(-.45,.2,.72),-90,.9,'enc',dec=.6);mdl('ceramic_vase_01',e.p(.85,.18,1.65),0,.8,'vs',dec=.5)
# --- календарь: семь дней, справа налево
KX,KZ=-.55,1.62;s.box(KX-.70,KX+.70,0,.022,KZ-.42,KZ+.42,'wht','cb',.006);s.box(KX-.70,KX+.70,.022,.028,KZ+.22,KZ+.42,'grn','cbh',.002);paper('cal',s.p(KX,.0295,KZ+.32),1.2,.17,(0,1,0))
for i in range(7):
    r=i//4;q=i%4;x=KX-.51+q*.34+(.17 if r else 0);z=KZ+.10-r*.27;join([s.box(x-.155,x+.155,.022,.034,z-.115,z+.115,'stl2','dy',.004)],'dy%d'%(i+1),s.p(x,.028,z+.115),'d');paper('dt%d'%(i+1),s.p(x,.0355,z),.29,.21,(0,1,0))
s.box(KX-.70,KX+.70,0,.10,KZ-.50,KZ-.475,'wd','cs',.003);paper('note2',s.p(KX+.35,.06,KZ-.40),.20,.14,(0,1,.15))
# --- сейф
ZX,ZB=1.02,.52;s.box(ZX-.36,ZX+.36,.02,.52,0,ZB,'wd','sc',.006);s.box(ZX-.345,ZX+.345,.52,.536,.03,ZB-.02,'wd','scf',.004);s.box(ZX-.06,ZX+.06,.536,.548,.40,.412,'stl','sch',.002)
a0,a1,z0,z1=ZX-.26,ZX+.26,ZB,ZB+.50
for q in((a0,a1,.05,.075,z0,z1),(a0,a0+.03,.075,.47,z0,z1),(a1-.03,a1,.075,.47,z0,z1),(a0+.03,a1-.03,.075,.47,z0,z0+.03),(a0+.03,a1-.03,.075,.47,z1-.03,z1)):s.box(*q,'stl2','sf',.004)
L=[s.box(a0+.004,a1-.004,.471,.505,z0+.004,z1-.004,'stl2','sd',.006,seg=2),s.cyl((ZX+.02,.504,z0+.27),(ZX+.02,.522,z0+.27),.048,'stl',v=40),s.cyl((ZX+.02,.52,z0+.27),(ZX+.02,.548,z0+.27),.030,'blk',v=32),s.box(a0+.05,a0+.075,.505,.535,z0+.20,z0+.34,'stl','sh',.005)];join(L,'sfd',s.p(a1-.004,.488,z0+.25),'d')
# --- у окна и по углам
mdl('sofa_03',(-2.45,-.1,.0),90,.80,'sofa',dec=.6);mdl('modern_coffee_table_01',(-1.55,-.35,.010),90,.85,'ctb',dec=.6);mdl('potted_plant_02',(-2.5,2.05,0),0,1.05,'plant',dec=.11);mdl('potted_plant_02',(2.45,2.0,0),60,1.05,'plan2',dec=.11);mdl('metal_trash_can',(.75,1.75,0),0,.0001,'zz') if False else None;print('диван',bb(D.objects['sofa']),'столик',bb(D.objects['ctb']))
mdl('fancy_picture_frame_01',(-2.0,-2.585,1.65),180,.001,'zz') if False else None
key('keyG','gold',(.7,-.6,1.1),1)
for x in(-1.0,1.1):
    for y in(-1.1,.9):box(x-.30,x+.30,y-.30,y+.30,RZ-.012,RZ-.002,'wht','pf',.002);box(x-.275,x+.275,y-.275,y+.275,RZ-.0135,RZ-.0115,'led','pl',0);light('AREA','pn',(x,y,RZ-.03),24,(1,.96,.90),size=.55)
light('AREA','cll',s.p(KX,.5,2.7),4,(1,.95,.88),shape='RECTANGLE',size=1.2,size_y=.1)
world('modern_buildings_2',0,1.8);sun((1,.28,-.55),4.5,(1,.93,.82));skylight(w,WN[0]+.1,WN[1]-.1,.9,2.4,110)
light('AREA','hall',(2.24,-RY-1.2,2.4),26,(1,.95,.88),size=.8)
finish('k11.blend')
