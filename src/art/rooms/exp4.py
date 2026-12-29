import bpy,sys,os
B=__import__('os').environ['ROOM']+'/';O=sys.argv[1]+'/';N=sys.argv[2];bpy.ops.wm.open_mainfile(filepath=B+'b_'+N+'.blend');D=bpy.data
for m in [x for x in D.materials if x.name.startswith('view')]:
    t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');i=next(x for x in t.nodes if x.type=='TEX_IMAGE');t.links.new(i.outputs[0],p.inputs['Base Color'])
    for l in list(t.links):
        if l.to_socket==p.inputs['Emission Color']:t.links.remove(l)
    p.inputs['Emission Strength'].default_value=0
for m in D.materials:
    if m.use_nodes:
        for q in m.node_tree.nodes:
            if q.type=='BSDF_PRINCIPLED':q.inputs['Emission Strength'].default_value=0
big={'floor','wall','rug','view','wal'}
for im in D.images:
    if im.name in('Render Result','Viewer Node') or not im.size[0] or im.name.startswith('lm_') or im.name.endswith(('golf_course.jpg','.hdr','.exr')):continue
    k=os.path.basename(im.filepath or im.name).split('.')[0];s=1024 if k in big or 'herring' in k and 'nor' in k else 512
    if max(im.size)>s:im.scale(s*im.size[0]//max(im.size),s*im.size[1]//max(im.size))
for o in list(D.objects):
    if o.type!='MESH':D.objects.remove(o)
S=bpy.context.scene;S.render.image_settings.file_format='PNG'
bpy.ops.export_scene.gltf(filepath=B+'raw_'+N+'.glb',export_format='GLB',export_image_format='JPEG',export_image_quality=95,export_yup=True,export_apply=False,export_lights=False,export_cameras=False,export_animations=False,export_tangents=False,export_materials='EXPORT',export_vertex_color='NONE',export_extras=False)
print('glb',os.path.getsize(B+'raw_'+N+'.glb')//1024,[o.name for o in D.objects])
# панорама отражений
im=D.images.load(B+'env_'+N+'.exr');import numpy as np;a=np.empty(512*256*4,'f');im.pixels.foreach_get(a);np.save(B+'env_'+N+'.npy',a.reshape(256,512,4)[::-1,:,:3])
