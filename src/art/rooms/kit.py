# общий набор: оболочка комнаты с окнами и дверью, шкафы, двери, ключи, записки, свет
import re,os,sys
_B=__import__('os').environ['ROOM']+'/';_s=open(_B+'room.py').read().replace("__file__",repr(_B+'room.py'))
exec(_s[:_s.index("# перекрашенные копии")])
from PIL import Image,ImageOps,ImageEnhance
import numpy as np
_r=_s[_s.index("def recol("):];exec(_r[:_r.index("recol('herring")])
exec(_s[_s.index("M=dict("):_s.index("# --- коробка комнаты")]);exec(_s[_s.index("def model("):])
from mathutils import Matrix
def once(src,dst,*a,**k):
    if not os.path.exists(B+'t/'+dst):recol(src,dst,*a,**k)
def quad(P,m,n,uv=.8,face=None):
    """Плоскость, лицом к точке face."""
    P=[V(p) for p in P]
    if face is not None:
        nn=(P[1]-P[0]).cross(P[2]-P[1])
        if nn.dot(V(face)-P[0])<0:P=P[::-1]
    me=D.meshes.new(n);me.from_pydata([tuple(p) for p in P],[],[(0,1,2,3)]);o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,uv=uv)
class Wall:
    """Стена: a вдоль, d внутрь комнаты, z вверх. n: +y, s: -y, w: -x, e: +x."""
    def __init__(s,w,RX,RY):s.w=w;s.R=RY if w in'ns' else RX;s.L=RX if w in'ns' else RY;s.g=1 if w in'ne' else -1
    def p(s,a,d,z):q=s.g*(s.R-d);return (a,q,z) if s.w in'ns' else (q,a,z)
    def box(s,a0,a1,d0,d1,z0,z1,m,n='b',bev=.004,**k):
        q=sorted((s.g*(s.R-d0),s.g*(s.R-d1)));a=(a0,a1);X,Y=(a,q) if s.w in'ns' else (q,a);return box(X[0],X[1],Y[0],Y[1],z0,z1,m,n,bev,**k)
    def cyl(s,a,b,r,m,**k):return cyl(s.p(*a),s.p(*b),r,m,**k)
def shell(RX,RY,RZ,wall='wall',floor='floor',holes={},fuv=.75,wuv=.8,plinth=True):
    """holes: стена → список проёмов (a0,a1,z0,z1)."""
    W={w:Wall(w,RX,RY) for w in'nswe'};c=(0,0,RZ/2)
    quad([(-RX,-RY,0),(RX,-RY,0),(RX,RY,0),(-RX,RY,0)],floor,'floor',fuv,c);quad([(-RX,-RY,RZ),(-RX,RY,RZ),(RX,RY,RZ),(RX,-RY,RZ)],'ceil','ceil',.8,c)
    for w,k in W.items():
        H=sorted(holes.get(w,[]));xs=[-k.L]
        for h in H:xs+=[h[0],h[1]]
        xs.append(k.L)
        for i in range(0,len(xs),2):
            if xs[i+1]-xs[i]>.001:quad([k.p(xs[i],0,0),k.p(xs[i+1],0,0),k.p(xs[i+1],0,RZ),k.p(xs[i],0,RZ)],wall,'wl_'+w,wuv,c)
        for h in H:
            for z0,z1 in((0,h[2]),(h[3],RZ)):
                if z1-z0>.001:quad([k.p(h[0],0,z0),k.p(h[1],0,z0),k.p(h[1],0,z1),k.p(h[0],0,z1)],wall,'wl_'+w,wuv,c)
        # плинтус и карниз
        if plinth:
            q=[-k.L]
            for h in H:
                if h[2]<.05:q+=[h[0]-.07,h[1]+.07]
            q.append(k.L)
            for i in range(0,len(q),2):k.box(q[i],q[i+1],0,.018,0,.11,'white','pl',.006)
        k.box(-k.L,k.L,0,.06,RZ-.07,RZ,'white','kr',.02,seg=4)
    return W
def window(k,a0,a1,z0,z1,mul=1,sill=.17,f=.055):
    k.box(a0,a0+f,-.09,0,z0,z1,'white','fr',.008);k.box(a1-f,a1,-.09,0,z0,z1,'white','fr',.008);k.box(a0+f-.002,a1-f+.002,-.09,0,z1-f,z1,'white','fr',.008);k.box(a0+f-.002,a1-f+.002,-.09,0,z0,z0+f,'white','fr',.008)
    for i in range(mul):a=a0+(a1-a0)*(i+1)/(mul+1);k.box(a-.028,a+.028,-.09,-.005,z0+f-.002,z1-f+.002,'white','fr',.008)
    for q in((a0-.0,a0+.004),(a1-.004,a1)):k.box(q[0],q[1],-.1,.001,z0,z1,'white','ot',0)
    k.box(a0,a1,-.1,.001,z1-.004,z1,'white','ot',0)
    if sill:k.box(a0-.05,a1+.05,-.02,sill,z0-.035,z0+.001,'white','sill',.012)
def viewpic(src,u0,u1,v0,v1,dst):
    m=Image.open(B+f'h/{src}.jpg').convert('RGB');w,h=m.size;m.crop((int(u0*w),int(v0*h),int(u1*w),int(v1*h))).resize((1024,1024),Image.LANCZOS).save(B+'t/'+dst,quality=90)
def view(k,a0,a1,z0,z1,d=-2.2):
    c=(0,0,1.3);P=[k.p(a0,d,z0),k.p(a1,d,z0),k.p(a1,d,z1),k.p(a0,d,z1)];o=quad(P,'view','view',1,c);u=o.data.uv_layers['UVMap'].data
    # слева направо, если смотреть из комнаты
    fl={'n':1,'s':-1,'e':-1,'w':1}[k.w]
    for l in o.data.loops:
        q=o.data.vertices[l.vertex_index].co;a=q.x if k.w in'ns' else q.y;t=(a-a0)/(a1-a0);u[l.index].uv=(t if fl>0 else 1-t,(q.z-z0)/(z1-z0))
    o['dyn']='view';return o
def door(DX0,DX1,DZ,RY,m='white',hall='rug'):
    for a in((DX0-.075,DX0,0,DZ+.075),(DX1,DX1+.075,0,DZ+.075),(DX0,DX1,DZ,DZ+.075)):box(a[0],a[1],-RY-.10,-RY+.022,a[2],a[3],'white','dn',.008)
    L=[box(DX0+.004,DX1-.004,-RY-.055,-RY-.015,.006,DZ-.004,m,'leaf',.004)]
    for z0,z1 in((.16,.86),(1.0,1.92)):
        for a in((DX0+.12,DX1-.12,z0,z0+.03),(DX0+.12,DX1-.12,z1-.03,z1),(DX0+.12,DX0+.15,z0,z1),(DX1-.15,DX1-.12,z0,z1)):L.append(box(a[0],a[1],-RY-.016,-RY-.002,a[2],a[3],m,'mol',.006))
    hx=DX0+.065;L+=[box(hx-.022,hx+.022,-RY-.016,-RY-.006,.90,1.12,'steel','plate',.004),cyl((hx,-RY-.01,1.06),(hx,-RY+.05,1.06),.009,'steel'),cyl((hx-.006,-RY+.045,1.06),(hx+.115,-RY+.045,1.06),.009,'steel'),cyl((hx,-RY-.007,.955),(hx,-RY-.004,.955),.011,'dark')]
    join(L,'door',(DX1-.004,-RY-.035,0),'d')
    c=box(DX0-.5,DX1+.6,-RY-2.6,-RY-.1,0,2.5,'ceil','hall',0,inv=True);me=c.data;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>-RY-.2],context='FACES');bm.to_mesh(me);bm.free()
    box(DX0,DX1,-RY-.10,-RY+.002,0,.007,'wal','por',.002);box(DX0-.1,DX1+.2,-RY-2.5,-RY-.12,.001,.012,hall,'hrug',.003,uv=.6)
_t=open(_B+'s2b.py').read();exec(_t[_t.index("def key("):_t.index("key('keyS'")]);exec(_t[_t.index("def note("):_t.index("note('note1'")]);exec(_t[_t.index("def light("):_t.index("s=light(")])
def paper(n,p,w,H,nrm,m='paper'):
    """Листок на стене или предмете: центр p, лицом по nrm. Верх картинки сверху."""
    p,nrm=V(p),V(nrm);r=V((0,0,1)).cross(nrm).normalized();up=nrm.cross(r).normalized();P=[p-r*w/2-up*H/2,p+r*w/2-up*H/2,p+r*w/2+up*H/2,p-r*w/2+up*H/2];me=D.meshes.new(n);me.from_pydata([tuple(q) for q in P],[],[(0,1,2,3)]);o=D.objects.new(n,me);S.collection.objects.link(o);u=me.uv_layers.new(name='UVMap')
    for l,q in zip(u.data,((0,1),(1,1),(1,0),(0,0))):l.uv=q
    fin(o,m,n,box=False,dyn='d');return join([o],n,tuple(p),'d')
def mdl(n,loc,rot=0,sc=1,name=None,dyn=None,dec=1,only=None,piv=None):
    dr=()
    if only is not None:
        import json as J;g=J.load(open(B+f'm/{n}/{n}.gltf'));dr=tuple(x['name'] for x in g['nodes'] if 'mesh' in x and x['name'] not in only)
        # удаление по части имени: защищаем нужные части с похожими именами
        ob=model.__globals__;old=set(D.objects)
    o=model(n,loc,rot,sc,name or n,dyn,dec,dr)
    if dyn or piv:o=join([o],name or n,piv or loc,dyn)
    return o
def lathe(n,prof,at,m,seg=40,dyn=None):
    """Точёная форма из профиля (r,z)."""
    P=[];F=[];k=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,z in prof:P.append((at[0]+r*math.cos(a),at[1]+r*math.sin(a),at[2]+z))
    for i in range(seg):
        for j in range(k-1):q=(i*k+j,((i+1)%seg)*k+j,((i+1)%seg)*k+j+1,i*k+j+1);F.append(q)
    me=D.meshes.new(n);me.from_pydata(P,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,smooth=True,dyn=dyn)
def front(k,a0,a1,d,z0,z1,m,hnd='u',n='fr',shaker=True,g=.002):
    """Фасад шкафа на расстоянии d от стены: щит с рамкой и ручкой."""
    a0+=g;a1-=g;z0+=g;z1-=g;L=[k.box(a0,a1,d-.018,d-.004 if shaker else d,z0,z1,m,n,.002)]
    if shaker:
        w=.055 if z1-z0>.25 else .035
        for q in((a0,a1,z0,z0+w),(a0,a1,z1-w,z1),(a0,a0+w,z0+w,z1-w),(a1-w,a1,z0+w,z1-w)):L.append(k.box(q[0],q[1],d-.006,d,q[2],q[3],m,n,.0025))
    zc=(z0+z1)/2;am=(a0+a1)/2
    if hnd in('l','r'):
        a=a0+.03 if hnd=='l' else a1-.03;zz=(z1-.2,z1-.06) if z0<.8 else (z0+.06,z0+.2);L+=[k.cyl((a,d+.026,zz[0]),(a,d+.026,zz[1]),.0055,'steel'),k.cyl((a,d-.002,zz[0]+.015),(a,d+.026,zz[0]+.015),.0045,'steel'),k.cyl((a,d-.002,zz[1]-.015),(a,d+.026,zz[1]-.015),.0045,'steel')]
    elif hnd=='u':
        zz=z1-.045 if z1-z0>.25 else zc;L+=[k.cyl((am-.08,d+.026,zz),(am+.08,d+.026,zz),.0055,'steel'),k.cyl((am-.065,d-.002,zz),(am-.065,d+.026,zz),.0045,'steel'),k.cyl((am+.065,d-.002,zz),(am+.065,d+.026,zz),.0045,'steel')]
    return L
def world(hdr,rot,st):
    w=D.worlds.new('w');S.world=w;w.use_nodes=True;t=w.node_tree;b=next(n for n in t.nodes if n.type=='BACKGROUND');e=t.nodes.new('ShaderNodeTexEnvironment');e.image=D.images.load(B+f'h/{hdr}.jpg');mp=t.nodes.new('ShaderNodeMapping');tc=t.nodes.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,math.radians(rot));t.links.new(tc.outputs['Generated'],mp.inputs[0]);t.links.new(mp.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],b.inputs[0]);b.inputs[1].default_value=st
def sun(d,en,col=(1,.86,.70)):s=light('SUN','sun',(0,0,5),en,col,angle=math.radians(1.2));s.rotation_euler=(-V(d)).to_track_quat('Z','Y').to_euler()
def skylight(k,a0,a1,z0,z1,en,col=(.80,.90,1)):
    p=V(k.p((a0+a1)/2,-.3,(z0+z1)/2));q=V(k.p((a0+a1)/2,1,(z0+z1)/2));a=light('AREA','win',p,en,col,shape='RECTANGLE',size=a1-a0,size_y=z1-z0);a.rotation_euler=(q-p).to_track_quat('-Z','Z').to_euler();a.visible_camera=False
def finish(out,glow=('modern_ceiling_globe','modern_ceiling_lamp_01_glass'),noshadow=()):
    v=D.objects.get('view')
    for o in D.objects:
        if o.name.startswith('view'):o.visible_shadow=o.visible_diffuse=o.visible_glossy=False
    m=D.materials['view'];t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');i=next(x for x in t.nodes if x.type=='TEX_IMAGE');t.links.new(i.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=1.4;p.inputs['Base Color'].default_value=(0,0,0,1)
    for l in list(t.links):
        if l.to_socket==p.inputs['Base Color']:t.links.remove(l)
    for n in glow:
        if n in D.materials:q=next(x for x in D.materials[n].node_tree.nodes if x.type=='BSDF_PRINCIPLED');q.inputs['Emission Color'].default_value=(1,.92,.82,1);q.inputs['Emission Strength'].default_value=2.2
    for n in noshadow:D.objects[n].visible_shadow=False
    # одинаковые материалы от повторных моделей сводим в один
    for m in list(D.materials):
        b=re.sub(r'\.\d+$','',m.name)
        if b!=m.name and b in D.materials:m.user_remap(D.materials[b])
    # стёкла часов и чайника темнят просчёт света, а в игре почти не видны
    for o in list(D.objects):
        if o.type!='MESH':continue
        bad={i for i,q in enumerate(o.data.materials) if q and re.search('glass|lense',q.name,re.I) and not re.search('ceiling|magnifying_glass_01$',q.name)}
        if bad:
            bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index in bad],context='FACES');bm.to_mesh(o.data);bm.free()
    bpy.ops.wm.save_as_mainfile(filepath=B+out);T=sum(len(o.data.polygons) for o in D.objects if o.type=='MESH');print('СЦЕНА',out,'граней',T,'предметы',[o.name for o in D.objects if o.type=='MESH' and o.get('dyn')=='d'])
