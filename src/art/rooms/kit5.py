# добавка к набору: модели с подвижными частями, мешки, ценники, светильники
exec(open(__import__('os').environ['ROOM']+'/kit.py').read())
def parts(n,loc,rot=0,sc=1,groups={},name=None,dec=1,drop=()):
    """Модель целиком, но названные узлы становятся отдельными предметами. groups: имя → (узлы, ось или None)."""
    old=set(D.objects);bpy.ops.import_scene.gltf(filepath=B+f'm/{n}/{n}.gltf');new=[o for o in D.objects if o not in old];C.view_layer.update();ms=[o for o in new if o.type=='MESH' and not any(d in o.name for d in drop)]
    W_={o:o.matrix_world.copy() for o in ms};P=[W_[o]@v.co for o in ms for v in o.data.vertices];lo=V([min(p[i] for p in P) for i in range(3)]);hi=V([max(p[i] for p in P) for i in range(3)])
    T=Matrix.Translation(V(loc))@Matrix.Rotation(math.radians(rot),4,'Z')@Matrix.Diagonal((sc,sc,sc,1))@Matrix.Translation(-V(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z)));g={};out={}
    for o in ms:
        nm=re.sub(r'\.\d+$','',o.name);o.data=o.data.copy();o.parent=None;o.matrix_basis.identity();o.data.transform(T@W_[o])
        for u in list(o.data.uv_layers)[1:]:o.data.uv_layers.remove(u)
        o.data.uv_layers[0].name='UVMap'
        if dec<1:q=o.modifiers.new('d','DECIMATE');q.ratio=dec;ap(o)
        o['dyn']='';OB.append(o);k=next((a for a,(L,_) in groups.items() if nm in L),None);g.setdefault(k,[]).append(o)
    for o in new:
        if o not in ms:D.objects.remove(o)
    for k,L in g.items():
        if k is None:
            r=join(L,name or n,None,'') if len(L)>1 else L[0];r.name=name or n;r['dyn']='';out[None]=r;continue
        Q=[v.co for o in L for v in o.data.vertices];a=[min(p[i] for p in Q) for i in range(3)];b=[max(p[i] for p in Q) for i in range(3)];pv=groups[k][1];pv=pv(a,b) if callable(pv) else pv or [(x+y)/2 for x,y in zip(a,b)]
        out[k]=join(L,k,tuple(pv),'d')
    print('части',n,[k for k in g],'размер',[round(x*sc,2) for x in hi-lo],sum(len(o.data.polygons) for o in out.values()));return out
def bb(o):P=[o.matrix_basis@v.co for v in o.data.vertices];return [min(p[i] for p in P) for i in range(3)],[max(p[i] for p in P) for i in range(3)]
def sack(n,x,y,z,w,d,h,m,tie='dark',seed=0):
    """Холщовый мешок с перевязанным верхом."""
    r=random.Random(seed);seg=40;K=[(0,.0),(.80,.0),(.97,.035),(1.04,.16),(1.05,.34),(1.0,.54),(.88,.70),(.62,.80),(.30,.855),(.235,.875),(.30,.905),(.48,.965),(.52,1.0),(.44,.995),(.0,.93)];P=[];F=[];ph=[r.uniform(0,6.3) for _ in range(5)]
    for j,(q,t) in enumerate(K):
        for i in range(seg):
            a=2*math.pi*i/seg;fold=(.05 if t>.6 else .012)*math.sin(9*a+ph[0])+(.03 if t>.6 else .010)*math.sin(14*a+ph[1])+.02*math.sin(3*a+ph[2]+t*4);c,s_=math.cos(a),math.sin(a);e=.72 if t<.7 else 1;cx=math.copysign(abs(c)**e,c);sy=math.copysign(abs(s_)**e,s_);k=q*(1+fold);P.append((x+cx*k*w/2,y+sy*k*d/2,z+t*h+.008*math.sin(5*a+ph[3])*(t>.9)))
    for j in range(len(K)-1):
        for i in range(seg):F.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i))
    me=D.meshes.new(n);me.from_pydata(P,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o);fin(o,m,n,smooth=True,uv=2.2)
    bpy.ops.mesh.primitive_torus_add(major_radius=w*.125,minor_radius=.0045,major_segments=28,minor_segments=8,location=(x,y,z+.873*h));t=C.active_object;t.scale=(1,d/w,1);C.view_layer.update();t.data.transform(Matrix.Translation(t.location)@Matrix.Diagonal((1,d/w,1,1)));t.matrix_basis.identity();fin(t,tie,n+'t',smooth=True);return [o,t]
def tubes(xs,y0,y1,RZ,en=42,col=(1,.97,.92)):
    for x in xs:
        box(x-.09,x+.09,y0,y1,RZ-.10,RZ-.06,'white','lf',.004);box(x-.08,x+.08,y0+.01,y1-.01,RZ-.104,RZ-.0995,'led','ll',0)
        for y in(y0+.35,y1-.35):cyl((x,y,RZ-.06),(x,y,RZ),.006,'steel')
        light('AREA','lt%d'%int(x*10),(x,(y0+y1)/2,RZ-.115),en,col,shape='RECTANGLE',size=.16,size_y=y1-y0-.1)
def viewmat(src,*a):
    viewpic(src,*a,'vw_%s.jpg'%src);D.materials.remove(M['view']);M['view']=mat('view',tex='vw_'+src,nor=0)
def ledm():M['led']=mat('led',(1,1,1),.5,em=((1,.97,.92),3.2));M['led'].name='globe_led'
def cushion(n,at,w,d,h,m,rx=0,rz=0,seed=0,box_=.0,uv=1.6,pipe=None):
    """Подушка: пухлая середина, поджатые края. box_: высота прямого бока (для сидений)."""
    N=18;r=random.Random(seed);P=[];F=[];ph=[r.uniform(0,6.3) for _ in range(4)]
    def f(u,v):
        e=(1-abs(u)**3.2)*(1-abs(v)**3.2);return max(e,0)**.42
    for sg in(1,-1):
        for j in range(N+1):
            for i in range(N+1):
                u=2*i/N-1;v=2*j/N-1;q=1-.05*(1-abs(v)**2)*abs(u)**4-.05*(1-abs(u)**2)*abs(v)**4*0;x=u*w/2*(1-.045*(1-v*v)*abs(u)**3);y=v*d/2*(1-.045*(1-u*u)*abs(v)**3);z=sg*(h/2*f(u,v)*(1+.05*math.sin(5*u+ph[0])*math.sin(4*v+ph[1]))+box_/2);P.append((x,y,z))
    K=(N+1)**2
    for j in range(N):
        for i in range(N):a=j*(N+1)+i;F.append((a,a+1,a+N+2,a+N+1));F.append((K+a,K+a+N+1,K+a+N+2,K+a+1))
    E=[i for i in range(N)]+[i*(N+1)+N for i in range(N)]+[N*(N+1)+N-i for i in range(N)]+[(N-i)*(N+1) for i in range(N)]
    if box_:
        for a,b in zip(E,E[1:]+E[:1]):F.append((b,a,K+a,K+b))
    me=D.meshes.new(n);me.from_pydata(P,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);S.collection.objects.link(o);fin(o,m,n,smooth=True,uv=uv)
    L=[o]
    if pipe:
        for zz in((box_/2,-box_/2) if box_ else (0,)):
            c=D.curves.new('pp','CURVE');c.dimensions='3D';c.bevel_depth=.006;c.bevel_resolution=1;s_=c.splines.new('POLY');s_.points.add(len(E)-1);s_.use_cyclic_u=True
            for pt,e_ in zip(s_.points,E):pt.co=(P[e_][0],P[e_][1],zz,1)
            t=D.objects.new('pp',c);S.collection.objects.link(t);C.view_layer.update();me=D.meshes.new_from_object(t.evaluated_get(C.evaluated_depsgraph_get()));D.objects.remove(t);t=D.objects.new('pp',me);S.collection.objects.link(t);fin(t,pipe,'pp',smooth=True);L.append(t)
    T=Matrix.Translation(V(at))@Matrix.Rotation(math.radians(rz),4,'Z')@Matrix.Rotation(math.radians(rx),4,'X')
    for q in L:q.data.transform(T)
    return L
_fin=finish
def finish(out,**k):
    T={}
    for o in D.objects:
        if o.type=='MESH':n=re.sub(r'[\d._]+$','',o.name);t=sum(len(p.vertices)-2 for p in o.data.polygons);T[n]=T.get(n,0)+t
    print('ТЯЖЁЛЫЕ',sorted(T.items(),key=lambda x:-x[1])[:16]);_fin(out,**k)
