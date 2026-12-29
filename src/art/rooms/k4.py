exec(open(__import__('os').environ['ROOM']+'/kit.py').read())
RX,RY,RZ=2.75,2.5,2.85;random.seed(5)
once('plank_flooring_02_diff.jpg','cfloor.jpg',(168,140,112),.15,.5);once('painted_plaster_wall_diff.jpg','cwall.jpg',(214,218,214),.05,.3);once('oak_veneer_01_diff.jpg','oak.jpg',(178,142,108),.4,.9)
viewpic('rooitou_park',.10,.40,.36,.60,'view4.jpg')
D.materials.remove(M['view']);M['view']=mat('view',tex='view4',nor=0)
M.update(cfl=mat('cfl',tex='cfloor',nor='plank_flooring_02',rough=.45),cwall=mat('cwall',tex='cwall',nor='painted_plaster_wall',rough=.9),low=mat('low',(.13,.30,.36),.55),oak=mat('oak',tex='oak',nor='oak_veneer_01',rough=.5),board=mat('board',(.045,.10,.085),.8),lock=mat('lock',(.10,.22,.34),.35,.25),lockin=mat('lockin',(.20,.28,.33),.5),led=mat('led',(1,1,1),.5,em=((1,.97,.92),3.2)),spy=mat('spy',(.10,.38,.62),.95),chalk=mat('chalk',(.88,.88,.86),.95),cr=mat('cr',(.62,.045,.04),.4),env=mat('env',(.72,.62,.48),.9),metalw=mat('metalw',(.78,.80,.81),.35))
M['led'].name='globe_led'
WA,WB=(-1.75,-.30,.98,2.25),(.20,1.65,.98,2.25);D0=(1.45,2.33,0,2.06)
W=shell(RX,RY,RZ,'cwall','cfl',{'w':[WA,WB],'s':[D0]},.6);n,s,w,e=W['n'],W['s'],W['w'],W['e'];c0=(0,0,1.3)
window(w,*WA,mul=1,sill=.15);window(w,*WB,mul=1,sill=.15);view(w,-4.2,4.2,-1.2,4.0);door(*D0[:2],2.06,RY,hall='low')
# крашеная панель понизу
PH=.86
def low(k,a0,a1):quad([k.p(a0,.004,.1),k.p(a1,.004,.1),k.p(a1,.004,PH),k.p(a0,.004,PH)],'low','lw',1,c0);k.box(a0,a1,0,.022,PH,PH+.03,'white','lc',.005)
low(n,-RX,RX);low(w,-RY,RY);low(e,-RY,RY);low(s,-RX,D0[0]-.076);low(s,D0[1]+.076,RX)
# радиаторы под окнами
for a0 in(-1.55,.40):
    w.box(a0,a0+1.05,.05,.13,.20,.225,'metalw','rd',.006);w.box(a0,a0+1.05,.05,.13,.735,.76,'metalw','rd',.006)
    for i in range(15):w.box(a0+.008+i*.0697,a0+.062+i*.0697,.055,.125,.215,.745,'metalw','rs',.010)
# --- доска
BX0,BX1,BZ0,BZ1=-1.30,1.30,.98,2.12
def f4(k,a0,a1,z0,z1,t,d,m):
    for q in((a0-t,a1+t,z0-t,z0),(a0-t,a1+t,z1,z1+t),(a0-t,a0,z0,z1),(a1,a1+t,z0,z1)):k.box(q[0],q[1],0,d,q[2],q[3],m,'bf',.004)
n.box(BX0,BX1,.0,.018,BZ0,BZ1,'dark','bdb',0);f4(n,BX0,BX1,BZ0,BZ1,.045,.034,'oak');n.box(BX0,BX1,.034,.115,BZ0-.045,BZ0-.028,'oak','tray',.004);n.box(BX0,BX1,.108,.115,BZ0-.030,BZ0-.012,'oak','tray2',.002)
o=quad([n.p(BX0,.0195,BZ0),n.p(BX1,.0195,BZ0),n.p(BX1,.0195,BZ1),n.p(BX0,.0195,BZ1)],'board','board',1,c0)
for l in o.data.loops:q=o.data.vertices[l.vertex_index].co;o.data.uv_layers['UVMap'].data[l.index].uv=((q.x-BX0)/(BX1-BX0),1-(q.z-BZ0)/(BZ1-BZ0))
join([o],'board',n.p(0,.0195,(BZ0+BZ1)/2),'d')
for i,(x,m) in enumerate(((-.9,'chalk'),(-.78,'cr'),(.35,'chalk'),(.47,'spy'))):n.cyl((x,.075,BZ0-.0215),(x+.075,.082,BZ0-.0215),.0055,m,v=12)
# --- стол учителя
KX,KY,TH=-1.62,1.30,.79*.92
mdl('metal_office_desk',(KX,KY,0),180,.72,'tdesk',dec=.8);TH=.79*.72
D.objects['tdesk'].data.transform(Matrix.Scale(1.28,4,(0,0,1)));TH*=1.28
P=[v.co for v in D.objects['tdesk'].data.vertices];print('стол',[round(min(p[i] for p in P),3) for i in range(3)],[round(max(p[i] for p in P),3) for i in range(3)])
TH=max(p.z for p in P)
# --- парты с номерами
DX,DY=(-1.35,0,1.35),(.02,-1.22);k=0
for r in range(2):
    for c in range(3):
        k+=1;x,y=DX[c],DY[r];mdl('SchoolDesk_01',(x,y,0),180,.90,'desk%d_'%k,dec=.42);mdl('SchoolChair_01',(x+random.uniform(-.05,.05),y-.50,0),180+random.uniform(-14,14),.86,'chr%d'%k,dec=.3)
P=[v.co for v in D.objects['desk1_'].data.vertices];DT=max(p.z for p in P);print('парта верх',DT,[round(min(p[i] for p in P),3) for i in range(3)],[round(max(p[i] for p in P),3) for i in range(3)])
for i in range(6):
    x,y=DX[i%3],DY[i//3];paper('num%d'%(i+1),(x+.22,y+.13,DT+.0012),.115,.080,(0,-.0001,1))
paper('env',(DX[1],DY[0]-.10,DT-.10),.22,.15,(0,-.0001,1),'env')
# на столе учителя: записка, губка, стаканчик, папка, цветок
paper('note1',(KX+.18,KY-.18,TH+.0012),.20,.14,(0,-.0001,1))
sx,sy=KX+.50,KY-.12;join([box(sx-.065,sx+.065,sy-.036,sy+.036,TH+.001,TH+.030,'spy','sponge',.008,seg=3),box(sx-.066,sx+.066,sy-.037,sy+.037,TH+.030,TH+.046,'oak','sp2',.006,seg=3)],'sponge',(sx,sy,TH+.001),'d')
mdl('stationery_supplies',(KX-.32,KY+.12,TH),0,1.1,'cupp',only=('stationery_supplies_pencilcup',));lathe('pc',[(0,.004),(.038,.004),(.038,.095),(.035,.095),(.035,.010),(0,.010)],(KX-.32,KY+.02,TH),'cr',32)
D.objects.remove(D.objects['cupp'])
for i,(m,a) in enumerate((('spy',.3),('cr',1.6),('dark',2.9),('oak',4.3))):q=.022;cyl((KX-.32+q*math.cos(a)*.5,KY+.02+q*math.sin(a)*.5,TH+.012),(KX-.32+q*1.5*math.cos(a),KY+.02+q*1.5*math.sin(a),TH+.165),.0042,m,v=10)
for i,(m,ww) in enumerate((('low',.23),('cr',.21),('spy',.22))):box(KX-.62-ww/2,KX-.62+ww/2,KY-.02-.15,KY-.02+.15,TH+.0005+i*.026,TH+i*.026+.0245,m,'fl',.003);box(KX-.62-ww/2+.003,KX-.62+ww/2+.001,KY-.02-.148,KY-.02+.148,TH+i*.026+.004,TH+i*.026+.021,'pages','fp',0)
mdl('modern_arm_chair_01',(KX,KY+.80,0),6,.80,'tch',dec=.5)
# --- шкафчики: у второго буквенный замок
LY0,LW,LD,LH=-1.00,.40,.42,1.80;t=.012
for i in range(4):
    a=LY0+i*LW;b=a+LW;e.box(a+.0005,a+t,.0,LD-.012,.08,LH,'lock','lk',.002);e.box(b-t,b-.0005,.0,LD-.012,.08,LH,'lock','lk',.002);e.box(a+t-.001,b-t+.001,.001,LD-.013,.081,.081+t,'lock','lk',.001);e.box(a+t-.001,b-t+.001,.001,LD-.013,LH-t,LH-.001,'lock','lk',.001);e.box(a+t,b-t,.002,.008,.09,LH-t,'lockin','lkb',0);e.box(a+t,b-t,.006,LD-.03,1.42,1.432,'lockin','lks',.001)
    L=[e.box(a+.003,b-.003,LD-.014,LD+.004,.085,LH-.004,'lock','ld',.004)]
    for z in(1.56,1.60,1.64,.30,.34,.38):L.append(e.box(a+.10,b-.10,LD+.0032,LD+.0065,z,z+.012,'dark','lv',.002))
    if i==1:
        L.append(e.box(a+.06,b-.06,LD+.003,LD+.022,1.02,1.16,'metalw','lb',.006,seg=3))
        for j in range(3):q=a+.12+j*.08;L.append(e.box(q-.030,q+.030,LD+.018,LD+.026,1.045,1.135,'dark','lw',.006))
        join(L,'lockD',e.p(b-.003,LD-.006,.9),'d')
    else:L+=[e.box(a+.045,a+.075,LD+.003,LD+.016,1.02,1.14,'metalw','lh',.004)];[o.__setitem__('dyn','') for o in L]
for j in range(3):q=LY0+LW+.12+j*.08;paper('let%d'%(j+1),e.p(q,LD+.0268,1.09),.052,.080,(-1,0,0))
e.box(LY0,LY0+4*LW,.02,LD-.04,0,.081,'dark','lkp',.002)
# полка с тетрадями над шкафчиками и глобус не нужен: стопки на крыше шкафчиков
for i,(y,m,H) in enumerate(((LY0+.25,'spy',.10),(LY0+.95,'cr',.07),(LY0+1.35,'low',.12))):
    for j in range(int(H/.024)):q=random.uniform(-.012,.012);e.box(y-.11+q,y+.11+q,.10,.38,LH+j*.024,LH+j*.024+.022,[m,'chalk','oak'][j%3],'st',.002)
# ключ внутри второго шкафчика кладёт игра; плакат с буквами, картина и часы
paper('poster',s.p(-.95,.006,1.62),1.10,.78,(0,1,0));f4(s,-1.50,-.40,1.23,2.01,.025,.018,'oak')
mdl('wall_clock',(1.75,RY-.045,2.05),0,1.0,'clock')
D.objects['clock'].data.transform(Matrix.Translation(V((0,0,0))))
# низкая полка у южной стены с книгами и растением
s.box(-1.75,-.15,.0,.34,.0,.06,'oak','sb',.003)
for z in(.06,.42,.78):s.box(-1.75,-.15,.0,.34,z,z+.022,'oak','sbs',.003)
for x in(-1.75,-.96,-.172):s.box(x,x+.022,.001,.339,.06,.801,'oak','sbv',.002)
cs=['spy','cr','low','chalk','oak','dark']
for z in(.082,.442):
    for x0,x1 in((-1.72,-.97),(-.93,-.18)):
        x=x0+random.uniform(0,.05)
        while x<x1-.08:
            t_=random.uniform(.014,.034);h=random.uniform(.20,.29)
            if random.random()<.08:x+=.07;continue
            s.box(x,x+t_,.06,.27,z+.0005,z+h,random.choice(cs),'nb',.002);x+=t_+.0012
mdl('potted_plant_04',(-.35,-RY+.17,.802),30,1.2,'plant',dec=.5);mdl('ceramic_vase_01',(-1.55,-RY+.17,.802),0,.75,'vase',dec=.4)
PX,PY=2.42,2.14;lathe('pot',[(0,.01),(.12,.01),(.125,0),(.16,.30),(.168,.31),(.168,.335),(.152,.335),(.148,.29),(0,.29)],(PX,PY,0),'chalk',44);mdl('pachira_aquatica_01',(PX,PY,.27),200,.95,'tree',dec=.42,only=('pachira_aquatica_01_bark_a','pachira_aquatica_01_leaves_a'));cyl((PX,PY,.288),(PX,PY,.292),.147,'dark')
# лампы
for x in(-1.2,1.2):
    box(x-.09,x+.09,-1.45,1.25,RZ-.10,RZ-.06,'white','lf',.004);box(x-.08,x+.08,-1.44,1.24,RZ-.104,RZ-.0995,'led','ll',0)
    for y in(-1.1,.9):cyl((x,y,RZ-.06),(x,y,RZ),.006,'steel')
key('keyG','gold',(.7,-.6,1.1),1)
world('rooitou_park',0,2.4);sun((1,-.34,-.70),6.5,(1,.88,.74))
for a in(WA,WB):skylight(w,a[0]+.05,a[1]-.05,1.05,2.2,46)
for x in(-1.2,1.2):q=light('AREA','lt%d'%x,(x,-.1,RZ-.115),42,(1,.97,.92),shape='RECTANGLE',size=.16,size_y=2.6)
light('POINT','lok',e.p(LY0+LW*1.5,.22,1.39),.45,(1,.97,.92),shadow_soft_size=.04);light('AREA','hall',(1.9,-RY-1.2,2.4),34,(1,.90,.80),size=.8)
finish('k4.blend')
