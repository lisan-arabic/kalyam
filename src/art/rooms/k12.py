# Сад: стена, лужайка, фонтан, клумбы с цветами, горшки на скамье
exec(open(__import__('os').environ['ROOM']+'/kit12.py').read())
RX,RY,RZ=3.3,2.9,2.05;random.seed(12)
once('white_sandstone_bricks_03_diff.jpg','gbrk.jpg',(206,186,156),.05,.9);once('oak_veneer_01_diff.jpg','goak.jpg',(158,118,78),.1,.6)
dome('garden_nook_r')
once('leafy_grass_diff.jpg','glawn.jpg',(96,122,48),.35,1.0);once('slab_tiles_diff.jpg','gslab.jpg',(150,142,128),.1,.55);ledm()
M.update(lawn=mat('lawn',tex='glawn',nor='leafy_grass',rough=.95),brk=mat('brk',tex='gbrk',nor='white_sandstone_bricks_03',rough=.9),slb=mat('slb',tex='gslab',nor='slab_tiles',rough=.8),wd=mat('wd',tex='goak',nor='oak_veneer_01',rough=.6),capm=mat('capm',(.55,.50,.42),.8),blk=mat('blk',(.02,.022,.024),.45),grn=mat('grn',(.018,.13,.11),.45),soil=mat('soil',(.045,.028,.018),1),wat=mat('wat',(.02,.10,.11),.05),brass=mat('brass',(.62,.42,.20),.28,1),pR=mat('pR',(.45,.06,.045),.45),pB=mat('pB',(.03,.12,.34),.4),pG=mat('pG',(.03,.24,.17),.4),pW=mat('pW',(.75,.73,.68),.5),pT=mat('pT',(.40,.15,.075),.8),pN=mat('pN',(.15,.065,.028),.6),tagm=mat('tagm',(.82,.80,.72),.6))
D0=(1.95,2.83,0,2.0)
W=shell(RX,RY,RZ,'brk','lawn',{'s':[D0]},.55,.75,plinth=False);rmo('ceil');n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
for k,L in((n,RX),(s,RX),(w,RY),(e,RY)):k.box(-L-.08,L+.08,-.14,.07,RZ,RZ+.08,'capm','cap',.014,seg=3)
for k,L in((n,RX),(w,RY),(e,RY)):k.box(-L,L,0,.05,0,.16,'capm','bs',.01)
s.box(-RX,D0[0]-.08,0,.05,0,.16,'capm','bs',.01)
door(*D0[:2],2.0,RY,m='wd',hall='slb')
rmo('dn')
for a in((D0[0]-.09,D0[0],0,2.05),(D0[1],D0[1]+.09,0,2.05)):s.box(a[0],a[1],-.12,.04,a[2],a[3],'wd','dn',.008)
rmo('hall')
g=disc('gr2',0,0,-.012,13,'lawn',.5,40)
# дорожка из плит
for i,(x,y,a,b,r) in enumerate([(2.38,-2.45,.42,.27,2),(2.30,-1.82,.40,.27,-4),(2.05,-1.22,.40,.27,12),(1.62,-.74,.38,.27,30),(1.08,-.42,.36,.26,24),(.48,-.30,.36,.26,6),(-.12,-.26,.36,.26,-4),(-.68,-.24,.34,.26,3),(1.72,-.10,.30,.27,80),(1.78,.52,.30,.27,94),(.35,.40,.36,.26,-30),(-.10,.95,.38,.26,3),(.05,-.98,.36,.26,-50),(-.35,-1.55,.38,.26,-20)]):slab('sl',x,y,a,b,0,.022+(i%4)*.003,'slb',r,i)
# фонтан
FX,FY=-2.02,-.10
disc('fd',FX,FY,.03,.95,'slb')
lathe('fnt',[(0,0),(.80,0),(.80,.06),(.74,.08),(.72,.34),(.80,.38),(.80,.45),(.76,.47),(.66,.47),(.62,.44),(.62,.14),(0,.14)],(FX,FY,.03),'capm',56)
disc('wt',FX,FY,.42,.63,'wat');lathe('fnp',[(.16,0),(.14,.10),(.075,.16),(.065,.50),(.10,.56),(.10,.60),(.36,.70),(.40,.76),(.385,.775),(.34,.745),(0,.70)],(FX,FY,.30),'capm',44);disc('wt',FX,FY,1.045,.35,'wat')
lathe('fnq',[(.075,0),(.05,.05),(.045,.22),(.07,.26),(.16,.32),(.17,.35),(.155,.355),(0,.32)],(FX,FY,1.02),'capm',36)
# клумбы у северной стены, между ними тумба с вазой
BX=(-1.02,.92)
for x in BX:
    n.box(x-.56,x+.56,.22,.74,0,.44,'wd','pl',.008);n.box(x-.59,x+.59,.19,.77,.41,.46,'wd','plr',.008);n.box(x-.54,x+.54,.24,.72,.46,.464,'soil','so',0)
    for z in(.145,.29):n.box(x-.5605,x+.5605,.2195,.7405,z,z+.004,'blk','pls',0)
VX=-.05;n.box(VX-.20,VX+.20,.26,.66,0,.56,'capm','ped',.012,seg=3);n.box(VX-.24,VX+.24,.22,.70,.56,.61,'capm','ped2',.014,seg=3)
lathe('vase',[(0,0),(.055,0),(.075,.02),(.092,.08),(.088,.14),(.060,.19),(.048,.215),(.060,.235),(.055,.235),(.043,.215),(.054,.18),(.05,.03),(0,.03)],n.p(VX,.46,.61),'pB',44)
T=B+'m/flower_gazania/textures/';GT=[x for x in os.listdir(T) if 'diff' in x][0]
petals(T+GT,'gz_r.jpg',(214,22,30),1.15);petals(T+GT,'gz_w.jpg',(250,246,240),1.25);petals(T+GT,'gz_v.jpg',(122,52,176),1.25)
M['stemm']=mat('stemm',(.055,.17,.03),.6)
for c in 'rwv':M['gz'+c]=mat('gz'+c,tex='gz_'+c,nor=0,rough=.6)
C12='rwvwrvvrwrvw';q=0
for x in BX:
    for i in range(6):
        c=C12[q];q+=1;p=n.p(x-.41+(i%3)*.41+(.0 if i<3 else .10)-.05,.36 if i<3 else .58,.46);join(bloom('f',p,'gz'+c,R=.088,h=.40 if i<3 else .27,tilt=.42,az=-1.57+random.uniform(-.4,.4),seed=q),'fl%d'%q,p,'d')
    for i in range(7):mdl('flower_gazania',n.p(x-.45+i*.15,.30+.16*(i%3),.462),i*77,.62,'gzl',only=['flower_gazania_%s_LOD0'%'abc'[i%3]])
# скамья с пятью горшками у восточной стены
PY0,PH=.10,.72
for a in(PY0-1.05,PY0+1.05):
    for d in(.10,.46):e.box(a-.035,a+.035,d,d+.07,.0,PH-.05,'wd','bl',.006)
for d in(.05,.21,.37):e.box(PY0-1.18,PY0+1.18,d,d+.145,PH-.045,PH,'wd','bt',.008)
e.box(PY0-1.016,PY0+1.016,.12,.15,.16,.24,'wd','bb',.006);e.box(PY0-1.016,PY0+1.016,.50,.53,.16,.24,'wd','bb',.006)
FN=JJ=__import__('json');EM=['flower_empodium_a_LOD0','flower_empodium_b_LOD0','flower_empodium_c_LOD0']
for i,(m,sc) in enumerate((('pR',1),('pB',1),('pG',1),('pW',1),('pN',1))):
    y=PY0-.84+i*.42;p=e.p(y,.29,PH);L=[lathe('pt',[(0,0),(.075,0),(.080,.006),(.104,.150),(.116,.155),(.118,.195),(.108,.196),(.100,.165),(0,.165)],p,m,40),disc('ptd',p[0],p[1],PH+.166,.099,'soil')]
    L.append(mdl('fern_02' if i%2 else 'flower_gazania',(p[0],p[1],PH+.155),40*i,.52 if i%2 else .95,'pp',only=['fern_02_%s'%'ad'[i//2%2]] if i%2 else ['flower_gazania_%s_LOD0'%'bcd'[i//2]]));join(L,'pt%d'%(i+1),p,'d')
# скамья, записка, корзина у южной стены
mdl('painted_wooden_bench',s.p(-.75,.48,0),180,1.05,'bnch');D.objects['bnch'].data.transform(Matrix.Diagonal((1,1,.695,1)));paper('note1',s.p(-.62,.50,.484),.22,.17,(0,.0001,1));mdl('wicker_basket_01',s.p(-1.28,.48,.478),12,.95,'bask',dec=.35)
# предметы с табличками
mdl('pachira_aquatica_01',(-2.55,2.12,0),30,.98,'tree',dec=.20);slim(mdl('boulder_01',(2.55,2.05,-.06),30,.62,'rock'),.05);mdl('street_lamp_02',(-2.85,-2.35,0),45,1.12,'slamp',dec=.45);mdl('watering_can_metal_01',(-.92,-1.02,.0),35,1.15,'can',dec=.45);mdl('garden_hose_wall_mounted_01',w.p(-1.62,.16,.80),-90,1.15,'hose',dec=.5)
lathe('tub',[(0,0),(.27,0),(.29,.02),(.34,.30),(.36,.31),(.36,.36),(.33,.36),(.31,.30),(0,.30)],(-2.55,2.12,0),'pT',44)
D.objects['tree'].data.transform(Matrix.Translation((0,0,.28)))
def tag(i,x,y,to,z=.30,h=0):
    a=math.atan2(to[1]-y,to[0]-x);c,s_=math.cos(a),math.sin(a);o=box(-.012,.0,-.135,.135,z-.078,z+.078,'tagm','tb',.004);k=[o]
    if not h:k.append(box(-.030,-.012,-.014,.014,0,z+.06,'wd','ts',.003))
    for q in k:q.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z')@Matrix.Rotation(-.22 if not h else 0,4,'Y'))
    paper('tg%d'%i,(x+c*(.004+.0) -c*0,y+s_*.004,z),.25,.135,(c,s_,.0001))
    p=D.objects['tg%d'%i]
    if not h:
        pass
# табличка стоит прямо, чтобы её легко прочесть
def tag(i,x,y,to,z=.30,h=0):
    a=math.atan2(to[1]-y,to[0]-x);c,s_=math.cos(a),math.sin(a);k=[box(-.012,0,-.135,.135,z-.078,z+.078,'tagm','tb',.004)]
    if not h:k.append(box(-.030,-.012,-.014,.014,0,z+.06,'wd','ts',.003))
    for q in k:q.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z'))
    paper('tg%d'%i,(x+c*.0015,y+s_*.0015,z),.25,.135,(c,s_,0))
HC=(.6,-.6)
tag(1,-2.05,1.72,HC,.42);tag(2,2.12,1.72,HC);tag(3,.92,.62,HC,.26);tag(4,-1.02,.22,HC,.36);tag(5,-.62,-.82,(.8,.6),.26);tag(6,-2.35,-2.0,HC,.42);tag(7,-1.28,-2.12,(-.6,.6),.32);tag(8,-.30,-2.12,(.1,.6),.32);tag(9,*w.p(-1.62,.02,0)[:2],(0,-1.62),.62,1)
# ящик под деревом: внутри листок
parts('wooden_crate_01',(-1.45,1.42,0),14,.62,{'crL':(['wooden_crate_01_lid','wooden_crate_01_latch'],lambda a,b:((a[0]+b[0])/2,b[1]-.02,a[2]))},'crt');paper('note2',(-1.45,1.42,.19),.24,.17,(0,-.0001,1));paper('note3',n.p(VX+.12,.61,.677),.20,.15,(0,-.85,.53))
key('keyG','gold',(.7,-.6,1.1),1)
# зелень вдоль стен
random.seed(5)
for x,y,q in((-.4,2.6,'c'),(1.75,2.55,'c'),(2.05,2.35,'d'),(-1.95,2.62,'d'),(2.95,2.45,'a'),(2.9,1.55,'d'),(-3.0,1.5,'c'),(-2.98,1.05,'a'),(-3.05,-1.05,'d'),(-2.9,-1.25,'a'),(-2.2,-2.62,'c'),(-1.8,-2.6,'a'),(.35,-2.6,'c'),(.75,-2.62,'d'),(1.2,-2.55,'a'),(1.55,-2.62,'d'),(3.02,-2.4,'a'),(3.0,-1.5,'c'),(3.05,-1.15,'d')):mdl('fern_02',(x,y,-.01),random.random()*360,random.uniform(.9,1.25),'fern',only=['fern_02_'+q])
for i in range(46):
    x,y=random.uniform(-3,3),random.uniform(-2.6,2.0)
    if abs(x-FX)<1 and abs(y-FY)<1 or x>1.4 and abs(y)<2.4 and x<2.9 or abs(y+.3)<.5:continue
    mdl('flower_empodium',(x,y,-.01),random.random()*360,random.uniform(.5,.8),'gras',only=['flower_empodium_%s_LOD0'%'de'[i%2]])
SD=sundir('garden_nook_r',.39,.34);world('garden_nook_r',0,1.8);sun(SD,7,(1,.90,.74));SKY=light('AREA','hall',(2.39,-RY-1.6,2.6),10,(1,.95,.88),size=.8)
finish('k12.blend')
