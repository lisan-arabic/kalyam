import os
exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=3.3,2.7,3.3;random.seed(9)
once('marble_01_diff.jpg','pfloor.jpg',(190,197,201),.05,1.0);once('painted_plaster_wall_diff.jpg','pwall.jpg',(218,221,220),.05,.25);once('oak_veneer_01_diff.jpg','poak.jpg',(186,146,104),.3,.9)
ledm()
if os.path.exists(B+'t/apron.jpg'):M['view']=mat('view',tex='apron',nor=0,rough=1)
else:viewmat('aviation_museum',.635,.885,.345,.60)
M.update(afl=mat('afl',tex='pfloor',nor=0,rough=.16),awall=mat('awall',tex='pwall',nor='painted_plaster_wall',rough=.9),oak=mat('oak',tex='poak',nor='oak_veneer_01',rough=.45),stl=mat('stl',(.55,.57,.58),.30,1),stl2=mat('stl2',(.34,.36,.38),.36,1),blk=mat('blk',(.022,.024,.027),.42),rub=mat('rub',(.035,.037,.040),.75),teal=mat('teal',(.02,.20,.19),.45),navy=mat('navy',(.02,.07,.15),.5),scr=mat('scr',(.012,.05,.07),.18),wht=mat('wht',(.80,.81,.80),.35),cR=mat('cR',(.42,.045,.04),.33),cB=mat('cB',(.03,.13,.36),.33),cG=mat('cG',(.03,.24,.14),.33),steel=mat('steel',(.6,.62,.64),.2,1),blu=mat('blu',(.10,.36,.62),.15),ylw=mat('ylw',(.74,.50,.06),.45))
WN=(-1.9,1.9,.42,2.78);D0=(2.02,2.90,0,2.08)
W=shell(RX,RY,RZ,'awall','afl',{'w':[WN],'s':[D0]},.6);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(w,*WN,mul=3,sill=.12);view(w,-3.7,3.7,-.9,3.6);door(*D0[:2],2.08,RY,m='wht',hall='oak')
s.box(D0[0]-.09,D0[1]+.09,0,.05,2.22,2.52,'navy','gs',.006);paper('sgG',s.p((D0[0]+D0[1])/2,.0515,2.37),.92,.26,(0,1,0))
# --- табло
BX,BZ=-.75,2.18;n.box(BX-1.42,BX+1.42,0,.085,BZ-.66,BZ+.66,'blk','bf',.012,seg=3);paper('brd',n.p(BX,.0865,BZ),2.72,1.20,(0,-1,0))
# --- стойка регистрации
n.box(.98,1.95,.32,.92,.10,1.00,'oak','ds',.006);n.box(1.02,1.91,.36,.88,0,.101,'blk','dsp',.002);n.box(.95,1.98,.28,.96,1.00,1.04,'wht','dst',.010,seg=3);n.box(1.0,1.93,.921,.935,.18,.92,'teal','dsf',.003);n.box(1.0,1.93,.934,.940,.52,.535,'steel','dsl',.002)
paper('note1',n.p(1.62,.74,1.0412),.20,.145,(0,-.0001,1))
cyl(n.p(1.22,.55,1.04),n.p(1.22,.55,1.20),.014,'stl2');n.box(1.13,1.31,.47,.63,1.04,1.052,'stl2','mb',.004);o=box(-.24,.24,-.012,.012,-.15,.15,'blk','mon',.006);o.data.transform(Matrix.Translation(n.p(1.22,.53,1.33))@Matrix.Rotation(math.radians(8),4,'X'));o=box(-.227,.227,-.0135,-.0125,-.137,.137,'scr','mos',0);o.data.transform(Matrix.Translation(n.p(1.22,.53,1.33))@Matrix.Rotation(math.radians(8),4,'X'))
n.box(1.0,1.93,0,.02,1.75,2.10,'teal','dsg',.004);paper('sgA',n.p(1.465,.0215,1.925),.86,.29,(0,-1,0))
# --- автомат с посадочными
KX=.35;n.box(KX-.24,KX+.24,.22,.52,.06,1.12,'wht','kk',.02,seg=4);n.box(KX-.28,KX+.28,.16,.58,0,.06,'stl2','kb',.01);n.box(KX-.20,KX+.20,.519,.526,.20,.86,'teal','kkf',.003)
o=box(-.25,.25,-.03,.03,-.20,.20,'blk','ksc',.012,seg=3);T_=Matrix.Translation(n.p(KX,.40,1.36))@Matrix.Rotation(math.radians(-16),4,'X');o.data.transform(T_);cyl(n.p(KX,.38,1.10),n.p(KX,.38,1.26),.05,'stl2')
nr=(T_.to_3x3()@V((0,-1,0)));pp=T_@V((0,-.0315,0));paper('kscr',tuple(pp),.46,.36,tuple(nr))
n.box(KX-.10,KX+.10,.515,.53,.955,.985,'blk','kst',.002);join([n.box(KX-.088,KX+.088,.50,.59,.9685,.9705,'pages','bp',.0003)],'pass',n.p(KX,.53,.97),'d')
# --- лента багажа
Y0,Y1=-1.55,2.0;e.box(Y0,Y1,.12,.86,.06,.40,'stl2','bl',.01);e.box(Y0-.02,Y1+.02,.10,.88,.40,.47,'stl','blr',.02,seg=3);e.box(Y0+.03,Y1-.03,.17,.81,.468,.478,'rub','blt',.002)
for i in range(24):y=Y0+.10+i*(Y1-Y0-.2)/23;e.box(y-.003,y+.003,.18,.80,.4775,.4805,'blk','bls',0)
for y in(Y0+.15,.2,Y1-.15):e.box(y-.05,y+.05,.2,.78,0,.061,'blk','blf',.003)
e.box(Y0-.02,Y1+.02,0,.03,1.72,2.02,'navy','bsg',.004);paper('sgB',e.p(.22,.0315,1.87),1.3,.24,(-1,0,0))
def trolley(nm,y,big,m):
    h,wd,dp=(.62,.44,.27) if big else (.42,.31,.20);x0,_,z0=e.p(0,.49,.482);L=[]
    L.append(box(x0-dp/2,x0+dp/2,y-wd/2,y+wd/2,z0+.035,z0+.035+h,m,'cs',.045 if big else .035,seg=5))
    k=7 if big else 5
    for i in range(k):
        a=y-wd/2+.055+i*(wd-.11)/(k-1)
        for sx in(-1,1):L.append(box(x0+sx*dp/2-.006,x0+sx*dp/2+.006,a-.009,a+.009,z0+.10,z0+h-.03,m,'cr',.005,seg=2))
    L.append(box(x0-.004,x0+.004,y-wd/2-.002,y+wd/2+.002,z0+.05,z0+h+.02,'blk','cz',.003))
    for a in(y-wd/2+.06,y+wd/2-.06):
        for q in(-1,1):L.append(cyl((x0+q*(dp/2-.05),a-.013,z0+.018),(x0+q*(dp/2-.05),a+.013,z0+.018),.018,'blk',v=16))
    t=z0+.035+h;L+=[cyl((x0+.03,y-.07,t-.01),(x0+.03,y-.07,t+.12),.006,'stl',v=10),cyl((x0+.03,y+.07,t-.01),(x0+.03,y+.07,t+.12),.006,'stl',v=10),box(x0+.016,x0+.044,y-.085,y+.085,t+.11,t+.135,'blk','ch',.008,seg=3)]
    for q in(-.045,.045):L.append(box(x0-dp/2-.004,x0-dp/2+.012,y+q-.006,y+q+.006,z0+h*.62,z0+h*.62+.03,'blk','hh',.003))
    L.append(box(x0-dp/2-.016,x0-dp/2-.004,y-.055,y+.055,z0+h*.62+.012,z0+h*.62+.028,'blk','hh',.004));join(L,nm,(x0,y,z0),'d')
for i,(m,b) in enumerate((('cR',1),('cB',0),('cG',1),('cR',0),('cB',1),('cG',0))):trolley('bg%d'%(i+1),-1.22+i*.585,b,m)
key_=lambda:0
join([box(.4,.488,-.9,-.775,1.0,1.008,'navy','ps',.002),box(.405,.483,-.897,-.778,1.0015,1.0065,'pages','ps',.0005),box(.42,.468,-.865,-.815,1.0078,1.0085,'gold','pse',.0002)],'pspt',(.444,-.837,1.0),'d')
# --- кресла ожидания: три ряда по три, лицом к табло и стойке
SX=(-2.05,-1.10,-.15)
for r,x in enumerate(SX):
    cyl((x,-.98,.36),(x,.98,.36),.028,'stl')
    for y in(-.62,.62):cyl((x,y,.36),(x,y,.05),.024,'stl');box(x-.26,x+.26,y-.025,y+.025,0,.045,'stl2','sl',.012,seg=2)
    for k in range(3):
        y=(k-1)*.62;P=[];nu,nv=9,17
        def f(u,v):
            a=-.27+.54*u
            if v<.5:q=v/.5;px=.24-.44*q;pz=.415+.018*math.cos(q*math.pi*2)-.035*q
            elif v<.62:q=(v-.5)/.12;px=-.20-.035*math.sin(q*math.pi/2);pz=.398+.06*q
            else:q=(v-.62)/.38;px=-.235-.09*q;pz=.458+.46*q
            return (x+px+.02*(1-(2*u-1)**2)*(1 if v>.55 else 0)*-1,y+a*(1-.10*max(0,v-.8)/.2),pz-.012*(1-(2*u-1)**2)*(1 if v<.5 else 0))
        for j in range(nv+1):
            for i in range(nu+1):P.append(f(i/nu,j/nv))
        F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
        me=D.meshes.new('seat');me.from_pydata(P,[],F);o=D.objects.new('seat',me);S.collection.objects.link(o);fin(o,'navy','seat',smooth=True);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.035;q.offset=0;ap(o)
        nr=V((.46,0,.09)).normalized();paper('st%d%d'%(r+1,k+1),(x-.292+nr.x*.024,y,.80+nr.z*.024),.15,.12,tuple(nr))
    for y in(-.93,-.31,.31,.93):cyl((x+.18,y,.60),(x-.20,y,.60),.013,'blk');cyl((x-.02,y,.36),(x-.02,y,.60),.011,'stl')
    cyl((x,1.10,0),(x,1.10,.95),.014,'stl');cyl((x,1.10,0),(x,1.10,.012),.10,'stl2',v=32);box(x-.011,x+.004,1.0,1.20,.95,1.15,'navy','rw',.004);paper('rw%d'%(r+1),(x+.0055,1.10,1.05),.18,.18,(1,0,0))
# --- досмотр у южной стены
TX0,TX1=-1.95,1.35;s.box(TX0,TX1,.14,.80,.74,.79,'stl2','xt',.008);s.box(TX0+.02,TX1-.02,.20,.74,.789,.797,'rub','xb',.002)
for x in(TX0+.12,TX1-.12,-.45):
    for d in(.20,.74):s.cyl((x,d,0),(x,d,.745),.022,'stl')
s.box(-1.72,-.88,.08,.86,.60,1.42,'wht','xr',.04,seg=4);s.box(-.884,-.868,.18,.76,.80,1.18,'blk','xo',.004)
for i in range(9):a=.20+i*.0605;s.box(-.868,-.862,a,a+.055,.80,1.175,'rub','xs',0)
s.box(-1.62,-.98,.859,.866,.98,1.30,'teal','xf',.004);paper('sgX',s.p(-1.30,.8675,1.14),.60,.27,(0,1,0))
s.box(-1.14,-.98,.40,.56,1.42,1.47,'stl2','xl',.004);s.cyl((-1.06,.48,1.47),(-1.06,.48,1.55),.035,'ylw')
TY=-.36;s.box(TY-.0,TY+1.28,.22,.72,.797,.805,'stl','tr',.004)
for q in((TY,TY+1.28,.22,.235),(TY,TY+1.28,.705,.72),(TY,TY+.015,.235,.705),(TY+1.265,TY+1.28,.235,.705)):s.box(q[0],q[1],q[2],q[3],.803,.845,'stl','trs',.004)
OB=[(TY+.13,.47),(TY+.33,.47),(TY+.55,.47),(TY+.76,.47),(TY+.96,.47),(TY+1.15,.47)];Z0=.8055
def at(i,z=Z0):return s.p(OB[i][0],OB[i][1],z)
lathe('ob1',[(0,0),(.032,0),(.034,.006),(.033,.10),(.034,.13),(.028,.165),(.0125,.19),(.0125,.198),(.0155,.199),(.0155,.216),(0,.218)],at(0),'blu',28,'d')
x,y,z=at(1);L=[]
for q in(-1,1):
    o=box(-.0055,.0055,-.004,.105,z+.004+q*.0012,z+.0062+q*.0012,'steel','sc',.0008);o.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(q*.20,4,'Z'));L.append(o)
    bpy.ops.mesh.primitive_torus_add(major_radius=.021,minor_radius=.0052,major_segments=24,minor_segments=8,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((x,y,z+.0055))@Matrix.Rotation(q*.20,4,'Z')@Matrix.Translation((q*.012,-.030,0))@Matrix.Diagonal((.85,1.25,1,1)));t.matrix_basis.identity();L.append(fin(t,'cR','sch',smooth=True))
L.append(cyl((x,y,z+.002),(x,y,z+.0095),.005,'stl2',v=14));o=join(L,'ob2',(x,y,z),'d');o.data.transform(Matrix.Diagonal((1.35,1.35,1.2,1)))
x,y,z=at(2);join([box(x-.07,x+.07,y-.10,y+.10,z,z+.005,'teal','bo',.001),box(x-.066,x+.068,y-.096,y+.096,z+.005,z+.031,'pages','bo',.001),box(x-.07,x+.07,y-.10,y+.10,z+.031,z+.036,'teal','bo',.001),box(x-.0715,x-.066,y-.10,y+.10,z+.001,z+.035,'teal','bo',.002)],'ob3',(x,y,z),'d')
mdl('Camera_01',at(3),180,.85,'ob4','d',dec=.3);mdl('alarm_clock_01',at(4),180,.75,'ob5','d',dec=.45);mdl('fishermans_hat',at(5),20,.70,'ob6','d',dec=.5)
for i in(4,5,6):o=D.objects.get('ob%d'%i);print('ob%d'%i,o and (o.get('dyn'),bb(o)))
paper('note2',s.p(TY+.64,.0035,1.42),.34,.24,(0,1,0));s.box(TY+.45,TY+.83,0,.003,1.28,1.56,'navy','nbk',.001)
# корзина для запрещённого
s.box(.96+.02,.96+.30,.26,.68,.797,.803,'cR','bi',.002)
for q in((.98,1.26,.26,.268),(.98,1.26,.672,.68),(.98,.988,.268,.672),(1.252,1.26,.268,.672)):s.box(q[0],q[1],q[2],q[3],.80,.93,'cR','bi',.003)
# ящик дежурного с ключом
gx=1.62;s.box(gx-.16,gx+.16,0,.012,1.24,1.62,'stl2','gb',.002)
for q in((gx-.16,gx-.152,1.24,1.62),(gx+.152,gx+.16,1.24,1.62),(gx-.152,gx+.152,1.24,1.248),(gx-.152,gx+.152,1.612,1.62)):s.box(q[0],q[1],.012,.11,q[2],q[3],'stl2','gb',.002)
s.cyl((gx,.012,1.51),(gx,.05,1.51),.004,'stl');join([s.box(gx-.158,gx+.158,.110,.124,1.242,1.618,'teal','gd',.004),s.box(gx-.13,gx-.115,.124,.140,1.40,1.46,'stl','gd',.003)],'gdr',s.p(gx+.158,.117,1.43),'d')
mdl('potted_plant_02',(-2.75,2.25,0),0,1.05,'plant',dec=.11);mdl('potted_plant_02',(-2.75,-2.2,0),120,1.05,'plan2',dec=.11);mdl('korean_fire_extinguisher_01',(3.05,-2.35,0),-90,.9,'ext',dec=.5);mdl('wall_clock',e.p(.22,.03,2.52),-90,1.2,'clk',dec=.7)
key('keyG','gold',(.7,-.6,1.1),1)
tubes([-1.4,.9],-1.7,1.7,RZ,34);light('AREA','brl',n.p(BX,1.0,3.1),10,(.95,.98,1),shape='RECTANGLE',size=2.6,size_y=.15)
world('aviation_museum',0,1.6);sun((1,.30,-.55),6.5,(1,.95,.86));skylight(w,WN[0]+.1,WN[1]-.1,.6,2.7,150)
light('AREA','hall',(2.46,-RY-1.2,2.4),26,(1,.97,.92),size=.8)
finish('k9.blend')
