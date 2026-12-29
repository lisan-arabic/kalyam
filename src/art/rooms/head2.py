import re
_s=open(__import__('os').environ['ROOM']+'/room.py').read().replace("__file__",repr(__import__('os').environ['ROOM']+'/room.py'))
_h=_s[:_s.index("# перекрашенные копии")].replace("bpy.ops.wm.read_factory_settings(use_empty=True)","bpy.ops.wm.open_mainfile(filepath=B+BL)");exec(_h)
_d=_s[_s.index("OB=[]"):_s.index("# --- коробка комнаты")];exec(_d);exec(_s[_s.index("def model("):]);OB=[o for o in D.objects if o.type=='MESH'];M={m.name:m for m in D.materials}
