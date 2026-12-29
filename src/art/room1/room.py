import bpy,bmesh,math,random,os
from mathutils import Vector as V
B=os.path.dirname(os.path.abspath(__file__))+'/';random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);C=bpy.context;D=bpy.data;S=C.scene
IM={}
def img(f,cs=None):
    k=f
    if k not in IM:IM[k]=D.images.load(B+f)
    if cs:IM[k].colorspace_settings.name=cs
    return IM[k]
def mat(n,col=(.8,.8,.8),rough=.6,metal=0,tex=None,tint=None,nor=1,sat=1,val=1,rtex=True,em=None):
    m=D.materials.new(n);m.use_fake_user=True;m.use_nodes=True;t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    if em:p.inputs['Emission Color'].default_value=(*em[0],1);p.inputs['Emission Strength'].default_value=em[1]
    if tex:
        i=t.nodes.new('ShaderNodeTexImage');i.image=img(f't/{tex}.jpg' if os.path.exists(B+f't/{tex}.jpg') else f't/{tex}_diff.jpg');t.links.new(i.outputs[0],p.inputs['Base Color'])
        if nor and os.path.exists(B+f't/{tex}_nor_gl.jpg') or nor and isinstance(nor,str):
            q=t.nodes.new('ShaderNodeTexImage');q.image=img(f't/{nor if isinstance(nor,str) else tex}_nor_gl.jpg','Non-Color');z=t.nodes.new('ShaderNodeNormalMap');z.inputs[0].default_value=1;t.links.new(q.outputs[0],z.inputs[1]);t.links.new(z.outputs[0],p.inputs['Normal'])
    return m
# перекрашенные копии текстур: спокойные цвета без жёлтого
from PIL import Image,ImageOps,ImageEnhance
import numpy as np
def recol(src,dst,rgb,keep=.35,con=1.0,size=1024):
    a=np.asarray(Image.open(B+'t/'+src).convert('RGB').resize((size,size),Image.LANCZOS)).astype(float)/255;l=a.mean(2,keepdims=True);l=(l-l.mean())*con+l.mean();c=np.array(rgb)/255
    o=(l/l.mean())*c*(1-keep)+keep*a/a.mean((0,1))*c;Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(B+'t/'+dst,quality=88)
recol('herringbone_parquet_diff.jpg','floor.jpg',(150,118,92),.5,1.0);recol('painted_plaster_wall_diff.jpg','wall.jpg',(150,174,172),.1,.45);recol('walnut_veneer_diff.jpg','wal.jpg',(124,82,58),.5,1.0);recol('denim_fabric_diff.jpg','duv.jpg',(58,92,118),.1,.7,512);recol('denim_fabric_diff.jpg','lin.jpg',(226,226,222),0,.35,512);recol('velour_velvet_diff.jpg','cur.jpg',(34,92,96),0,1.1,512);recol('quatrefoil_jacquard_fabric_diff.jpg','cush.jpg',(196,92,74),.0,1.1,512);recol('denim_fabric_diff.jpg','head.jpg',(120,134,138),0,.8,512)
# ковёр: восьмиконечный узор
def rugtex():
    W,H=1024,720;y,x=np.mgrid[0:H,0:W].astype(float);b=np.asarray(Image.open(B+'t/denim_fabric_diff.jpg').convert('L').resize((W,H))).astype(float)/255;b=b/b.mean()
    base=np.array([44,74,96.]);lite=np.array([206,214,210.]);acc=np.array([168,72,62.]);o=np.ones((H,W,3))*base
    s=144.;u=(x-W/2)/s;v=(y-H/2)/s;u=u-np.round(u);v=v-np.round(v);sq=np.maximum(abs(u),abs(v));di=(abs(u)+abs(v))/1.4142;st=np.minimum(sq,di)
    for lo,hi,c in((.0,.085,acc),(.085,.105,lite),(.20,.222,lite)):o[(st>=lo)&(st<hi)]=c
    u2=(x-W/2)/s+.5;v2=(y-H/2)/s+.5;u2=u2-np.round(u2);v2=v2-np.round(v2);s2=np.minimum(np.maximum(abs(u2),abs(v2)),(abs(u2)+abs(v2))/1.4142);o[s2<.115]=lite;o[s2<.095]=base*1.25;o[s2<.04]=acc
    e=np.minimum(np.minimum(x,W-x),np.minimum(y,H-y))
    for lo,hi,c in((0,70,base*.8),(20,26,lite),(44,50,acc),(62,70,lite)):o[(e>=lo)&(e<hi)]=c
    Image.fromarray(np.clip(o*(.75+.25*b[...,None]),0,255).astype('uint8')).save(B+'t/rug.jpg',quality=90)
rugtex()
M=dict(wall=mat('wall',tex='wall',nor='painted_plaster_wall',rough=.9),floor=mat('floor',tex='floor',nor='herringbone_parquet',rough=.38),white=mat('white',(.86,.86,.84),.45),ceil=mat('ceil',(.9,.9,.89),.95),wal=mat('wal',tex='wal',nor='walnut_veneer',rough=.42),
 duv=mat('duv',tex='duv',nor='denim_fabric',rough=.95),lin=mat('lin',tex='lin',nor='denim_fabric',rough=.95),cur=mat('cur',tex='cur',nor='velour_velvet',rough=.9),cush=mat('cush',tex='cush',nor='quatrefoil_jacquard_fabric',rough=.85),head=mat('head',tex='head',nor='denim_fabric',rough=.95),rug=mat('rug',tex='rug',nor=0,rough=1),
 steel=mat('steel',(.62,.64,.66),.28,1),dark=mat('dark',(.05,.06,.07),.4,.6),safe=mat('safe',(.10,.16,.19),.42,.35),silver=mat('silver',(.78,.8,.83),.22,1),gold=mat('gold',(.95,.68,.28),.22,1),paper=mat('paper',(.93,.91,.85),.95),cover=mat('cover',(.36,.09,.10),.6),pages=mat('pages',(.90,.88,.80),.95),view=mat('view',tex='view',nor=0),felt=mat('felt',(.12,.2,.22),1),art=mat('art',tex='view',nor=0,rough=.8),lcd=mat('lcd',(.02,.05,.05),.3))
OB=[]
def fin(o,m=None,n=None,bev=0,seg=2,smooth=False,uv=1.0,dyn=None,box=True):
    if n:o.name=n
    if m:o.data.materials.clear();o.data.materials.append(M[m] if isinstance(m,str) else m)
    C.view_layer.objects.active=o
    if bev:
        q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=seg;q.limit_method='ANGLE';q.harden_normals=True;ap(o)
    if box:boxuv(o,uv)
    for p in o.data.polygons:p.use_smooth=smooth or bool(bev)
    if bev:
        q=o.modifiers.new('w','WEIGHTED_NORMAL');q.keep_sharp=False;ap(o)
    o['dyn']=dyn or '';OB.append(o);return o
def ap(o):
    dg=C.evaluated_depsgraph_get();e=D.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=e
def boxuv(o,s=1.0):
    me=o.data;u=me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap');w=o.matrix_basis.copy()
    for p in me.polygons:
        n=(w.to_3x3()@p.normal);a=max(range(3),key=lambda i:abs(n[i]))
        for l in p.loop_indices:
            c=w@me.vertices[me.loops[l].vertex_index].co;u.data[l].uv=((c.y,c.z) if a==0 else (c.x,c.z) if a==1 else (c.x,c.y)) if s>0 else ((c.z,c.y) if a==0 else (c.z,c.x) if a==1 else (c.y,c.x));u.data[l].uv=u.data[l].uv*abs(s)
def box(x0,x1,y0,y1,z0,z1,m,n='b',bev=.004,uv=1.0,dyn=None,seg=2,inv=False):
    bm=bmesh.new();vs=[bm.verts.new((x,y,z)) for z in(z0,z1) for y in(y0,y1) for x in(x0,x1)]
    for f in((0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)):bm.faces.new([vs[i] for i in(reversed(f) if inv else f)])
    me=D.meshes.new(n);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,bev,seg,uv=uv,dyn=dyn)
def cyl(p0,p1,r,m,n='c',v=20,dyn=None,cap=True,r2=None,smooth=True):
    p0,p1=V(p0),V(p1);d=p1-p0;bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=cap,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=d.length);R=d.to_track_quat('Z','Y').to_matrix().to_4x4();R.translation=(p0+p1)/2;bmesh.ops.transform(bm,matrix=R,verts=bm.verts);me=D.meshes.new(n);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o);fin(o,m,n,dyn=dyn)
    for p in o.data.polygons:p.use_smooth=smooth and len(p.vertices)==4
    return o
def join(L,n,piv=None,dyn=None):
    for o in C.selected_objects:o.select_set(False)
    for o in L:o.select_set(True)
    C.view_layer.objects.active=L[0];bpy.ops.object.join();o=C.active_object
    for x in L[1:]:OB.remove(x)
    o.name=n;o['dyn']=dyn or ''
    if piv:
        S.cursor.location=piv;bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    return o
RX,RY,RZ=2.2,2.0,2.66
# --- коробка комнаты: стены с проёмами из прямоугольников
def quad(P,m,n,uv=.8):
    me=D.meshes.new(n);me.from_pydata(P,[],[(0,1,2,3)]);o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,uv=uv)
quad([(-RX,-RY,0),(RX,-RY,0),(RX,RY,0),(-RX,RY,0)],'floor','floor',.75);quad([(-RX,-RY,RZ),(-RX,RY,RZ),(RX,RY,RZ),(RX,-RY,RZ)],'ceil','ceil')
quad([(-RX,-RY,0),(-RX,RY,0),(-RX,RY,RZ),(-RX,-RY,RZ)],'wall','wl');quad([(RX,RY,0),(RX,-RY,0),(RX,-RY,RZ),(RX,RY,RZ)],'wall','wr')
WX0,WX1,WZ0,WZ1=-.12,1.16,.92,2.14
for i,(a,b,c,d) in enumerate([(-RX,WX0,0,RZ),(WX1,RX,0,RZ),(WX0,WX1,0,WZ0),(WX0,WX1,WZ1,RZ)]):quad([(a,RY,c),(b,RY,c),(b,RY,d),(a,RY,d)],'wall',f'wb{i}')
DX0,DX1,DZ=.32,1.2,2.06
for i,(a,b,c,d) in enumerate([(-RX,DX0,0,RZ),(DX1,RX,0,RZ),(DX0,DX1,DZ,RZ)]):quad([(b,-RY,c),(a,-RY,c),(a,-RY,d),(b,-RY,d)],'wall',f'wf{i}')
# плинтус и карниз
for a in((-RX,-RX+.018,-RY,RY),(RX-.018,RX,-RY,RY),(-RX,RX,RY-.018,RY),(-RX,DX0-.07,-RY,-RY+.018),(DX1+.07,RX,-RY,-RY+.018)):box(*a,0,.11,'white','pl',.006)
for a in((-RX,-RX+.06,-RY,RY),(RX-.06,RX,-RY,RY),(-RX,RX,RY-.06,RY),(-RX,RX,-RY,-RY+.06)):box(*a,RZ-.07,RZ,'white','kr',.02,seg=4)
# окно
f=.055;y0,y1=RY-.02,RY+.09
for a in((WX0,WX0+f,WZ0,WZ1),(WX1-f,WX1,WZ0,WZ1),(WX0+f-.002,WX1-f+.002,WZ1-f,WZ1),(WX0+f-.002,WX1-f+.002,WZ0,WZ0+f),((WX0+WX1)/2-.03,(WX0+WX1)/2+.03,WZ0+f-.002,WZ1-f+.002)):box(a[0],a[1],y0+.02,y1,a[2],a[3],'white','fr',.008)
box(.01,1.0,RY-.17,RY+.02,WZ0-.035,WZ0+.001,'white','sill',.012);
v=quad([(-2.6,RY+2.2,-.55),(3.6,RY+2.2,-.55),(3.6,RY+2.2,3.55),(-2.6,RY+2.2,3.55)],'view','view');u=v.data.uv_layers['UVMap'].data
for l,c in zip(u,((0,0),(1,0),(1,1),(0,1))):l.uv=c
v['dyn']='view'
# карниз штор
cyl((-.62,RY-.11,2.38),(1.94,RY-.11,2.38),.014,'steel');cyl((-.64,RY-.11,2.38),(-.62,RY-.11,2.38),.026,'steel');cyl((1.94,RY-.11,2.38),(1.96,RY-.11,2.38),.026,'steel')
for x in(-.5,.52,1.82):cyl((x,RY-.11,2.38),(x,RY,2.38),.009,'steel')
def curtain(x0,x1,n,piv,dyn,folds,ph):
    nx,nz=folds*14,26;P=[];F=[];Uv=[]
    for j in range(nz+1):
        t=j/nz;z=2.355-t*2.3
        for i in range(nx+1):
            s=i/nx;a=.032+.02*t;w=math.sin(s*folds*2*math.pi+ph)+.28*math.sin(s*folds*4.7*math.pi+1.3+t*1.4);x=x0+(x1-x0)*(s+.012*math.sin(t*3+s*9));y=RY-.11+a*w*(1 if t>.02 else .8);P.append((x,y,z+.006*math.sin(s*40)*t));Uv.append((s*2.2,1-t*2.3/1.0))
    for j in range(nz):
        for i in range(nx):a=j*(nx+1)+i;F.append((a,a+nx+1,a+nx+2,a+1))
    me=D.meshes.new(n);me.from_pydata(P,[],F);uv=me.uv_layers.new(name='UVMap')
    for l in me.loops:uv.data[l.index].uv=Uv[l.vertex_index]
    o=D.objects.new(n,me);S.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.006;q.offset=0;ap(o);fin(o,'cur',n,smooth=True,box=False);o['dyn']=dyn or ''
    if piv:join([o],n,piv,dyn)
    return o
curtain(-.56,-.02,'curL',None,None,5,.4);curtain(1.02,1.88,'curR',(1.86,RY-.11,1.2),'d',7,1.1)
# --- дверь
for a in((DX0-.075,DX0,0,DZ+.075),(DX1,DX1+.075,0,DZ+.075),(DX0,DX1,DZ,DZ+.075)):box(a[0],a[1],-RY-.10,-RY+.022,a[2],a[3],'white','dn',.008)
L=[box(DX0+.004,DX1-.004,-RY-.055,-RY-.015,.006,DZ-.004,'white','leaf',.004)]
for z0,z1 in((.16,.86),(1.0,1.92)):
    for a in((DX0+.12,DX1-.12,z0,z0+.03),(DX0+.12,DX1-.12,z1-.03,z1),(DX0+.12,DX0+.15,z0,z1),(DX1-.15,DX1-.12,z0,z1)):L.append(box(a[0],a[1],-RY-.016,-RY-.002,a[2],a[3],'white','mol',.006))
hx=DX0+.065;L+=[box(hx-.022,hx+.022,-RY-.016,-RY-.006,.90,1.12,'steel','plate',.004),cyl((hx,-RY-.01,1.06),(hx,-RY+.05,1.06),.009,'steel'),cyl((hx-.006,-RY+.045,1.06),(hx+.115,-RY+.045,1.06),.009,'steel'),cyl((hx,-RY-.007,.955),(hx,-RY-.004,.955),.011,'dark')]
join(L,'door',(DX1-.004,-RY-.035,0),'d')
# коридор
c=box(DX0-.5,DX1+.6,-RY-2.6,-RY-.1,0,2.5,'ceil','hall',0,inv=True)
me=c.data;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>-RY-.2],context='FACES');bm.to_mesh(me);bm.free()
box(DX0,DX1,-RY-.10,-RY+.002,0,.007,'wal','por',.002);box(DX0-.1,DX1+.2,-RY-2.5,-RY-.12,.001,.012,'rug','hrug',.003,uv=.6);box(DX0+.1,DX1-.1,-RY-2.59,-RY-2.56,1.2,1.75,'wal','hf',.01);
# --- кровать
bx0,bx1,by0,by1=-2.13,-.93,-.12,1.86
box(bx0,bx1,by0,by1,.14,.33,'head','bedf',.03,seg=4,uv=1.6)
for x in(bx0+.1,bx1-.1):
    for y in(by0+.1,by1-.1):cyl((x,y,0),(x,y,.15),.028,'wal',r2=.036)
for i in range(4):w=(bx1-bx0+.06)/4;box(bx0-.03+i*w,bx0-.03+(i+1)*w,by1,by1+.10,.14,1.08,'head','hb',.035,seg=5,uv=1.6)
box(bx0+.02,bx1-.02,by0+.03,by1-.01,.33,.53,'lin','matr',.055,seg=5,uv=1.6)
def sim(o,frames):
    S.frame_start=1;S.frame_end=frames
    for i in range(1,frames+1):S.frame_set(i)
    ap(o)
def pillow(n,w,h,loc,rot,m,press,dyn=None,th=.02,uv=1.6):
    bm=bmesh.new();bmesh.ops.create_grid(bm,x_segments=34,y_segments=24,size=.5);bmesh.ops.scale(bm,vec=(w,h,1),verts=bm.verts);g=bmesh.ops.extrude_face_region(bm,geom=bm.faces[:]);bmesh.ops.translate(bm,vec=(0,0,th),verts=[x for x in g['geom'] if isinstance(x,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=D.meshes.new(n);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o)
    q=o.modifiers.new('c','CLOTH');s=q.settings;s.quality=6;s.mass=.15;s.use_pressure=True;s.uniform_pressure_force=press;s.shrink_min=-.12;s.effector_weights.gravity=0;s.tension_stiffness=12;s.bending_stiffness=.35;sim(o,34)
    q=o.modifiers.new('s','SUBSURF');q.levels=1;ap(o);z=min(v.co.z for v in o.data.vertices);o.data.transform(__import__('mathutils').Matrix.Translation((0,0,-z)));boxuv(o,uv)
    o.rotation_euler=rot;o.location=loc;C.view_layer.update();o.data.transform(o.matrix_basis);o.matrix_basis.identity();fin(o,m,n,smooth=True,box=False,dyn=dyn);return o
p=pillow('pillow',.66,.42,(-1.55,1.5,.52),(math.radians(9),0,.06),'lin',5.5,'d');join([p],'pillow',(-1.55,1.7,.6),'d')
pillow('cushion',.40,.40,(-1.22,1.16,.575),(math.radians(30),math.radians(4),-.35),'cush',6)
# одеяло: ткань падает на матрас
bm=bmesh.new();bmesh.ops.create_grid(bm,x_segments=84,y_segments=74,size=.5);bmesh.ops.scale(bm,vec=(1.62,1.42,1),verts=bm.verts);bmesh.ops.translate(bm,vec=((bx0+bx1)/2+.05,by0+.60,.60),verts=bm.verts)
for v_ in bm.verts:v_.co.z+=.008*math.sin(v_.co.x*5+1)*math.sin(v_.co.y*4)
me=D.meshes.new('duv');bm.to_mesh(me);bm.free();duv=D.objects.new('duvet',me);S.collection.objects.link(duv);boxuv(duv,1.6)
for n in('matr','bedf','floor','wl'):
    o=D.objects[n];o.modifiers.new('col','COLLISION');o.collision.thickness_outer=.012;o.collision.cloth_friction=20
q=duv.modifiers.new('c','CLOTH');q.settings.quality=7;q.settings.mass=.35;q.settings.bending_stiffness=14;q.settings.tension_stiffness=30;q.settings.compression_stiffness=30;q.settings.bending_damping=2;q.collision_settings.use_self_collision=True;q.collision_settings.distance_min=.012;q.collision_settings.self_distance_min=.01;sim(duv,46)
for n in('matr','bedf','floor','wl'):D.objects[n].modifiers.clear()
q=duv.modifiers.new('t','SOLIDIFY');q.thickness=.028;q.offset=1;q=duv.modifiers.new('s','SUBSURF');q.levels=1;ap(duv);fin(duv,'duv','duvet',smooth=True,box=False)
# --- комод с двумя ящиками у левой стены
dx0,dx1,dy0,dy1,dz0,dz1=-2.18,-1.72,-1.74,-.50,.16,.66
box(dx0,dx1+.012,dy0,dy1,dz1-.025,dz1,'wal','dt',.005);box(dx0,dx1,dy0,dy1,dz0,dz0+.022,'wal','db',.003);box(dx0,dx1,dy0,dy0+.022,dz0,dz1-.02,'wal','ds',.003);box(dx0,dx1,dy1-.022,dy1,dz0,dz1-.02,'wal','ds',.003);ym=(dy0+dy1)/2;box(dx0,dx1,ym-.011,ym+.011,dz0,dz1-.02,'wal','dm',.003);box(dx0,dx0+.01,dy0,dy1,dz0,dz1-.02,'wal','dk',0)
for x in(dx0+.06,dx1-.06):
    for y in(dy0+.08,dy1-.08):cyl((x,y,0),(x,y,dz0),.013,'dark',r2=.02)
def drawer(n,a,b):
    z0,z1=dz0+.03,dz1-.032;L=[box(dx1-.022,dx1-.002,a,b,z0,z1,'wal','fr',.004)]
    for q in((dx0+.03,dx1-.02,a+.012,a+.024,z0+.02,z1-.07),(dx0+.03,dx1-.02,b-.024,b-.012,z0+.02,z1-.07),(dx0+.03,dx0+.042,a+.012,b-.012,z0+.02,z1-.07)):L.append(box(*q,'wal','sd',.002))
    L.append(box(dx0+.03,dx1-.02,a+.012,b-.012,z0+.02,z0+.03,'felt','bt',0));m=(a+b)/2;L+=[cyl((dx1-.004,m-.07,(z0+z1)/2+.06),(dx1+.026,m-.07,(z0+z1)/2+.06),.005,'steel'),cyl((dx1-.004,m+.07,(z0+z1)/2+.06),(dx1+.026,m+.07,(z0+z1)/2+.06),.005,'steel'),cyl((dx1+.026,m-.09,(z0+z1)/2+.06),(dx1+.026,m+.09,(z0+z1)/2+.06),.0065,'steel')];L.append(cyl((dx1-.004,m,z1-.06),(dx1+.001,m,z1-.06),.011,'steel'));return join(L,n,(dx1,m,(z0+z1)/2),'d')
drawer('drawerL',dy0+.026,ym-.014);drawer('drawerR',ym+.014,dy1-.026)
# --- сейф на комоде
sx0,sx1,sy0,sy1,sz0,sz1=-2.14,-1.80,-1.66,-1.22,.66,1.04;t_=.03
box(sx0,sx1,sy0,sy1,sz0,sz0+t_,'safe','sf',.008);box(sx0,sx1,sy0,sy1,sz1-t_,sz1,'safe','sf',.008);box(sx0,sx1,sy0,sy0+t_,sz0,sz1,'safe','sf',.008);box(sx0,sx1,sy1-t_,sy1,sz0,sz1,'safe','sf',.008);box(sx0,sx0+t_,sy0,sy1,sz0,sz1,'safe','sf',.004);box(sx0+t_,sx1-.05,sy0+t_,sy1-t_,sz0+t_,sz0+t_+.004,'felt','sfl',0)
L=[box(sx1-.03,sx1-.002,sy0+t_+.004,sy1-t_-.004,sz0+t_+.004,sz1-t_-.004,'safe','sdr',.006),box(sx1-.004,sx1+.006,sy0+.07,sy0+.21,sz0+.075,sz1-.075,'dark','kp',.006),box(sx1+.004,sx1+.008,sy0+.082,sy0+.198,sz1-.14,sz1-.092,'lcd','lcd',.002)]
for r in range(4):
    for k in range(3):y=sy0+.098+k*.042;z=sz1-.168-r*.03;L.append(box(sx1+.004,sx1+.011,y-.016,y+.016,z-.011,z+.011,'steel','bt',.003))
hy,hz=sy1-.12,(sz0+sz1)/2;L+=[cyl((sx1-.004,hy,hz),(sx1+.03,hy,hz),.022,'steel',v=28),*[cyl((sx1+.022,hy,hz),(sx1+.022,hy+.055*math.cos(k*2.0944+.52),hz+.055*math.sin(k*2.0944+.52)),.007,'steel') for k in range(3)]]
join(L,'safeDoor',(sx1-.016,sy1-t_-.004,hz),'d')
# --- модели
def model(n,loc,rot=0,sc=1,name=None,dyn=None,dec=1,drop=()):
    old=set(D.objects);bpy.ops.import_scene.gltf(filepath=B+f'm/{n}/{n}.gltf');new=[o for o in D.objects if o not in old];ms=[o for o in new if o.type=='MESH' and not any(d in o.name for d in drop)]
    for o in new:
        if o not in ms:
            for c in o.children:
                if c in ms:mw=c.matrix_world.copy();c.parent=None;c.matrix_world=mw
    C.view_layer.update()
    for o in ms:
        o.data=o.data.copy();mw=o.matrix_world.copy();o.parent=None;o.data.transform(mw);o.matrix_basis.identity()
        for u in list(o.data.uv_layers)[1:]:o.data.uv_layers.remove(u)
        o.data.uv_layers[0].name='UVMap'
        if dec<1:q=o.modifiers.new('d','DECIMATE');q.ratio=dec;ap(o)
        OB.append(o)
    for o in new:
        if o not in ms:D.objects.remove(o)
    o=join(ms,name or n,None,dyn) if len(ms)>1 else ms[0];o.name=name or n;o['dyn']=dyn or ''
    P=[v.co for v in o.data.vertices];lo=V([min(p[i] for p in P) for i in range(3)]);hi=V([max(p[i] for p in P) for i in range(3)]);print('модель',n,[round(x,2) for x in hi-lo],len(o.data.polygons),[m.name for m in o.data.materials])
    from mathutils import Matrix
    ce=V(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z));o.data.transform(Matrix.Translation(V(loc))@Matrix.Rotation(math.radians(rot),4,'Z')@Matrix.Diagonal((sc,sc,sc,1))@Matrix.Translation(-ce));return o
