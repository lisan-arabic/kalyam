import os
BL='s1.blend';exec(open(os.environ['ROOM']+'/head.py').read())
from mathutils import Matrix
RX,RY,RZ=2.2,2.0,2.66
# стол у правой стены
model('wooden_table_02',(1.80,.62,0),90,1,'table')
T=.80
model('dining_chair_02',(1.24,1.02,0),-112,1,'chair',dec=.3)
model('desk_lamp_arm_01',(1.95,1.02,T),200,.62,'lamp',dec=.3)
model('alarm_clock_01',(1.98,.30,T),-62,1,'alarm',dec=.45,drop=('Glass',))
c=model('wall_clock',(2.155,.35,1.62),-90,1.05,'clock',dyn='d')
model('potted_plant_04',(-1.95,-.72,.66),20,1.25,'plant',dec=.6)
model('potted_plant_04',(.88,1.905,.922),70,1.0,'plant2',dec=.5)
model('modern_ceiling_lamp_01',(.05,-.1,2.10),0,.59,'ceilamp',dec=.6)
# полка с книгами
box(1.96,2.2,-1.62,-.62,1.36,1.385,'wal','shelf',.004)
for y in(-1.5,-.74):box(1.98,2.19,y-.006,y+.006,1.27,1.36,'dark','br',.002)
cs=[(.15,.24,.36),(.52,.16,.14),(.16,.34,.30),(.78,.76,.70),(.34,.36,.40),(.11,.14,.2),(.55,.38,.28)];y=-1.56
for i in range(17):
    w=random.uniform(.022,.044);H=random.uniform(.19,.265);dd=random.uniform(.13,.17);k=cs[i%len(cs)] if i%3 else random.choice(cs);nm='bk%d'%(cs.index(k));M.get(nm) or M.__setitem__(nm,mat(nm,k,.62));x1=2.17
    if i in(8,):y+=.09;continue
    box(x1-dd,x1,y,y+w,1.386,1.386+H,nm,'bk',.004);box(x1-dd+.004,x1-.004,y+.003,y+w-.003,1.386+H-.002,1.386+H+.0005,'pages','bp',0);y+=w+.0015
# картина на стене у двери
px,pz=-.95,1.52;L=[box(px-.36,px+.36,-RY+.004,-RY+.012,pz-.25,pz+.25,'paper','pb',0)]
for a in((px-.38,px+.38,pz-.27,pz-.24),(px-.38,px+.38,pz+.24,pz+.27),(px-.38,px-.35,pz-.27,pz+.27),(px+.35,px+.38,pz-.27,pz+.27)):L.append(box(a[0],a[1],-RY+.004,-RY+.03,a[2],a[3],'wal','pf',.004))
me=D.meshes.new('pa');me.from_pydata([(px+.29,-RY+.0135,pz-.19),(px-.29,-RY+.0135,pz-.19),(px-.29,-RY+.0135,pz+.19),(px+.29,-RY+.0135,pz+.19)],[],[(0,1,2,3)]);o=D.objects.new('pa',me);S.collection.objects.link(o);fin(o,'art','pa')
for l,q in zip(o.data.uv_layers['UVMap'].data,((0,.1),(.62,.1),(.62,.78),(0,.78))):l.uv=q
L.append(o);join(L,'picture',(px,-RY,pz+.24),'d')
# ковёр
o=box(-.92,1.02,-1.28,.16,.001,.013,'rug','rug',.004,dyn='d')
for p in o.data.polygons:
    for l in p.loop_indices:v=o.data.vertices[o.data.loops[l].vertex_index].co;o.data.uv_layers['UVMap'].data[l].uv=((v.x+.92)/1.94,(v.y+1.28)/1.44)
join([o],'rug',(-.92,-.56,0),'d')
# ключи, книга, записки: в открытых, освещённых местах; место в игре задаёт код
def key(n,m,at,dy):
    x,y,z=at;L=[]
    bpy.ops.mesh.primitive_torus_add(major_radius=.0135,minor_radius=.0032,major_segments=32,minor_segments=10,location=(x,y,z));o=C.active_object;L.append(fin(o,m,'kr',smooth=True))
    L+=[cyl((x+.013,y,z),(x+.062,y,z),.0030,m),cyl((x+.0145,y,z),(x+.019,y,z),.0052,m),cyl((x+.021,y,z),(x+.0235,y,z),.0045,m),box(x+.046,x+.051,y-.0125,y-.001,z-.0013,z+.0013,m,'kt',.0004),box(x+.053,x+.0585,y-.0145,y-.001,z-.0013,z+.0013,m,'kt',.0004),box(x+.048,x+.0565,y-.0095,y-.007,z-.0013,z+.0013,m,'kt',0)];return join(L,n,(x,y,z),'d')
key('keyS','silver',(1.62,.42,T+.02),1);key('keyG','gold',(1.62,.52,T+.02),1)
def book(at):
    x,y,z=at;w,H,t=.15,.21,.03;L=[box(x-w/2,x+w/2,y-H/2,y+H/2,z,z+.003,'cover','c',.001),box(x-w/2,x+w/2,y-H/2,y+H/2,z+t-.003,z+t,'cover','c',.001),box(x-w/2-.003,x-w/2+.001,y-H/2,y+H/2,z,z+t,'cover','c',.0015),box(x-w/2,x+w/2-.006,y-H/2+.005,y+H/2-.005,z+.003,z+t-.003,'pages','c',.001),box(x-.045,x+.045,y+.02,y+.024,z+t,z+t+.0006,'silver','c',0),box(x-.045,x+.045,y-.024,y-.02,z+t,z+t+.0006,'silver','c',0)];return join(L,'book',at,'d')
book((1.62,.72,T+.002))
def note(n,at,w=.12,H=.08):
    x,y,z=at;nx=6;P=[];F=[]
    for j in(0,1):
        for i in range(nx+1):s=i/nx-.5;P.append((x+(j-.5)*H,y+s*w,z+.004*(2*s)**2+.0012))
    for i in range(nx):F.append((i,i+nx+1,i+nx+2,i+1))
    me=D.meshes.new(n);me.from_pydata(P,[],F);o=D.objects.new(n,me);S.collection.objects.link(o);u=me.uv_layers.new(name='UVMap')
    for l in me.loops:u.data[l.index].uv=((l.vertex_index%(nx+1))/nx,l.vertex_index//(nx+1))
    fin(o,'paper',n,smooth=True,box=False,dyn='d');join([o],n,at,'d')
    if sum(p.normal.z for p in o.data.polygons)<0:o.data.flip_normals()
note('note1',(1.62,.86,T),.17,.12);note('note2',(1.62,1.06,T));note('note3',(1.75,.52,T))
# свет
w=D.worlds.new('w');S.world=w;w.use_nodes=True;t=w.node_tree;b=next(n for n in t.nodes if n.type=='BACKGROUND');e=t.nodes.new('ShaderNodeTexEnvironment');e.image=D.images.load(B+'h/limpopo_golf_course.jpg');mp=t.nodes.new('ShaderNodeMapping');tc=t.nodes.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,math.radians(-60));t.links.new(tc.outputs['Generated'],mp.inputs[0]);t.links.new(mp.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],b.inputs[0]);b.inputs[1].default_value=2.6
def light(k,n,loc,en,col,**a):
    l=D.lights.new(n,k);l.energy=en;l.color=col;o=D.objects.new(n,l);o.location=loc;S.collection.objects.link(o)
    for q,v in a.items():setattr(l,q,v)
    return o
s=light('SUN','sun',(0,0,5),7.5,(1,.86,.70),angle=math.radians(1.2));s.rotation_euler=(-V((-.50,-1,-.62))).to_track_quat('Z','Y').to_euler()
a=light('AREA','win',(.52,2.3,1.55),62,(.80,.90,1),shape='RECTANGLE',size=1.25,size_y=1.2);a.rotation_euler=(math.radians(-90),0,0);a.visible_camera=False
light('POINT','bulb',(.05,-.1,2.0),34,(1,.86,.72),shadow_soft_size=.13);light('POINT','desk',(1.66,.88,1.13),4,(1,.84,.66),shadow_soft_size=.05);light('POINT','sin',(-1.97,-1.44,.9),.35,(1,.95,.9),shadow_soft_size=.05);light('POINT','dr1',(-1.95,-1.43,.55),.5,(1,.95,.9),shadow_soft_size=.05);light('POINT','dr2',(-1.95,-.81,.55),.5,(1,.95,.9),shadow_soft_size=.05);light('AREA','hall',(.76,-3.2,2.4),34,(1,.90,.80),size=.8)
for o in D.objects:
    if o.name in('view',):
        o.visible_shadow=o.visible_diffuse=o.visible_glossy=False
m=D.materials['view'];t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');i=next(x for x in t.nodes if x.type=='TEX_IMAGE');t.links.new(i.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=1.4;p.inputs['Base Color'].default_value=(0,0,0,1)
for l in list(t.links):
    if l.to_socket==p.inputs['Base Color']:t.links.remove(l)
# круглое стекло светильника светится само
for n in('modern_ceiling_globe','modern_ceiling_lamp_01_glass'):
    if n in D.materials:q=next(x for x in D.materials[n].node_tree.nodes if x.type=='BSDF_PRINCIPLED');q.inputs['Emission Color'].default_value=(1,.92,.82,1);q.inputs['Emission Strength'].default_value=2.2
D.objects['ceilamp'].visible_shadow=False
o=D.objects['duvet'];q=o.modifiers.new('d','DECIMATE');q.ratio=.3;ap(o)
bpy.ops.wm.save_as_mainfile(filepath=B+'s2b.blend')
