exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
RX,RY,RZ=2.9,2.6,3.1;random.seed(7)
once('patterned_terracotta_tiling_diff.jpg','afloor.jpg',(168,122,98),.45,.8);once('painted_plaster_wall_diff.jpg','awall.jpg',(218,206,192),.05,.6);once('dark_wood_diff.jpg','awood.jpg',(96,58,40),.4,1.0);once('velour_velvet_diff.jpg','aem.jpg',(20,74,66),0,1.1,512);once('velour_velvet_diff.jpg','abu.jpg',(104,28,38),0,1.1,512);once('rough_linen_diff.jpg','jute.jpg',(182,158,128),.25,1.1,512)
def cloth(W,H):b=np.asarray(Image.open(B+'t/denim_fabric_diff.jpg').convert('L').resize((W,H))).astype(float)/255;return b/b.mean()
C_=dict(em=np.array([18,72,66.]),bu=np.array([112,30,40.]),cr=np.array([214,206,192.]),nv=np.array([26,48,78.]),bk=np.array([34,30,32.]),tq=np.array([40,120,124.]))
def sadu():
    W=H=1024;y,x=np.mgrid[0:H,0:W].astype(float);o=np.ones((H,W,3))*C_['bu'];
    for a,b,c in((0,30,'bk'),(30,44,'cr'),(180,194,'cr'),(194,224,'bk'),(224,238,'cr'),(300,312,'cr'),(312,424,'em'),(424,436,'cr'),(500,514,'cr'),(514,544,'bk')):
        for q in(0,512):m=((y-q)%1024>=a)&((y-q)%1024<b) if b<=512 else ((y-q)%1024>=a)&((y-q)%1024<b);o[m]=C_[c]
    def tri(y0,h,s,c,up=1):u=(x%s)/s;t=((y-y0)/h) if up else 1-(y-y0)/h;m=(y>=y0)&(y<y0+h)&(abs(u-.5)*2<t);o[m]=C_[c]
    for q in(0,512):
        tri(q+58,54,64,'cr',1);tri(q+112,54,64,'cr',0);tri(q+74,30,64,'bk',1);tri(q+112,30,64,'bk',0)
        tri(q+324,44,96,'cr',1);tri(q+368,44,96,'cr',0);tri(q+342,24,96,'bu',1);tri(q+368,24,96,'bu',0)
        tri(q+246,44,48,'bk',1);tri(q+446,44,48,'bk',0)
    Image.fromarray(np.clip(o*(.72+.28*cloth(W,H)[...,None]),0,255).astype('uint8')).save(B+'t/sadu.jpg',quality=90)
def zel():
    """Пояс из плитки: восьмиконечные звёзды."""
    W=H=1024;y,x=np.mgrid[0:H,0:W].astype(float);o=np.ones((H,W,3))*C_['cr'];s=256.;u=(x/s)%1-.5;v=(y/s)%1-.5;a=np.maximum(abs(u),abs(v));d=(abs(u)+abs(v))/1.41421;st=np.minimum(a,d);mx=np.maximum(a,d)
    o[:]=C_['nv'];o[mx<.47]=C_['cr'];o[st<.36]=C_['em'];o[st<.335]=C_['cr'];o[st<.315]=C_['tq'];o[st<.22]=C_['cr'];o[st<.20]=C_['bu'];o[st<.09]=C_['cr']
    u2=(x/s+.5)%1-.5;v2=(y/s+.5)%1-.5;s2=np.minimum(np.maximum(abs(u2),abs(v2)),(abs(u2)+abs(v2))/1.41421);o[s2<.16]=C_['cr'];o[s2<.145]=C_['em'];o[s2<.06]=C_['cr']
    g=(abs(u)>.492)|(abs(v)>.492);o[g]=C_['cr']*.75;n=np.random.default_rng(3).normal(1,.02,(H,W,1));Image.fromarray(np.clip(o*n,0,255).astype('uint8')).save(B+'t/zel.jpg',quality=92)
def rug7():
    W,H=1024,760;y,x=np.mgrid[0:H,0:W].astype(float);o=np.ones((H,W,3))*C_['bu'];cx,cy=W/2,H/2;u=abs(x-cx)/ (W/2-120);v=abs(y-cy)/(H/2-120)
    for t,c in((.98,'cr'),(.95,'nv'),(.62,'cr'),(.59,'em'),(.34,'cr'),(.31,'bu')):o[(u+v<t+.02)]=C_[c]
    s=64.;u2=((x-cx)/s)%1-.5;v2=((y-cy)/s)%1-.5;st=np.minimum(np.maximum(abs(u2),abs(v2)),(abs(u2)+abs(v2))/1.41421);q=st<.17;o[q]=o[q]*.35+C_['cr']*.65;o[st<.09]=o[st<.09]*.2+C_['nv']*.8
    e=np.minimum(np.minimum(x,W-x),np.minimum(y,H-y))
    for lo,hi,c in((0,104,'nv'),(8,16,'cr'),(88,96,'cr')):o[(e>=lo)&(e<hi)]=C_[c]
    m=(e>=26)&(e<78);t=(np.where((y<104)|(y>H-104),x,y)/52)%1-.5;w=((e-26)/52)-.5;st=np.minimum(np.maximum(abs(t),abs(w)),(abs(t)+abs(w))/1.41421);o[m&(st<.36)]=C_['bu'];o[m&(st<.24)]=C_['cr'];o[m&(st<.15)]=C_['em']
    Image.fromarray(np.clip(o*(.72+.28*cloth(W,H)[...,None]),0,255).astype('uint8')).save(B+'t/rug7.jpg',quality=90)
sadu();zel();rug7();viewmat('garden_nook',.05,.30,.33,.62)
M.update(afl=mat('afl',tex='afloor',nor='patterned_terracotta_tiling',rough=.5),aw=mat('aw',tex='awall',nor='painted_plaster_wall',rough=.95),wd=mat('wd',tex='awood',nor='dark_wood',rough=.45),aem=mat('aem',tex='aem',nor='velour_velvet',rough=.9),abu=mat('abu',tex='abu',nor='velour_velvet',rough=.9),sadu=mat('sadu',tex='sadu',nor='denim_fabric',rough=1),zel=mat('zel',tex='zel',nor=0,rough=.18),rug7=mat('rug7',tex='rug7',nor=0,rough=1),jute=mat('jute',tex='jute',nor='rough_linen',rough=1),brass=mat('brass',(.62,.42,.20),.25,1),copper=mat('copper',(.55,.25,.14),.3,1),cream=mat('cream',(.72,.66,.56),.9),china=mat('china',(.82,.81,.77),.2),date=mat('date',(.10,.035,.02),.35),cof=mat('cof',(.075,.035,.02),.8),hel=mat('hel',(.20,.26,.11),.8),zaf=mat('zaf',(.50,.09,.02),.8),wat=mat('wat',(.35,.55,.58),.08),coal=mat('coal',(.03,.03,.03),.9),ember=mat('ember',(1,.3,.08),.8,em=((1,.22,.05),3)),nvp=mat('nvp',(.03,.07,.15),.3),flame=mat('flame',(1,.8,.55),.5,em=((1,.72,.42),6)))
M['flame'].name='globe_flame';M['ember'].name='globe_ember'
WN=(-.95,.95,1.0,2.35);D0=(1.62,2.5,0,2.06)
W=shell(RX,RY,RZ,'aw','afl',{'n':[WN],'s':[D0]},.5);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
view(n,-3.2,3.2,-.7,4.0);door(*D0[:2],2.06,RY,m='wd',hall='rug7')
# пояс плитки
Z0,Z1=.11,.95
def belt(k,a0,a1,z1=Z1):
    quad([k.p(a0,.004,Z0),k.p(a1,.004,Z0),k.p(a1,.004,z1),k.p(a0,.004,z1)],'zel','zl',.9,c0);k.box(a0,a1,0,.022,z1,z1+.035,'wd','zc',.006)
belt(e,-RY,RY);belt(w,-RY,RY);belt(s,-RX,D0[0]-.076);belt(n,-RX,RX)
# потолочные балки
for y in np.linspace(-2.1,2.1,6):box(-RX,RX,y-.06,y+.06,RZ-.15,RZ-.001,'wd','bm',.01)
# машрабия: резная решётка
fx=.06;n.box(WN[0]-.09,WN[0]+.01,-.10,.05,WN[2]-.09,WN[3]+.09,'wd','mf',.01);n.box(WN[1]-.01,WN[1]+.09,-.10,.05,WN[2]-.09,WN[3]+.09,'wd','mf',.01);n.box(WN[0]+.008,WN[1]-.008,-.10,.05,WN[3]-.01,WN[3]+.09,'wd','mf',.01);n.box(WN[0]-.12,WN[1]+.12,-.10,.10,WN[2]-.09,WN[2]+.0,'wd','mf',.012)
for a in(-.318,.318):n.box(a-.025,a+.025,-.06,.02,WN[2],WN[3],'wd','mm',.006)
n.box(WN[0],WN[1],-.06,.02,1.86,1.90,'wd','mm',.006)
bp=[];bm_=bmesh.new();bmesh.ops.create_icosphere(bm_,subdivisions=1,radius=.0125);ico=[(v.co.copy()) for v in bm_.verts];icf=[[v.index for v in f.verts] for f in bm_.faces];bm_.free();P=[];F=[]
st=.0572
xs=[a for a in np.arange(WN[0]+st/2,WN[1],st) if min(abs(a-.318),abs(a+.318))>.03];zs=[z for z in np.arange(WN[2]+st/2,WN[3],st) if abs(z-1.88)>.028]
for a in xs:n.cyl((a,-.02,WN[2]),(a,-.02,WN[3]),.0055,'wd',v=6)
for z in zs:n.cyl((WN[0],-.02,z),(WN[1],-.02,z),.0055,'wd',v=6)
for a in xs:
    for z in zs:
        k=len(P);c_=V(n.p(a,-.02,z));P+=[tuple(c_+q) for q in ico];F+=[[k+i for i in f] for f in icf]
me=D.meshes.new('beads');me.from_pydata(P,[],F);o=D.objects.new('beads',me);S.collection.objects.link(o);fin(o,'wd','beads',smooth=True)
# --- низкие диваны вдоль двух стен
def seat(x0,x1,y0,y1,m):box(x0,x1,y0,y1,.0,.12,'wd','sb',.008);cushion('seat',((x0+x1)/2,(y0+y1)/2,.235),x1-x0-.01,y1-y0-.01,.07,m,box_=.17,uv=1.0,pipe='cream')
seat(-RX+.03,-RX+.80,-1.35,.42,'sadu');seat(-RX+.03,-RX+.80,.43,RY-.04,'sadu');seat(-RX+.81,-.42,RY-.80,RY-.04,'sadu');seat(-.41,1.75,RY-.80,RY-.04,'sadu')
i=0
for y in(-1.0,-.35,.30,.95,1.60):cushion('cu',(-RX+.17,y,.62),.62,.46,.17,['aem','abu'][i%2],rx=80,rz=90,seed=i,pipe='cream');i+=1
for x in(-1.55,-.90,-.25,.40,1.05,1.5):
    if x<1.4:cushion('cu',(x,RY-.17,.62),.62,.46,.17,['abu','aem'][i%2],rx=80,rz=180*0,seed=i,pipe='cream');i+=1
for q in((-2.3,-1.12,.42,20,'aem'),(1.42,2.2,.42,-15,'abu')):cushion('cu2',(q[0],q[1],q[2]),.42,.42,.16,q[4],rz=q[3],seed=9,pipe='cream')
# --- ковёр и столик
TX,TY=-.45,.35
o=box(TX-1.35,TX+1.35,TY-.98,TY+.98,0,.012,'rug7','rug',.003);u=o.data.uv_layers['UVMap'].data
for l in o.data.loops:c_=o.data.vertices[l.vertex_index].co;u[l.index].uv=((c_.x-TX+1.35)/2.7,(c_.y-TY+.98)/1.96)
TH=.40;lathe('tb',[(0,TH-.035),(.43,TH-.035),(.455,TH-.028),(.46,TH-.012),(.45,TH),(0,TH)],(TX,TY,0),'wd',48)
for i in range(6):
    a=i*math.pi/3+.3;x,y=TX+.34*math.cos(a),TY+.34*math.sin(a);lathe('tl',[(0,.012),(.018,.012),(.026,.05),(.018,.09),(.03,.16),(.02,.22),(.032,.30),(.026,TH-.034),(0,TH-.034)],(x,y,0),'wd',14)
    a2=a+math.pi/3;x2,y2=TX+.34*math.cos(a2),TY+.34*math.sin(a2);cyl((x,y,.30),(x2,y2,.30),.012,'wd');cyl((x,y,.10),(x2,y2,.10),.010,'wd')
lathe('tr',[(0,.0),(.24,.0),(.262,.012),(.275,.026),(.270,.028),(.255,.014),(.236,.005),(0,.004)],(TX-.10,TY+.10,TH),'brass',56)
def finjan(p,dy=None,nm='fj'):return lathe(nm,[(0,0),(.016,0),(.018,.004),(.024,.018),(.033,.044),(.0315,.045),(.022,.018),(.012,.007),(0,.006)],p,'china',28,dy)
for dx,dy in((-.13,.02),(-.07,-.10),(.06,-.12)):finjan((TX-.10+dx,TY+.10+dy,TH+.005))
lathe('db',[(0,0),(.035,0),(.04,.01),(.09,.045),(.098,.055),(.094,.056),(.05,.02),(0,.016)],(TX-.08,TY+.16,TH+.005),'copper',40)
r_=random.Random(4)
for i in range(26):
    a=r_.uniform(0,6.28);q=.065*math.sqrt(r_.random());h=.034+.03*(1-q/.065)+r_.uniform(0,.008)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=7,radius=.011,location=(0,0,0));t=C.active_object;t.data.transform(Matrix.Translation((TX-.08+q*math.cos(a),TY+.16+q*math.sin(a),TH+.005+h))@Matrix.Rotation(r_.uniform(0,6.28),4,'Z')@Matrix.Rotation(r_.uniform(-.4,.4),4,'Y')@Matrix.Diagonal((1.75,1,1,1)));t.matrix_basis.identity();fin(t,'date','dt',smooth=True)
paper('note1',(TX+.23,TY-.20,TH+.0012),.19,.14,(0,-.0001,1))
# --- фонари на западной стене
for i,y in enumerate((-.96,-.32,.32,.96)):
    w.box(y-.015,y+.015,0,.24,2.16,2.185,'dark','br',.004);w.box(y-.03,y+.03,0,.012,2.08,2.24,'dark','br2',.004);w.cyl((y,.22,2.16),(y,.22,2.06),.004,'dark',v=8)
    m_=mdl('Lantern_01',w.p(y,.22,1.70),90,1.22,'ln%d'%i,dec=.2);a,b=bb(m_);print('фонарь',a,b)
    lathe('fl%d'%(i+1),[(0,0),(.010,.004),(.016,.02),(.012,.045),(.004,.07),(0,.078)],w.p(y,.22,1.80),'flame',14,'d');paper('lb%d'%(i+1),w.p(y,.0045,1.50),.15,.15,(1,0,0));w.box(y-.085,y+.085,0,.004,1.415,1.585,'wd','lbf',.001)
# --- кофейный уголок у восточной стены
CY0,CY1,CD,CH=-.95,1.25,.56,.80
e.box(CY0,CY1,0,CD,CH-.04,CH,'wd','ct',.006);e.box(CY0+.04,CY1-.04,0,CD-.04,.08,CH-.04,'wd','cb',.004);e.box(CY0+.06,CY1-.06,0,CD-.08,0,.081,'dark','cp',.002);q=(CY1-CY0-.08)/3
for i in range(3):
    a=CY0+.04+i*q;e.box(a+.03,a+q-.03,CD-.045,CD-.032,.12,.68,'zel','cz',0,uv=1.5)
    for z0,z1,a0,a1 in((.09,.13,a+.01,a+q-.01),(.67,.71,a+.01,a+q-.01),(.13,.67,a+.01,a+.05),(.13,.67,a+q-.05,a+q-.01)):e.box(a0,a1,CD-.045,CD-.018,z0,z1,'wd','cf',.004)
# мангал с углями
bx,by,_=e.p(-.02,.30,0);lathe('mg',[(0,0),(.07,0),(.075,.01),(.045,.03),(.05,.05),(.12,.085),(.135,.115),(.128,.117),(.11,.092),(0,.075)],(bx,by,CH),'copper',40)
for i in range(16):
    a=r_.uniform(0,6.28);q=.09*math.sqrt(r_.random());t=box(-.016,.016,-.013,.013,-.011,.011,'coal' if i%3 else 'ember','cl',.004);t.data.transform(Matrix.Translation((bx+q*math.cos(a),by+q*math.sin(a),CH+.095+r_.uniform(0,.008)))@Matrix.Rotation(r_.uniform(0,3),4,'Z')@Matrix.Rotation(r_.uniform(-.5,.5),4,'X'))
for i in range(3):a=i*2.094+.5;cyl((bx+.13*math.cos(a),by+.13*math.sin(a),CH+.11),(bx+.05*math.cos(a),by+.05*math.sin(a),CH+.128),.005,'dark')
# далла: кофейник с носиком и ручкой
def dallah(p,nm):
    x,y,z=p;L=[lathe('d1',[(0,0),(.062,0),(.066,.006),(.075,.03),(.073,.06),(.055,.095),(.036,.125),(.034,.14),(.047,.175),(.050,.183),(.046,.186),(0,.186)],p,'brass',44),lathe('d2',[(0,.184),(.049,.184),(.046,.196),(.028,.222),(.013,.236),(.009,.246),(.014,.256),(.009,.268),(.004,.285),(0,.292)],p,'brass',36)]
    sp=[V((0,-.045,.10)),V((0,-.075,.135)),V((0,-.105,.175)),V((0,-.145,.205)),V((0,-.168,.202))]
    for i in range(4):L.append(cyl(tuple(V(p)+sp[i]),tuple(V(p)+sp[i+1]),[.026,.022,.018,.013][i],'brass',v=16,r2=[.022,.018,.013,.005][i]))
    h=[V((0,.040,.178)),V((0,.085,.185)),V((0,.108,.155)),V((0,.108,.10)),V((0,.095,.055)),V((0,.068,.045))]
    for i in range(5):L.append(cyl(tuple(V(p)+h[i]),tuple(V(p)+h[i+1]),.0085,'brass',v=12))
    return join(L,nm,p,'d')
dallah((bx,by,CH+.128),'dal')
# вода, кофе, кардамон, шафран
L=[lathe('jw',[(0,0),(.055,0),(.075,.03),(.082,.08),(.065,.14),(.040,.18),(.038,.21),(.052,.245),(.049,.246),(.034,.21),(.035,.18),(0,.17)],e.p(-.66,.27,CH),'nvp',40)]
h=[V((0,.045,.225)),V((0,.095,.215)),V((0,.108,.16)),V((0,.078,.09))]
for i in range(3):L.append(cyl(tuple(V(e.p(-.66,.27,CH))-V((0,h[i].y,-h[i].z))),tuple(V(e.p(-.66,.27,CH))-V((0,h[i+1].y,-h[i+1].z))),.009,'nvp',v=12))
join(L,'jugW',e.p(-.66,.27,CH),'d')
for nm,a,m_ in(('bwC',.30,'cof'),('bwH',.56,'hel'),('bwZ',.82,'zaf')):
    p=e.p(a,.30,CH);L=[lathe('bw',[(0,0),(.045,0),(.05,.01),(.085,.045),(.092,.06),(.088,.061),(.06,.03),(0,.02)],p,'copper' if m_!='zaf' else 'china',36),lathe('bf',[(0,.072),(.03,.068),(.06,.056),(.082,.050),(.082,.046),(0,.03)],p,m_,28)]
    for i in range(46):
        a_=r_.uniform(0,6.28);q=.074*math.sqrt(r_.random());h_=.054+.018*(1-q/.074);
        if m_=='zaf':t=cyl((0,0,0),(.017,0,.003),.0011,m_,v=5)
        else:
            bpy.ops.mesh.primitive_uv_sphere_add(segments=7,ring_count=5,radius=.0052);t=C.active_object;t.data.transform(Matrix.Diagonal((1.5,1,.8,1)));fin(t,m_,'gr',smooth=True)
        t.data.transform(Matrix.Translation((p[0]+q*math.cos(a_),p[1]+q*math.sin(a_),CH+h_))@Matrix.Rotation(r_.uniform(0,6.28),4,'Z')@Matrix.Rotation(r_.uniform(-.5,.5),4,'Y')@t.matrix_basis.to_3x3().to_4x4());t.matrix_basis.identity();L.append(t)
    join(L,nm,p,'d');paper('t'+nm,e.p(a,.45,CH+.0012),.15,.055,(-.0001,0,1))
paper('tjugW',e.p(-.66,.45,CH+.0012),.15,.055,(-.0001,0,1))
finjan(e.p(-.30,.36,CH),'d','cup');lathe('kof',[(0,0),(.029,0),(.029,.001),(0,.001)],e.p(-.30,.36,CH+.034),'cof',24,'d')
paper('note2',(.7,-1.0,1.1),.19,.24,(0,-.0001,1));paper('note3',(.7,-1.3,1.1),.19,.12,(0,-.0001,1))
# полка с медью
e.box(-.85,1.15,0,.24,1.62,1.65,'wd','sh',.005)
for a in(-.7,.14,.98):e.box(a,a+.03,0,.20,1.46,1.62,'wd','shk',.006)
for i,(m_,a,k) in enumerate((('brass_vase_01',-.70,.62),('brass_pot_01',-.32,.85),('brass_vase_02',.02,.72),('brass_goblets',.38,.85),('brass_vase_03',.72,1.5),('brass_vase_04',.95,1.6))):mdl(m_,e.p(a,.12,1.651),90,k,'bv%d'%i,dec=.35)
mdl('carved_wooden_plate',e.p(.15,.05,2.05),0,1,'cwp',dec=1);o=D.objects['cwp'];c_=V(e.p(.15,.05,2.05));o.data.transform(Matrix.Translation(V(e.p(.15,.03,2.15)))@Matrix.Rotation(math.radians(-90),4,'Y')@Matrix.Diagonal((1.6,1.6,1.6,1))@Matrix.Translation(-c_))
# --- мозаика-дверца на южной стене
MX,MZ,MS=-.62,1.50,.21;H3=MS*1.5
for a0,a1,z0,z1 in((MX-H3-.05,MX-H3-.02,MZ-H3-.05,MZ+H3+.05),(MX+H3+.02,MX+H3+.05,MZ-H3-.05,MZ+H3+.05),(MX-H3-.02,MX+H3+.02,MZ-H3-.05,MZ-H3-.02),(MX-H3-.02,MX+H3+.02,MZ+H3+.02,MZ+H3+.05)):s.box(a0,a1,0,.17,z0,z1,'wd','nb',.004)
s.box(MX-H3-.02,MX+H3+.02,0,.012,MZ-H3-.02,MZ+H3+.02,'aem','nbk',0);s.box(MX-H3-.02,MX+H3+.02,.012,.14,MZ-.09,MZ-.075,'wd','nsh',.003)
L=[s.box(MX-H3-.018,MX+H3+.018,.150,.168,MZ-H3-.018,MZ+H3+.018,'wd','mzd',.002)]
for a0,a1,z0,z1 in((MX-H3-.018,MX-H3,MZ-H3-.018,MZ+H3+.018),(MX+H3,MX+H3+.018,MZ-H3-.018,MZ+H3+.018),(MX-H3,MX+H3,MZ-H3-.018,MZ-H3),(MX-H3,MX+H3,MZ+H3,MZ+H3+.018)):L.append(s.box(a0,a1,.166,.182,z0,z1,'brass','mzr',.004))
join(L,'mzD',s.p(MX+H3+.018,.160,MZ),'d')
for i in range(9):paper('mz%d'%(i+1),s.p(MX-MS+(i%3)*MS,.1695,MZ+MS-(i//3)*MS),MS-.004,MS-.004,(0,1,0))
# --- сундук
ch=parts('treasure_chest',(-2.12,-RY+.36,0),180,.92,{'chL':(('treasure_chest_lid','treasure_chest_lock'),lambda a,b:((a[0]+b[0])/2,a[1]+.02,a[2]+.17))},'chest',.22);print('сундук',bb(D.objects['chest']),bb(D.objects['chL']))
mdl('antique_ceramic_vase_01',(1.18,-RY+.28,0),0,1.25,'acv',dec=.35);mdl('potted_plant_02',(2.35,2.05,0),0,.95,'plant',dec=.11);mdl('ceramic_vase_02',(.80,-RY+.22,0),0,1.0,'cv2',dec=.3)
m_=mdl('lantern_chandelier_01',(-.45,.35,2.02),0,1.05,'chd',dec=1);a,b=bb(m_);cyl((-.45,.35,b[2]-.02),(-.45,.35,RZ),.006,'dark')
key('keyG','gold',(.7,-.6,1.1),1)
light('POINT','chl',(-.45,.35,2.30),46,(1,.80,.58),shadow_soft_size=.12);light('POINT','ch2',(-.45,.35,1.95),12,(1,.80,.58),shadow_soft_size=.1)
light('AREA','cof',e.p(.1,.35,1.60),7,(1,.82,.62),shape='RECTANGLE',size=.15,size_y=1.6)
light('AREA','wl',(-1.5,0,2.85),13,(1,.86,.70),shape='RECTANGLE',size=.5,size_y=2.4).rotation_euler=(0,math.radians(38),0)
light('POINT','sm',(-.62,-1.5,2.5),9,(1,.84,.66),shadow_soft_size=.1)
world('garden_nook',30,2.2);sun((-.30,-1,-.66),11,(1,.84,.66));skylight(n,WN[0]+.05,WN[1]-.05,1.05,2.3,70)
light('AREA','hall',(2.05,-RY-1.2,2.4),26,(1,.9,.78),size=.8)
finish('k7.blend')
