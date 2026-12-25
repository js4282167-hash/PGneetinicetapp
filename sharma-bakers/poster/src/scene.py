"""The shop's signboard, dressed for Christmas, above a cake on the counter.
   $BPY scene.py OUT.png WIDTH SAMPLES a4|post
Uses fruitcake.py and the helpers in ../../render/food.py. Every flat surface that carries text faces the camera squarely,
so LAYOUT (in mm for a4, in px/5 for post) is also what build.js uses to place the lettering."""
import sys, os, json
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'render'))
from food import *
import food as F, fruitcake as C
out, width, spp, kind = sys.argv[1:]; width = int(width)
L = json.load(open(os.path.join(HERE, 'layout.json')))[kind]
PW, PH = L['page']; D = 21.0; SPAN = L['span']; EYE = 6.3          # SPAN: units across the page at the cake; EYE: camera height
K = PW/SPAN*D                                                       # mm on paper = K * units / depth
WALL, FRONT = 2.4, -2.75                                            # wall and counter front, measured from the cake (+ is away)
FOOT = L['counterTop']                                              # paper y where the counter's front edge falls
HZ = FOOT-K*EYE/(D+FRONT)                                           # paper y of the camera's eye line
def X(mm, y): return (mm-PW/2)*(D+y)/K
def Z(mm, y): return EYE-(mm-HZ)*(D+y)/K

F.wipe(); S = F.S; mats(); random.seed(12)
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = lin('#fff3e0'); b.inputs[1].default_value = .24

def wood(a, b_, r=.4):
    m = mat(a, r, coat=.18, coatr=.3, vary=(b_, 2.2, .3), bump=[(5, .25, 8), (30, .12, 4)]); n = m.node_tree
    for t in [t for t in n.nodes if t.type == 'TEX_NOISE']:
        g = n.nodes.new('ShaderNodeMapping'); g.inputs['Scale'].default_value = (.22, 3.2, 3.2); c = [x for x in n.links if x.to_node == t][0].from_socket; n.links.new(c, g.inputs[0]); n.links.new(g.outputs[0], t.inputs['Vector'])
    return m
def box(x0, x1, y0, y1, z0, z1, m, bev=.03):
    o = obj('box', [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, smooth=False)
    if bev: k = o.modifiers.new('b', 'BEVEL'); k.width = bev; k.segments = 4
    return o

# wall, counter
obj('wall', [(-20, WALL, -8), (20, WALL, -8), (20, WALL, 24), (-20, WALL, 24)], [(0, 1, 2, 3)], wallm := mat('#ffc000', .85, bump=[(1.3, .5, 8), (20, .22, 5)], vary=('#ffcb10', .6, .35)))
box(-20, 20, FRONT-.12, WALL, -.3, 0, wood('#6b3a1c', '#3f1f0e', .3), .05)
box(-20, 20, FRONT, FRONT+.4, -9, -.3, wood('#371b0e', '#241109', .55), 0)

# the signboard: painted black board in a yellow moulding
sx0, sy0, sx1, sy1 = L['sign']; SY = WALL-.34
x0, x1, zt, zb = X(sx0, SY), X(sx1, SY), Z(sy0, SY), Z(sy1, SY); t = .19
black = mat('#0d0a07', .6, spec=.2, bump=[(3, .12, 6), (40, .05, 3)]); edge = black
box(x0-.07, x1+.07, SY+.12, WALL, zb-.07, zt+.07, edge, .02)
yel = mat('#ffbe00', .38, coat=.4, coatr=.2, bump=[(6, .1, 5)]); cream = mat('#fbf0d2', .5)
box(x0+t-.03, x1-t+.03, SY+.06, WALL, zb+t-.03, zt-t+.03, black, 0)
for a in ((x0, x1, zt-t, zt), (x0, x1, zb, zb+t), (x0, x0+t, zb+t, zt-t), (x1-t, x1, zb+t, zt-t)): box(a[0], a[1], SY-.03, WALL, a[2], a[3], yel, .045)
g, e = .3, .03
for a in ((x0+g, x1-g, zt-g-e, zt-g), (x0+g, x1-g, zb+g, zb+g+e), (x0+g, x0+g+e, zb+g, zt-g), (x1-g-e, x1-g, zb+g, zt-g)): box(a[0], a[1], SY+.045, SY+.08, a[2], a[3], cream, 0)

# fir: one twig with real needles, copied many times
fir = [mat('#1d4a26', .5, .12, (.3, 1, .3), .02, coat=.15, vary=('#3c7436', 3, .3)), mat('#163c22', .5, .12, (.3, 1, .3), .02, coat=.15, vary=('#2b5c30', 3, .3))]; bark = mat('#4a2c17', .8)
def twig(seed, Len=1.0):
    rnd = random.Random(seed); vs, fs, mi = [], [], []
    def stem(p, d, ln, r):
        n = int(ln*105); q = d.orthogonal().normalized(); q2 = d.cross(q); prev = None
        for i in range(9):
            c = p+d*ln*i/8; rr = r*(1-.7*i/8); k = len(vs)
            for j in range(5): vs.append(c+q*cos(j/5*TAU)*rr+q2*sin(j/5*TAU)*rr)
            if prev is not None:
                for j in range(5): fs.append((prev+j, prev+(j+1) % 5, k+(j+1) % 5, k+j)); mi.append(1)
            prev = k
        for i in range(n):
            f = i/n; c = p+d*ln*(f+.02); a = i*2.39996; o = q*cos(a)+q2*sin(a); nl = rnd.uniform(.13, .19)*(1-.45*f**3); v = (o*1.0+d*rnd.uniform(.55, 1.0)).normalized(); s = v.cross(d).normalized(); u = v.cross(s); wd = .0095; k = len(vs)
            vs.extend([c+s*wd*.6, c-s*wd*.6, c+u*wd*.6, c+v*nl*.55+s*wd, c+v*nl*.55-s*wd, c+v*nl*.55+u*wd, c+v*nl]); fs.extend([(k, k+1, k+4, k+3), (k+1, k+2, k+5, k+4), (k+2, k, k+3, k+5), (k+3, k+4, k+6), (k+4, k+5, k+6), (k+5, k+3, k+6)]); mi.extend([0]*6)
    d = Vector((1, 0, 0)); stem(Vector((0, 0, 0)), d, Len, .017)
    for i, f in enumerate((.18, .34, .5, .66)):
        sd = 1 if i % 2 else -1
        for sd in (1, -1): stem(d*Len*(f+.04*sd), Vector((.75, sd*.72, rnd.uniform(-.2, .25))).normalized(), Len*(.52-.42*f), .011)
    o = obj('twig', vs, fs, fir[seed % 2]); o.data.materials.append(bark); o.data.polygons.foreach_set('material_index', mi); o.location.z = -60; return o
TW = [twig(i) for i in range(4)]
def sprig(p, d, s=1, up=None):
    """a twig at p pointing along d"""
    q = Vector(d).to_track_quat('X', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(random.uniform(-.9, .9), 4, 'X'); c = random.choice(TW).copy(); S.collection.objects.link(c); c.matrix_world = Matrix.Translation(p) @ q @ Matrix.Scale(s, 4); return c

red = mat('#a8081a', .14, .2, (1, .1, .05), .05, coat=1, coatr=.04, vary=('#7c0412', 3, .3)); dot = mat('#1d0d08', .8)
def berry(p, r):
    o = lathe([(.0001, -1), (.38, -.92), (.71, -.7), (.92, -.38), (1, 0), (.92, .38), (.71, .7), (.38, .92), (.1, .97), (.0001, .93)], red, 32, sub=1); return at(o, *p, random.uniform(0, 6), random.uniform(0, 6), 0, r)
def berries(p, r=.115, n=3, fwd=(0, -1, 0)):
    p = Vector(p); f = Vector(fwd)
    for i in range(n):
        a = i/n*TAU+random.random(); berry(p+Vector((cos(a)*r*1.12, 0, sin(a)*r*1.12))+f*random.uniform(0, .06), r*random.uniform(.88, 1.08))

bulbm = bpy.data.materials.new('bulb'); bulbm.use_nodes = True; nt = bulbm.node_tree; nt.nodes.clear(); em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = lin('#ffb24a'); em.inputs[1].default_value = 5; nt.links.new(em.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0])
wire = mat('#10261a', .5); cap = mat('#0f2418', .4)
BULBS = []
def bulb(p, d=(0, -.3, -1), s=1, power=2.6):
    c = Vector(p)+Vector(d).normalized()*.15*s; BULBS.append(((PW/2+K*c.x/(D+c.y))/PW, (HZ-K*(c.z-EYE)/(D+c.y))/PH))
    q = Vector(d).to_track_quat('Z', 'Y').to_matrix().to_4x4(); m = Matrix.Translation(p) @ q @ Matrix.Scale(s, 4)
    lathe([(.0001, 0), (.028, 0), (.03, .07), (.0001, .07)], cap, 16).matrix_world = m
    lathe([(.0001, .06), (.03, .07), (.044, .12), (.038, .18), (.018, .22), (.0001, .235)], bulbm, 20, sub=1).matrix_world = m
    l = bpy.data.lights.new('b', 'POINT'); l.energy = power*.55; l.color = lin('#ffad4d')[:3]; l.shadow_soft_size = .3; o = bpy.data.objects.new('b', l); S.collection.objects.link(o); o.location = Vector(p)+Vector(d).normalized()*.15+Vector((0, -.6, 0)); o.visible_camera = o.visible_glossy = False

def garland(path, thick, every, light, seed, dens=1.0):
    """fir along a path of points, with berries and bulbs"""
    random.seed(seed); P = [Vector(p) for p in path]; ln = [0]
    for a, c in zip(P, P[1:]): ln.append(ln[-1]+(c-a).length)
    def pt(s):
        for i in range(len(P)-1):
            if s <= ln[i+1]: f = (s-ln[i])/(ln[i+1]-ln[i]); return P[i].lerp(P[i+1], f), (P[i+1]-P[i]).normalized()
        return P[-1], (P[-1]-P[-2]).normalized()
    T = ln[-1]; s = 0
    while s < T:
        p, d = pt(s); n = d.cross(Vector((0, 1, 0))).normalized(); a = random.uniform(-.75, .75); sg = 1 if random.random() < .8 else -1
        sprig(p+n*random.uniform(-.04, .04), d*sg+n*a+Vector((0, random.uniform(-.55, .05), 0)), thick*random.uniform(.75, 1.15)); s += .075/dens
    s = every*.6
    while s < T: p, d = pt(s); n = d.cross(Vector((0, 1, 0))).normalized(); berries(p+n*random.uniform(-.06, .1)+Vector((0, -.3, 0)), random.uniform(.085, .11), random.choice((3, 3, 4))); s += every*random.uniform(.85, 1.15)
    s = light*.45; k = 0
    while s < T:
        p, d = pt(s); n = d.cross(Vector((0, 1, 0))).normalized(); j = 1 if k % 2 else -1; bulb(p+n*j*.13+Vector((0, -.27, 0)), n*j+Vector((random.uniform(-.4, .4), -.5, 0)), 1.12, .5); s += light*random.uniform(.9, 1.1); k += 1

# garland over the top of the sign, hanging down a little at each end
GY = SY-.12; m = .1; drop_ = L['drop']*(D+SY)/K
def top(u): return zt+.10-.10*sin(u*TAU*1.5)**2
path = [(x0-m, GY, zt-drop_), (x0-m*1.3, GY, zt-drop_*.5), (x0-m*.6, GY, zt-.12)]+[(x0+(x1-x0)*u, GY, top(u)) for u in [i/24 for i in range(1, 24)]]+[(x1+m*.6, GY, zt-.12), (x1+m*1.3, GY, zt-drop_*.5), (x1+m, GY, zt-drop_)]
mid = len(path)//2
garland(path[:mid+1][::-1], .52, 1.0, .62, 3); garland(path[mid:], .52, 1.0, .62, 4)

# the cake on its stand, with a piece cut out, and the slice on a plate
CS, CX = L['cake'], L['cakeX']; PX, PY = L['slice']; fr = C.fruits(); crumbs = C.materials(); LOW = .5
def whole():
    st = stand(); st.scale = (.9, .9, LOW/.93)
    for o in C.cut_cake(fr, crumbs): o.matrix_world = Matrix.Translation((0, 0, LOW)) @ o.matrix_world
placed(whole, CX, 0, 0, CS)
def piece(): plate(1.08); C.slice_(fr, crumbs)
placed(piece, PX, PY, 0, CS*.92, 2.72)

# fir, cones and berries on the counter, either side of the stand
cone = mat('#5a3419', .6, vary=('#8d5c30', 5, .3), bump=[(30, .3, 4)])
def pinecone():
    base = obj('sc', [(0, -.05, 0), (0, .05, 0), (.13, -.075, .03), (.13, .075, .03), (.19, -.045, .065), (.19, .045, .065), (.205, 0, .085)], [(0, 2, 3, 1), (2, 4, 5, 3), (4, 6, 5)], cone); k = base.modifiers.new('s', 'SOLIDIFY'); k.thickness = .022; k = base.modifiers.new('v', 'SUBSURF'); k.levels = k.render_levels = 2
    lathe([(.0001, 0), (.12, .05), (.14, .3), (.05, .62), (.0001, .66)], bark, 24)
    for i in range(80):
        f = i/80; a = i*2.39996; r = .06+.1*sin(pi*min(1, f*1.05+.12))**.8; dup(base, x=cos(a)*r, y=sin(a)*r, z=.03+f*.62, rz=a, ry=-.15-.75*f, s=(1.05-.62*f)*(.7+.5*min(1, f*5)))
    base.hide_render = True
def pile(side):
    random.seed(40+side)
    for i in range(110):
        f = random.random(); x = side*(1.75+2.4*f); y = random.uniform(-2.05, 1.7)-.1*f
        if math.hypot(x-CX, y) < 1.75*CS or math.hypot(x-PX, y-PY) < 1.35*CS: continue
        sprig(Vector((x, y, .1+random.uniform(0, .16+.35*f))), Vector((side*random.uniform(-.5, 1), random.uniform(-1, .35), random.uniform(-.08, .22))), random.uniform(.8, 1.1))
    for i in range(8): x = side*(2.35+random.random()*1.7); berries((x, random.uniform(-2.35, -1.7) if side < 0 else random.uniform(-.3, .5), random.uniform(.42, .7)), .12, random.choice((3, 4)))
    for i in range(5): bulb((side*(2.2+i*.42), (-2.15 if side < 0 else -.1)+.25*sin(i*2.1), .5+.16*sin(i*1.7)-(.2 if side < 0 and i == 0 else 0)), (random.uniform(-.4, .4), -.5, .5), 1.15)
before = set(S.objects); pile(-1); pile(1)
# take away any twig that would pass through the cake stand, the plate or the slice
import numpy as np
for o in set(S.objects)-before:
    if o.data in [t.data for t in TW]:
        v = np.empty(len(o.data.vertices)*3, 'f'); o.data.vertices.foreach_get('co', v); M4 = np.array(o.matrix_world); v = v.reshape(-1, 3) @ M4[:3, :3].T+M4[:3, 3]
        if ((np.hypot(v[:, 0]-CX, v[:, 1]) < 2.0*CS) & (v[:, 2] > .38*CS)).any() or (np.hypot(v[:, 0]-PX, v[:, 1]-PY) < 1.0*CS).any(): o.hide_render = True
pc = placed(pinecone, -3.0, -2.0, .42, 1.0)
pc.rotation_euler = (1.15, .5, .4)

# light: a warm key from the left, soft fill, enough on the wall for black lettering
area((-7, -9, 9), (0, 0, 2.2), 2.2, 1150, '#fff0da'); area((7, -10, 5), (0, 0, 2), 5, 560, '#fff4e8'); rim = area((2.7, 1.5, 3.3), (0, 0, 1.6), 1, 70, '#fff1dd'); rim.visible_camera = rim.visible_glossy = False
l = bpy.data.lights.new('pool', 'SPOT'); l.energy = L['pool']; l.color = lin('#fff4e4')[:3]; l.spot_size = math.radians(36); l.spot_blend = 1; l.shadow_soft_size = 1.2; o = bpy.data.objects.new('pool', l); S.collection.objects.link(o); o.location = (0, -13, 8); o.rotation_euler = (Vector((0, WALL, 4.2))-o.location).to_track_quat('-Z', 'Y').to_euler()
# the QR card, propped on the counter front (the code itself is drawn by build.js)
q0, q1, q2, q3 = L['card']; box(X(q0, FRONT-.1), X(q2, FRONT-.1), FRONT-.1, FRONT-.06, Z(q3, FRONT-.1), Z(q1, FRONT-.1), cream, .01)

c = bpy.data.cameras.new('c'); c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.lens = 36*D/SPAN; c.shift_y = (HZ-PH/2)/PW; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); o.location = (0, -D, EYE); o.rotation_euler = (pi/2, 0, 0); S.camera = o
setup(width, round(width*PH/PW), int(spp), False); S.view_settings.look = 'None'; S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.exposure = -.25; S.cycles.max_bounces = 6; S.render.use_persistent_data = False
if os.environ.get('BAND'): S.render.use_border = True; S.render.border_min_x, S.render.border_max_x = 0, 1; S.render.border_max_y, S.render.border_min_y = [1-float(x) for x in os.environ['BAND'].split(',')]     # only this strip, top,bottom from 0 to 1
shoot(os.path.abspath(out))
json.dump({'bulbs': BULBS}, open(os.path.abspath(out)[:-4]+'.json', 'w'))
# a black and white mask of the painted wall and the sign's moulding, so that glow.py grades only those
for m in bpy.data.materials:
    if m.use_nodes:
        n = m.node_tree; k = n.nodes.new('ShaderNodeEmission'); k.inputs[0].default_value = (1, 1, 1, 1) if m in (wallm, yel) else (0, 0, 0, 1); q = [x for x in n.nodes if x.type == 'OUTPUT_MATERIAL'][0]; n.links.new(k.outputs[0], q.inputs[0])
S.cycles.samples = 12; S.cycles.use_denoising = False; S.cycles.max_bounces = 0; S.view_settings.view_transform = 'Raw'; S.view_settings.exposure = 0
shoot(os.path.abspath(out)[:-4]+'.mask.png')
