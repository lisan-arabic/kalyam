import sys;K='_'+sys.argv[5];NS=int(sys.argv[1]);SZ=int(sys.argv[2]);ND=int(sys.argv[3])
BL=sys.argv[4] if len(sys.argv)>4 else 's2.blend';exec(open(__import__('os').environ['ROOM']+'/head2.py').read())
import time,json,numpy as np
T0=time.time();dyn=[o for o in D.objects if o.type=='MESH' and o.get('dyn')=='d'];stat=[o for o in D.objects if o.type=='MESH' and not o.get('dyn')]
# светильник светится сам, свет ему не нужен, но он входит в общий предмет
for o in C.selected_objects:o.select_set(False)
for o in stat:o.select_set(True)
C.view_layer.objects.active=stat[0];bpy.ops.object.join();st=C.active_object;st.name='room';print('статичных граней',len(st.data.polygons),'движущихся',{o.name:len(o.data.polygons) for o in dyn})
_need=json.loads(sys.argv[6])+list(json.loads(sys.argv[7]));_no=[x for x in _need if x not in D.objects or D.objects[x].get('dyn')!='d'];assert not _no,_no
def uv2(L,ang,mar):
    for o in C.selected_objects:o.select_set(False)
    for o in L:
        o.select_set(True)
        while len(o.data.uv_layers)>1:o.data.uv_layers.remove(o.data.uv_layers[-1])
        u=o.data.uv_layers.new(name='Light');o.data.uv_layers.active=u;o.data.uv_layers['UVMap'].active_render=True
    C.view_layer.objects.active=L[0];bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(ang),island_margin=mar,area_weight=.3,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
uv2([st],72,.0014);print('развёртка',time.time()-T0);uv2(dyn,72,.003)
S.render.engine='CYCLES';c=S.cycles;c.device='CPU';c.max_bounces=6;c.diffuse_bounces=5;c.caustics_reflective=c.caustics_refractive=False;c.use_adaptive_sampling=False;c.sample_clamp_indirect=4
# отражения: панорама из середины комнаты
cam=D.cameras.new('pan');cam.type='PANO';cam.panorama_type='EQUIRECTANGULAR';o=D.objects.new('pan',cam);S.collection.objects.link(o);o.location=json.loads(sys.argv[8]) if len(sys.argv)>8 else (.1,-.1,1.35);o.rotation_euler=(math.radians(90),0,math.radians(-90));S.camera=o;S.render.resolution_x,S.render.resolution_y=512,256;c.samples=64;c.use_denoising=True;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='OPEN_EXR';S.render.filepath=B+'env'+K+'.exr';bpy.ops.render.render(write_still=True)
c.use_denoising=False
bpy.ops.wm.save_as_mainfile(filepath=B+'b'+K+'.blend')
for m in D.materials:
    if m.use_nodes:
        for x in m.node_tree.nodes:
            if x.type=='BSDF_PRINCIPLED':
                for l in list(m.node_tree.links):
                    if l.to_socket==x.inputs['Metallic']:m['ml']=1;m.node_tree.links.remove(l)
                m['mt']=x.inputs['Metallic'].default_value;x.inputs['Metallic'].default_value=0
for m in D.materials:
    if m.use_nodes:n=m.node_tree.nodes.new('ShaderNodeTexImage');n.name='LM';m.node_tree.nodes.active=n
def bake(L,im,sz,n):
    i=D.images.new(im,sz,sz,float_buffer=True,alpha=False);i.colorspace_settings.name='Non-Color'
    for m in D.materials:
        if m.use_nodes and 'LM' in m.node_tree.nodes:m.node_tree.nodes['LM'].image=i;m.node_tree.nodes.active=m.node_tree.nodes['LM']
    for o in C.selected_objects:o.select_set(False)
    for o in L:o.select_set(True);
    C.view_layer.objects.active=L[0];c.samples=n;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=6,margin_type='EXTEND',use_clear=True)
    a=np.empty(sz*sz*4,'f');i.pixels.foreach_get(a);np.save(B+im+'.npy',a.reshape(sz,sz,4)[::-1,:,:3]);print(im,'готово',time.time()-T0,flush=True)
import json
hide=json.loads(sys.argv[6]);up=json.loads(sys.argv[7]) # что убрать из просчёта комнаты; что приподнять для своего света
for n in hide:D.objects[n].hide_render=True
if NS:bake([st],'lm_s'+K,SZ,NS)
for n in hide:D.objects[n].hide_render=False
for n,q in up.items():D.objects[n].location=[a+b for a,b in zip(D.objects[n].location,q)]
C.view_layer.update()
for o in dyn:o.hide_render=False
if ND:bake(dyn,'lm_d'+K,2048,ND)
print('всё',time.time()-T0)
