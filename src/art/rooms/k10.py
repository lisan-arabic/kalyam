exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=3.2,2.7,3.5;random.seed(10)
once('brick_floor_003_diff.jpg','sfloor.jpg',(172,160,146),.05,.7);once('painted_plaster_wall_diff.jpg','swall.jpg',(222,214,198),.05,.3);once('white_sandstone_bricks_03_diff.jpg','sbrk.jpg',(196,178,152),.05,.8);once('walnut_veneer_diff.jpg','swood.jpg',(112,72,46),.3,1.0);once('oak_veneer_01_diff.jpg','soak.jpg',(190,150,106),.3,.9)
viewmat('bloem_train_track_clear',.43,.77,.37,.73);ledm()
M.update(sfl=mat('sfl',tex='sfloor',nor='brick_floor_003',rough=.6),swall=mat('swall',tex='swall',nor='painted_plaster_wall',rough=.9),brk=mat('brk',tex='sbrk',nor='white_sandstone_bricks_03',rough=.9),wd=mat('wd',tex='swood',nor='walnut_veneer',rough=.45),oak=mat('oak',tex='soak',nor='oak_veneer_01',rough=.5),stl=mat('stl',(.50,.52,.53),.34,1),stl2=mat('stl2',(.30,.32,.34),.4,1),blk=mat('blk',(.022,.024,.027),.42),grn=mat('grn',(.018,.13,.11),.42),dgr=mat('dgr',(.012,.075,.068),.45),iv=mat('iv',(.78,.74,.64),.5),navy=mat('navy',(.02,.07,.15),.5),scr=mat('scr',(.012,.05,.07),.18),brass=mat('brass',(.62,.42,.20),.28,1),baize=mat('baize',(.10,.19,.075),.95),grv=mat('grv',(.32,.29,.25),.95),cR=mat('cR',(.42,.045,.04),.35),cB=mat('cB',(.03,.13,.36),.35),wht=mat('wht',(.80,.81,.80),.35),rf=mat('rf',(.36,.10,.06),.7),leaf=mat('leaf',(.05,.15,.04),.9))
WN=(-1.75,1.75,.85,2.75);D0=(1.95,2.83,0,2.08)
W=shell(RX,RY,RZ,'swall','sfl',{'w':[WN],'s':[D0]},.55);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(w,*WN,mul=3,sill=.16);view(w,-3.6,3.6,-1.3,3.7);door(*D0[:2],2.08,RY,m='grn',hall='oak')
H=1.05
def dado(k,a0,a1,h=H):quad([k.p(a0,.006,.1),k.p(a1,.006,.1),k.p(a1,.006,h),k.p(a0,.006,h)],'brk','bq',.9,c0);k.box(a0,a1,0,.035,h,h+.05,'wd','bc',.008,seg=3)
dado(n,-RX,RX);dado(e,-RY,RY);dado(s,-RX,D0[0]-.076);dado(s,D0[1]+.076,RX);dado(w,-RY,WN[0]-.03,.80);dado(w,WN[1]+.03,RY,.80);dado(w,WN[0]-.03,WN[1]+.03,.70)
s.box(D0[0]-.09,D0[1]+.09,0,.05,2.24,2.54,'navy','gs',.006);paper('sgG',s.p((D0[0]+D0[1])/2,.0515,2.39),.92,.26,(0,1,0))
# --- табло и часы на северной стене
BX,BZ=-1.15,2.02;n.box(BX-.98,BX+.98,0,.07,BZ-.60,BZ+.60,'wd','bf',.012,seg=3);n.box(BX-.93,BX+.93,.07,.074,BZ-.55,BZ+.55,'blk','bfi',.001);paper('brd',n.p(BX,.0755,BZ),1.84,1.08,(0,-1,0))
CXX,CZ=.62,2.25;lathe('ckr',[(0,0),(.40,0),(.42,.01),(.42,.05),(.40,.065),(.375,.066),(.37,.045),(0,.045)],(0,0,0),'dgr',56);o=D.objects['ckr'];o.data.transform(Matrix.Translation(n.p(CXX,0,CZ))@Matrix.Rotation(math.radians(90),4,'X'));o.matrix_basis.identity();paper('clkf',n.p(CXX,.0465,CZ),.735,.735,(0,-1,0))
# --- стойка информации с запиской
n.box(.10,1.15,.16,.66,0,.98,'wd','ds',.006);n.box(.06,1.19,.12,.70,.98,1.02,'oak','dst',.010,seg=3)
for a in(.16,.52,.88):
    for r in((a+.0,a+.23,.18,.20),(a,a+.23,.84,.86),(a,a+.02,.20,.84),(a+.21,a+.23,.20,.84)):n.box(r[0],r[1],.66,.672,r[2],r[3],'brass','dm',.003)
paper('note1',n.p(.62,.44,1.0212),.21,.15,(0,-.0001,1));mdl('vintage_telephone_wall_clock',n.p(.98,.30,1.02),180,.55,'vt',dec=.6) if False else None;lathe('bell',[(0,0),(.045,0),(.047,.006),(.04,.010),(.042,.014),(.04,.03),(.028,.045),(.010,.053),(.006,.054),(.006,.064),(.0,.066)],n.p(.92,.42,1.02),'brass',36)
# --- камеры хранения: пять
LY0,LW,LZ0,LZ1,LD=-1.55,.44,.12,1.62,.46;LY1=LY0+LW*5
e.box(LY0-.02,LY1+.02,0,LD+.01,0,LZ0,'blk','lb',.004);e.box(LY0-.02,LY1+.02,0,LD+.02,LZ1,LZ1+.04,'dgr','lt',.006);e.box(LY0-.02,LY1+.02,0,.012,LZ0,LZ1,'dgr','lbk',0)
for i in range(6):y=LY0+i*LW;e.box(y-.010,y+.010,.0,LD,LZ0,LZ1,'dgr','ls',.002)
for i in range(5):
    a=LY0+i*LW;e.box(a+.01,a+LW-.01,.012,LD-.02,.95,.965,'dgr','lsh',.002)
    L=[e.box(a+.012,a+LW-.012,LD-.004,LD+.016,LZ0+.004,LZ1-.004,'grn','ld',.004)]
    for j in range(4):
        for z in(LZ0+.10,LZ1-.20):L.append(e.box(a+.12,a+LW-.12,LD+.0155,LD+.019,z+j*.028,z+.010+j*.028,'blk','lv',.001))
    L+=[e.box(a+LW-.075,a+LW-.055,LD+.016,LD+.040,.98,1.10,'stl','lh',.004)];nm='lk%d'%(i+1);join(L,nm,e.p(a+.012,LD+.006,.9),'d');paper('ln%d'%(i+1),e.p(a+LW/2,LD+.0175,1.29),.17,.17,(-1,0,0))
sk=sack('purse',.7,-1.0,1.1,.13,.11,.12,'navy','brass',seed=3);join(sk,'purse',(.7,-1.0,1.1),'d');paper('note2',(.7,-1.3,1.1),.20,.16,(-1,0,0))
# --- билетный автомат
KY=1.72;e.box(KY-.36,KY+.36,0,.52,.05,1.92,'grn','tm',.02,seg=4);e.box(KY-.38,KY+.38,0,.54,0,.05,'blk','tmb',.006);e.box(KY-.30,KY+.30,.52,.534,1.08,1.58,'blk','tmf',.004);paper('tscr',e.p(KY,.5355,1.33),.54,.44,(-1,0,0));e.box(KY-.30,KY+.30,.52,.53,1.66,1.84,'navy','tms',.003);paper('sgT',e.p(KY,.5315,1.75),.56,.15,(-1,0,0))
e.box(KY-.16,KY+.16,.52,.60,.80,.84,'stl2','tmt',.004);e.box(KY-.15,KY+.15,.50,.522,.84,.96,'blk','tmo',.002);e.box(KY+.20,KY+.26,.52,.535,.86,.98,'stl','tmc',.004);e.box(KY+.226,KY+.234,.534,.537,.89,.95,'blk','tmc2',0)
join([e.box(KY-.09,KY+.09,.530,.596,.8405,.8425,'pages','tk',.0003)],'tick',e.p(KY,.56,.841),'d');paper('tickt',e.p(KY,.563,.8432),.17,.06,(-.0001,0,1));D.objects['tickt']['dyn']='d'
# --- стол с железной дорогой
TX,TY,TH=-.55,.10,.80;TW,TL=.92,.62
box(TX-TW,TX+TW,TY-TL,TY+TL,TH-.05,TH,'oak','tt',.008,seg=3)
for q in((TX-TW,TX+TW,TY-TL,TY-TL+.03),(TX-TW,TX+TW,TY+TL-.03,TY+TL),(TX-TW,TX-TW+.03,TY-TL+.03,TY+TL-.03),(TX+TW-.03,TX+TW,TY-TL+.03,TY+TL-.03)):box(*q,TH,TH+.035,'wd','te',.006)
for x in(-1,1):
    for y in(-1,1):box(TX+x*(TW-.08)-.035,TX+x*(TW-.08)+.035,TY+y*(TL-.08)-.035,TY+y*(TL-.08)+.035,0,TH-.05,'wd','tl',.005)
box(TX-TW+.03,TX+TW-.03,TY-TL+.03,TY+TL-.03,TH,TH+.006,'baize','tg',.001);Z0=TH+.006
Y0,DY=TY-.50,.25;OFF=(.40,.20,.10)
def path(k,x0,sg):
    P=[];
    for i in range(15):t=i/14;P.append((x0+sg*OFF[k]*(t*t*(3-2*t)),Y0+.10+k*DY+t*DY))
    return P
def strip(P,off,wd,z0,z1,m,nm):
    V_=[];F=[]
    for i,(x,y) in enumerate(P):
        a=P[max(0,i-1)];b=P[min(len(P)-1,i+1)];d=V((b[0]-a[0],b[1]-a[1],0)).normalized();q=V((-d.y,d.x,0))
        for u,z in((off-wd,z0),(off-wd,z1),(off+wd,z1),(off+wd,z0)):V_.append((x+q.x*u,y+q.y*u,z))
    for i in range(len(P)-1):
        for j in range(3):F.append((i*4+j,(i+1)*4+j,(i+1)*4+j+1,i*4+j+1))
    F+=[(0,1,2,3),tuple(len(V_)-4+j for j in(3,2,1,0))]
    me=D.meshes.new(nm);me.from_pydata(V_,[],F);o=D.objects.new(nm,me);S.collection.objects.link(o);fin(o,m,nm)
def track(P,k):
    e_=k*.0004;strip(P,0,.030,Z0-.001,Z0+.003+e_,'grv','tr');strip(P,-.017,.0022,Z0+.002,Z0+.0115,'stl','tr');strip(P,.017,.0022,Z0+.002,Z0+.0115,'stl','tr');L=0
    for i in range(1,len(P)):
        a,b=P[i-1],P[i];d=V((b[0]-a[0],b[1]-a[1],0));m=max(1,round(d.length/.022))
        for j in range(m):
            t=(j+.5)/m;c=box(-.026,.026,-.004,.004,Z0+.002,Z0+.0065,'wd','sl',0);c.data.transform(Matrix.Translation((a[0]+d.x*t,a[1]+d.y*t,0))@Matrix.Rotation(math.atan2(d.y,d.x)-math.pi/2,4,'Z'))
track([(TX,Y0),(TX,Y0+.10)],0);X0=[TX]
for k in range(3):
    N=[]
    for x in X0:
        for sg in(-1,1):P=path(k,x,sg);track(P,k+(sg>0)*.5);N.append(P[-1][0])
    X0=N
for x in X0:
    y=Y0+.10+3*DY;box(x-.030,x+.030,y,y+.05,Z0,Z0+.022,'iv','st',.002)
# домики и деревья
def house(x,y,a,b,h,m):
    box(x-a,x+a,y-b,y+b,Z0,Z0+h,m,'ho',.002);z=Z0+h;me=D.meshes.new('hr');me.from_pydata([(x-a-.008,y-b-.008,z),(x+a+.008,y-b-.008,z),(x+a+.008,y+b+.008,z),(x-a-.008,y+b+.008,z),(x-a-.008,y,z+b*.8),(x+a+.008,y,z+b*.8)],[],[(0,1,5,4),(2,3,4,5),(0,4,3),(1,2,5),(0,3,2,1)]);o=D.objects.new('hr',me);S.collection.objects.link(o);fin(o,'rf','hr')
    for i in(-1,0,1):box(x+i*a*.6-.008,x+i*a*.6+.008,y-b-.0015,y-b+.001,Z0+h*.35,Z0+h*.75,'scr','hw',0)
house(TX-.55,TY-.36,.10,.05,.075,'iv');house(TX+.60,TY-.30,.075,.045,.065,'cB');house(TX-.70,TY-.08,.05,.045,.10,'iv')
random.seed(4)
for x,y in((-.30,-.40),(-.38,-.45),(.32,-.42),(.42,-.20),(.85,.27),(-.46,-.20),(-.80,.14),(.86,.12),(.72,-.44),(-.76,-.36),(0.02,.02),(.0,.16),(-.4,.04)):
    h=.06+random.random()*.035;cyl((TX+x,TY+y,Z0),(TX+x,TY+y,Z0+.02),.004,'wd',v=8);lathe('tre',[(0,0),(.026,.0),(.018,h*.35),(.021,h*.35),(.012,h*.68),(.014,h*.68),(0,h)],(TX+x,TY+y,Z0+.015),'leaf',14)
# паровоз
def loco():
    x,y,z=TX,Y0+.03,Z0+.0115;L=[box(x-.016,x+.016,y-.045,y+.045,z+.008,z+.014,'blk','lo',.001),cyl((x,y-.012,z+.028),(x,y+.042,z+.028),.014,'cR',v=26),cyl((x,y+.041,z+.028),(x,y+.046,z+.028),.0105,'brass',v=22),cyl((x,y+.030,z+.038),(x,y+.030,z+.060),.0048,'blk',v=16),cyl((x,y+.030,z+.058),(x,y+.030,z+.064),.007,'blk',v=16),cyl((x,y+.008,z+.038),(x,y+.008,z+.048),.006,'brass',v=16),box(x-.017,x+.017,y-.044,y-.012,z+.014,z+.050,'cB','lo',.002),box(x-.020,x+.020,y-.048,y-.008,z+.050,z+.054,'blk','lo',.002),box(x-.0175,x+.0175,y-.036,y-.020,z+.032,z+.045,'scr','lo',.001)]
    for a in(-.034,-.014,.010,.032):
        for q in(-1,1):L.append(cyl((x+q*.0145,y+a,z+.007),(x+q*.0185,y+a,z+.007),.0085 if a<.02 else .0065,'blk',v=16))
    y2=y-.105;L+=[box(x-.017,x+.017,y2-.045,y2+.045,z+.008,z+.016,'blk','lo',.001),box(x-.016,x+.016,y2-.043,y2+.043,z+.016,z+.046,'dgr','lo',.002),box(x-.018,x+.018,y2-.046,y2+.046,z+.046,z+.050,'iv','lo',.002),box(x-.0165,x+.0165,y2-.034,y2+.034,z+.028,z+.040,'scr','lo',.0005),box(x-.003,x+.003,y2+.045,y-.045,z+.009,z+.012,'blk','lo',0)]
    for a in(-.03,.03):
        for q in(-1,1):L.append(cyl((x+q*.0145,y2+a,z+.007),(x+q*.0185,y2+a,z+.007),.007,'blk',v=16))
    join(L,'loco',(x,y-.05,z),'d')
loco()
# пульт со стрелками: три рычага и кнопка
PY=TY-TL-.02;box(TX-.42,TX+.42,PY-.20,PY-.005,TH-.09,TH+.01,'wd','pu',.008,seg=3);box(TX-.40,TX+.40,PY-.185,PY-.02,TH+.0095,TH+.0125,'blk','puf',.001)
for i in range(3):
    x=TX-.29+i*.19;cyl((x,PY-.075,TH+.012),(x,PY-.075,TH+.020),.030,'stl2',v=28);L=[cyl((x,PY-.075,TH+.016),(x,PY-.075,TH+.095),.0055,'stl',v=14)];bpy.ops.mesh.primitive_uv_sphere_add(radius=.016,segments=18,ring_count=10,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((x,PY-.075,TH+.10)));L.append(fin(t,'cR','kn',smooth=True));join(L,'lv%d'%(i+1),(x,PY-.075,TH+.016),'d');paper('la%d'%(i+1),(x,PY-.148,TH+.0135),.11,.055,(0,-.0001,1))
x=TX+.29;cyl((x,PY-.09,TH+.012),(x,PY-.09,TH+.022),.044,'stl',v=32);join([cyl((x,PY-.09,TH+.020),(x,PY-.09,TH+.034),.034,'grn',v=32)],'go',(x,PY-.09,TH+.02),'d');paper('got',(x,PY-.09,TH+.0345),.045,.045,(0,-.0001,1))
# шкатулка с ключом у стола
bx,by=TX+.745,TY-.05
for q in((bx-.10,bx+.10,by-.065,by-.057),(bx-.10,bx+.10,by+.057,by+.065),(bx-.10,bx-.092,by-.057,by+.057),(bx+.092,bx+.10,by-.057,by+.057)):box(*q,Z0,Z0+.075,'wd','bo',.001)
box(bx-.10,bx+.10,by-.065,by+.065,Z0,Z0+.008,'grn','bob',.001);join([box(bx-.103,bx+.103,by-.068,by+.068,Z0+.0755,Z0+.090,'wd','bl',.003),box(bx-.012,bx+.012,by-.072,by-.066,Z0+.062,Z0+.082,'brass','bl',.001)],'blid',(bx,by+.068,Z0+.0755),'d')
key('keyG','gold',(.7,-.6,1.1),1)
# --- скамья, багаж, растения, фонари
mdl('painted_wooden_bench',s.p(-1.2,.42,0),180,1.05,'bnch');mdl('vintage_suitcase',s.p(-2.45,.45,0),20,.95,'case',dec=.7);mdl('fishermans_hat',s.p(-1.55,.42,.46),30,.8,'hat',dec=.6);mdl('potted_plant_02',(-2.7,2.25,0),0,1.0,'plant',dec=.11);mdl('korean_fire_extinguisher_01',(1.62,-2.42,0),180,.85,'ext',dec=.5)
s.box(-2.0,-.4,0,.03,1.62,2.22,'wd','mp',.008);quad([s.p(-1.96,.0315,1.66),s.p(-.44,.0315,1.66),s.p(-.44,.0315,2.18),s.p(-1.96,.0315,2.18)],'navy','mpq',.5,(-1.2,0,1.9));paper('sgS',s.p(-1.2,.0335,1.92),1.48,.48,(0,1,0))
for x,y in((-1.6,.2),(.9,.2)):
    cyl((x,y,2.92),(x,y,RZ),.010,'blk',v=12);lathe('shd',[(.045,.16),(.06,.13),(.20,.03),(.24,0),(.236,0),(.196,.026),(.056,.124),(.04,.15)],(x,y,2.78),'dgr',40);lathe('led',[(0,-.045),(.035,-.035),(.05,-.005),(.045,.025),(.02,.05),(0,.055)],(x,y,2.83),'led',20);light('SPOT','lp',(x,y,2.80),75,(1,.87,.70),spot_size=math.radians(150),spot_blend=.8,shadow_soft_size=.08);light('POINT','lp2',(x,y,2.72),10,(1,.88,.72),shadow_soft_size=.12)
light('AREA','brl',n.p(-.3,.9,3.3),10,(1,.93,.84),shape='RECTANGLE',size=3.0,size_y=.15);light('AREA','lkl',(1.9,-.4,3.3),14,(1,.92,.82),size=.6)
world('bloem_train_track_clear',0,2.0);sun((1,.32,-.55),6,(1,.90,.76));skylight(w,WN[0]+.1,WN[1]-.1,.9,2.7,130)
light('AREA','hall',(2.39,-RY-1.2,2.4),26,(1,.95,.88),size=.8)
finish('k10.blend')
