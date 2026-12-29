import os
import bpy,sys,os
B=os.environ['ROOM']+'/';O=sys.argv[1]+'/';bpy.ops.wm.open_mainfile(filepath=B+'s3.blend');D=bpy.data
m=D.materials['view'];t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');i=next(x for x in t.nodes if x.type=='TEX_IMAGE');t.links.new(i.outputs[0],p.inputs['Base Color'])
for l in list(t.links):
    if l.to_socket==p.inputs['Emission Color']:t.links.remove(l)
p.inputs['Emission Strength'].default_value=0
for n in('modern_ceiling_globe','modern_ceiling_lamp_01_glass'):
    q=next(x for x in D.materials[n].node_tree.nodes if x.type=='BSDF_PRINCIPLED');q.inputs['Emission Strength'].default_value=0
big={'floor','wall','rug','view','wal'}
for im in D.images:
    if im.name in('Render Result','Viewer Node') or not im.size[0] or im.name.startswith('lm_') or im.name.endswith('golf_course.jpg'):continue
    k=os.path.basename(im.filepath or im.name).split('.')[0];s=1024 if k in big or 'herring' in k and 'nor' in k else 512
    if max(im.size)>s:im.scale(s*im.size[0]//max(im.size),s*im.size[1]//max(im.size))
for o in list(D.objects):
    if o.type!='MESH':D.objects.remove(o)
S=bpy.context.scene;S.render.image_settings.file_format='PNG'
bpy.ops.export_scene.gltf(filepath=O+'room.glb',export_format='GLB',export_image_format='JPEG',export_image_quality=84,export_yup=True,export_apply=False,export_lights=False,export_cameras=False,export_animations=False,export_tangents=False,export_materials='EXPORT',export_vertex_color='NONE',export_extras=False)
print('glb',os.path.getsize(O+'room.glb')//1024,[o.name for o in D.objects])
# панорама отражений
im=D.images.load(B+'env.exr');import numpy as np;a=np.empty(512*256*4,'f');im.pixels.foreach_get(a);np.save(B+'env.npy',a.reshape(256,512,4)[::-1,:,:3])
