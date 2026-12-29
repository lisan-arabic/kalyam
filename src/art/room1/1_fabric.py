import os
exec(open(os.environ['ROOM']+'/room.py').read().replace("__file__","os.environ['ROOM']+'/room.py'"))
bpy.ops.wm.save_as_mainfile(filepath=B+'s1.blend')
