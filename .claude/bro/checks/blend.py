import bpy, os, sys
s = bpy.context.scene
s.render.engine = "CYCLES"; s.cycles.device = "CPU"; s.cycles.samples = 4
s.render.resolution_x = s.render.resolution_y = 160
s.render.filepath = os.path.abspath(sys.argv[1]); bpy.ops.render.render(write_still=True)
