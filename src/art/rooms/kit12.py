# добавка: дворы под открытым небом, небосвод, повторы моделей, перекраска
exec(open(__import__('os').environ['ROOM']+'/kit5.py').read())
import colorsys
Image.MAX_IMAGE_PIXELS=None
def dome(src,R=14,v1=.53,z0=1.55,mul=1.0,w=4096):
    """Небосвод из панорамы, направления те же, что у света world(src,0)."""
    f=B+'t/vw_sky_%s.jpg'%src
    if not os.path.exists(f):
        m=Image.open(B+f'h/{src}.jpg').convert('RGB');W_,H_=m.size;m=m.crop((0,0,W_,int(H_*v1))).resize((w,int(w/2*v1)),Image.LANCZOS)
        if mul!=1:m=ImageEnhance.Brightness(m).enhance(mul)
        m.save(f,quality=90)
    D.materials.remove(M['view']);M['view']=mat('view',tex='vw_sky_'+src,nor=0);N,K=72,18;P=[];F=[];U=[]
    for j in range(K+1):
        v=v1*(1-j/K);el=math.pi*(.5-v)
        for i in range(N+1):
            a=(i/N-.5)*2*math.pi;P.append((-R*math.cos(el)*math.cos(a),R*math.cos(el)*math.sin(a),z0+R*math.sin(el)));U.append((i/N,1-v/v1))
    for j in range(K):
        for i in range(N):q=j*(N+1)+i;F.append((q,q+N+1,q+N+2,q+1))
    me=D.meshes.new('view');me.from_pydata(P,[],F);u=me.uv_layers.new(name='UVMap')
    for l in me.loops:u.data[l.index].uv=U[l.vertex_index]
    o=D.objects.new('view',me);S.collection.objects.link(o);me.materials.append(M['view']);o['dyn']='view'
    n=me.polygons[N*3].normal;c=me.polygons[N*3].center-V((0,0,z0))
    if n.dot(c)>0:me.flip_normals()
    return o
def sundir(src,u,v):
    a=(u-.5)*2*math.pi;el=math.pi*(.5-v);return (math.cos(el)*math.cos(a),-math.cos(el)*math.sin(a),-math.sin(el))
def rmo(*p):
    for o in list(D.objects):
        if re.sub(r'\.\d+$','',o.name) in p:D.objects.remove(o)
def petals(src,dst,rgb,k=1.0):
    """Оранжевые лепестки перекрашиваем, остальное не трогаем."""
    if os.path.exists(B+'t/'+dst):return
    a=np.asarray(Image.open(src).convert('RGB')).astype('f')/255;h=np.asarray(Image.open(src).convert('HSV')).astype('f');m=((h[...,0]<34)|(h[...,0]>248))*np.clip((h[...,1]-120)/70,0,1)*np.clip((h[...,2]-110)/60,0,1);L=np.clip((a@np.array([.3,.59,.11]))/.62,0,1.35)**.9;c=np.array(rgb,'f')/255;q=np.clip(L[...,None]*c*k,0,1);Image.fromarray(((a*(1-m[...,None])+q*m[...,None])*255).astype('uint8')).save(B+'t/'+dst,quality=93)
def swap(o,tex,name):
    """Своя копия материала с другой картинкой."""
    if name in D.materials:m=D.materials[name]
    else:
        m=o.data.materials[0].copy();m.name=name
        for q in m.node_tree.nodes:
            if q.type=='TEX_IMAGE' and 'diff' in q.image.name:q.image=D.images.load(B+'t/'+tex)
    o.data.materials.clear();o.data.materials.append(m);return o
def cp(o,loc,rot=0,sc=1,name=None,dyn=''):
    """Копия готового предмета: низ по центру в точке."""
    q=o.copy();q.data=o.data.copy();S.collection.objects.link(q);C.view_layer.update();q.data.transform(o.matrix_world);q.matrix_world=Matrix.Identity(4);a,b=bb(q);q.data.transform(Matrix.Translation(V(loc))@Matrix.Rotation(math.radians(rot),4,'Z')@Matrix.Diagonal((sc,sc,sc,1))@Matrix.Translation((-(a[0]+b[0])/2,-(a[1]+b[1])/2,-a[2])));q['dyn']='';OB.append(q)
    if name:q.name=name
    if dyn:q=join([q],name,tuple(loc),dyn)
    return q
def disc(n,x,y,z,r,m,uv=.8,seg=48,r0=0):
    P=[(x+r*math.cos(2*math.pi*i/seg),y+r*math.sin(2*math.pi*i/seg),z) for i in range(seg)];me=D.meshes.new(n);me.from_pydata(P,[],[tuple(range(seg))]);o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,uv=uv)
def slab(n,x,y,a,b,z0,z1,m,rz=0,seed=0,uv=.9):
    """Каменная плита с неровным краем."""
    r=random.Random(seed);K=28;P=[]
    for i in range(K):
        t=2*math.pi*i/K;c,s_=math.cos(t),math.sin(t);e=.36;k=1+r.uniform(-.03,.03);P.append((math.copysign(abs(c)**e,c)*a*k,math.copysign(abs(s_)**e,s_)*b*k))
    T=math.radians(rz);P=[(x+p*math.cos(T)-q*math.sin(T),y+p*math.sin(T)+q*math.cos(T)) for p,q in P];cx,cy=x,y
    me=D.meshes.new(n);vs=[(p,q,z0) for p,q in P]+[(p,q,z1-.008) for p,q in P]+[(cx+(p-cx)*.97,cy+(q-cy)*.97,z1) for p,q in P];F=[(i,(i+1)%K,K+(i+1)%K,K+i) for i in range(K)]+[(K+i,K+(i+1)%K,2*K+(i+1)%K,2*K+i) for i in range(K)]+[tuple(range(2*K,3*K))]
    me.from_pydata(vs,[],F);o=D.objects.new(n,me);S.collection.objects.link(o);return fin(o,m,n,uv=uv)
def bloom(n,at,m,R=.075,h=.30,tilt=0,az=0,seed=0,stem='stemm',leaves=2):
    """Цветок: лепестки с фотографии, середина, стебель, листья. Опора в точке at."""
    r=random.Random(seed);P=[];F=[];U=[];cx,cy,sz=192.8,846.7,1024;Q=350/900
    def uv(px,py):return ((cx+(px-470)*Q)/sz,1-(cy+(py-480)*Q)/sz)
    ax=(45/407,-405/407);nx=(405/407,45/407)
    def pt(t,s):# вдоль лепестка и поперёк
        ra=95+t*(402-95);return uv(470+ax[0]*ra+nx[0]*s,480+ax[1]*ra+nx[1]*s)
    WP=[(0,17),(.25,25),(.5,35),(.75,38),(.92,24),(1,6)]
    for N,k,el,z0 in((15,1.0,.10,0),(14,.90,.42,.05),(11,.70,.80,.09)):
        for i in range(N):
            a=2*math.pi*(i+r.uniform(-.12,.12))/N+k*5;ln=k*(1+r.uniform(-.07,.05));ca,sa=math.cos(a),math.sin(a);b=len(P)
            for t,w in WP:
                d=.20+t*ln*.80;zz=z0+el*(t*.75-.42*t*t*(1.3-el))+r.uniform(-.004,.004);wd=w/38*.155*(.75+.25*k)
                for s_,q in((-1,.035),(0,0),(1,.035)):P.append(((d*ca-s_*wd*sa)*R,(d*sa+s_*wd*ca)*R,(zz+q*t)*R));U.append(pt(t,s_*w*.93))
            for j in range(len(WP)-1):
                for q in(0,1):F.append((b+j*3+q,b+j*3+q+1,b+j*3+q+4,b+j*3+q+3))
    b=len(P);S_=18
    for j,(d,z) in enumerate(((.30,.06),(.24,.17),(.12,.21))):
        for i in range(S_):a=2*math.pi*i/S_;P.append((d*R*math.cos(a),d*R*math.sin(a),z*R));q=d/.30*112;U.append(uv(470+q*math.cos(a),480+q*math.sin(a)))
    P.append((0,0,.20*R));U.append(uv(470,480))
    for j in(0,1):
        for i in range(S_):F.append((b+j*S_+i,b+j*S_+(i+1)%S_,b+(j+1)*S_+(i+1)%S_,b+(j+1)*S_+i))
    for i in range(S_):F.append((b+2*S_+i,b+2*S_+(i+1)%S_,b+3*S_))
    me=D.meshes.new(n);me.from_pydata(P,[],F);u=me.uv_layers.new(name='UVMap')
    for l in me.loops:u.data[l.index].uv=U[l.vertex_index]
    for p in me.polygons:p.use_smooth=True
    o=D.objects.new(n,me);S.collection.objects.link(o);me.materials.append(m if not isinstance(m,str) else M[m]);o['dyn']='';OB.append(o)
    T=Matrix.Rotation(az,4,'Z')@Matrix.Rotation(tilt,4,'Y');top=V((math.sin(tilt)*math.cos(az)*h*.35,math.sin(tilt)*math.sin(az)*h*.35,h));o.data.transform(Matrix.Translation(V(at)+top)@T)
    L=[o];pr=V(at);K=[V(at)+V((top.x*t*t,top.y*t*t,top.z*t)) for t in(.33,.66,1)]
    for q in K:L.append(cyl(pr,q,.0032,stem,v=8));pr=q
    L.append(cyl(K[-1]-V((0,0,.012)),K[-1]+V((0,0,.004)),.006,stem,v=10,r2=.013))
    for i in range(leaves):
        a=az+2.4*i+r.uniform(0,1);l=.10+r.uniform(0,.04);z=.03+i*.045;c,s_=math.cos(a),math.sin(a);ps=[];fs=[];us=[]
        for j in range(6):
            t=j/5;w=.022*math.sin(math.pi*min(.98,t*.9+.08));d=l*t;zz=z+.09*t-.10*t*t
            for sg in(-1,0,1):ps.append((at[0]+c*d-s_*w*sg,at[1]+s_*d+c*w*sg,at[2]+zz+abs(sg)*.006));us.append((.62+sg*.0+t*.0,.5))
        for j in range(5):
            for q in(0,1):fs.append((j*3+q,j*3+q+1,j*3+q+4,j*3+q+3))
        me=D.meshes.new('lf');me.from_pydata(ps,[],fs);e=D.objects.new('lf',me);S.collection.objects.link(e);fin(e,stem,'lf',smooth=True);L.append(e)
    return L
def slim(o,k):
    """Сначала сшиваем разрезанные вершины, иначе упрощение упирается в швы."""
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4);bm.to_mesh(o.data);bm.free();q=o.modifiers.new('d','DECIMATE');q.ratio=k;ap(o);print('стало',o.name,len(o.data.polygons));return o
def cloth(n,A,B_,C_,D_,m,sag=.06,NU=12,NV=10,th=.012):
    """Полотно между четырьмя точками, слегка провисает."""
    P=[];F=[];A,B_,C_,D_=map(V,(A,B_,C_,D_));nn=(B_-A).cross(D_-A).normalized()
    for j in range(NV+1):
        for i in range(NU+1):
            u,v=i/NU,j/NV;p=(A*(1-u)+B_*u)*(1-v)+(D_*(1-u)+C_*u)*v;k=math.sin(math.pi*u)*math.sin(math.pi*v)*sag+.010*math.sin(9*u*math.pi)*math.sin(math.pi*v);P.append(tuple(p-nn*k))
    for j in range(NV):
        for i in range(NU):a=j*(NU+1)+i;F.append((a,a+1,a+NU+2,a+NU+1))
    me=D.meshes.new(n);me.from_pydata(P,[],F);o=D.objects.new(n,me);S.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=th;q.offset=0;ap(o);return fin(o,m,n,smooth=True,uv=.9)
def one(n,node,loc,rot=0,sc=1,name=None,dec=1):
    """Одна часть модели по точному имени узла."""
    old=set(D.objects);bpy.ops.import_scene.gltf(filepath=B+f'm/{n}/{n}.gltf');new=[o for o in D.objects if o not in old];C.view_layer.update();o=next(x for x in new if re.sub(r'\.\d+$','',x.name)==node);o.data=o.data.copy();mw=o.matrix_world.copy();o.parent=None;o.matrix_basis.identity();o.data.transform(mw)
    for q in new:
        if q is not o:D.objects.remove(q)
    for u in list(o.data.uv_layers)[1:]:o.data.uv_layers.remove(u)
    o.data.uv_layers[0].name='UVMap';a,b=bb(o);o.data.transform(Matrix.Translation(V(loc))@Matrix.Rotation(math.radians(rot),4,'Z')@Matrix.Diagonal((sc,sc,sc,1))@Matrix.Translation((-(a[0]+b[0])/2,-(a[1]+b[1])/2,-a[2])));o['dyn']='';OB.append(o);o.name=name or node
    return slim(o,dec) if dec<1 else o
