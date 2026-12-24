"""Models and renders the Sharma Bakers food pictures with Blender's Cycles renderer.
   python food.py OUT_DIR SIZE SAMPLES name [name ...]"""
import bpy, bmesh, sys, math, random, json, os
from math import sin, cos, pi
from mathutils import Vector, Matrix, noise
TAU = 2*pi
S = bpy.context.scene

def wipe():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global S; S = bpy.context.scene

# ---------- materials ----------
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]

def mat(col, rough=.5, sss=0, sssr=(1, .4, .25), scale=.05, coat=0, coatr=.1, bump=None, vary=None, spec=.5, trans=0, ior=1.45, sheen=0, metal=0, attr=None):
    """bump: list of (noise scale, strength, detail); vary: (second colour, noise scale, contrast)"""
    m = bpy.data.materials.new('m'); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['IOR'].default_value = ior
    b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = sssr; b.inputs['Subsurface Scale'].default_value = scale
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = coatr
    b.inputs['Specular IOR Level'].default_value = spec; b.inputs['Transmission Weight'].default_value = trans; b.inputs['Sheen Weight'].default_value = sheen
    tc = n.new('ShaderNodeTexCoord')
    def ns(scale, detail=6, rough=.6):
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail; t.inputs['Roughness'].default_value = rough
        l.new(tc.outputs['Object'], t.inputs['Vector']); return t
    src = None
    if attr:
        a = n.new('ShaderNodeVertexColor'); a.layer_name = attr; src = a.outputs['Color']
    if vary:
        t = ns(vary[1]); r = n.new('ShaderNodeValToRGB'); k = vary[2]
        r.color_ramp.elements[0].position = .5-k; r.color_ramp.elements[1].position = .5+k
        r.color_ramp.elements[0].color = (0, 0, 0, 1); r.color_ramp.elements[1].color = (1, 1, 1, 1); l.new(t.outputs['Fac'], r.inputs[0])
        x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = lin(col); x.inputs[7].default_value = lin(vary[0]); l.new(r.outputs[0], x.inputs[0])
        if src: l.new(src, x.inputs[6])
        src = x.outputs[2]
    if src: l.new(src, b.inputs['Base Color'])
    prev = None
    for sc, st, de in (bump or []):
        t = ns(sc, de); u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = st; u.inputs['Distance'].default_value = .02
        l.new(t.outputs['Fac'], u.inputs['Height'])
        if prev: l.new(prev.outputs[0], u.inputs['Normal'])
        prev = u
    if prev: l.new(prev.outputs[0], b.inputs['Normal'])
    return m

class M: pass
def mats():
    M.cream = mat('#fff4e2', .42, .35, (1, .7, .45), .06, bump=[(28, .12, 3)])
    M.icing = mat('#fffaf0', .3, .35, (1, .75, .5), .06, coat=.25, coatr=.2)
    M.choc = mat('#2c0f07', .22, .08, (1, .3, .1), .03, coat=.7, coatr=.08)
    M.chocm = mat('#3d190c', .48, .1, (1, .3, .1), .03, coat=.12, coatr=.3, bump=[(14, .1, 2)])
    M.ccream = mat('#5a2a17', .45, .2, (1, .4, .2), .04, bump=[(28, .15, 3)])
    M.cherry = mat('#8e0212', .1, .3, (1, .1, .05), .08, coat=1, coatr=.03, vary=('#4d0008', 2.2, .3))
    M.stem = mat('#6f7a2a', .5, vary=('#7a4a20', 6, .2))
    M.straw = mat('#c4101c', .22, .35, (1, .15, .08), .08, coat=.7, coatr=.12, vary=('#e0392e', 3, .3))
    M.seed = mat('#e9c25a', .4); M.leaf = mat('#3f7a22', .5, .2, (.3, 1, .2), .03, vary=('#6fa03a', 5, .2))
    M.plate = mat('#f4f1ec', .16, coat=1, coatr=.03)
    M.herb = mat('#2f6b1c', .5, .15, (.3, 1, .2), .02, vary=('#6aa032', 9, .2)); M.chilli = mat('#b81a0c', .35, vary=('#e0561a', 8, .2)); M.pep = mat('#1d1512', .7)
    M.sesame = mat('#f3dca8', .45, .3, (1, .7, .4), .02)
    M.gold = mat('#d9a441', .24, metal=1)

# ---------- mesh helpers ----------
def obj(name, verts, faces, m=None, smooth=True, sub=0):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in verts], [], faces); me.validate(); me.update()
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    if sub:
        k = o.modifiers.new('s', 'SUBSURF'); k.levels = k.render_levels = sub
    return o

def grid(fn, nu, nv, closeu=True, m=None, sub=0, flip=False):
    """fn(u 0..1, v 0..1) -> xyz"""
    nn = nu if closeu else nu+1
    vs = [fn(i/nu, j/nv) for j in range(nv+1) for i in range(nn)]; fs = []
    for j in range(nv):
        for i in range(nu):
            a, b = j*nn+i, j*nn+(i+1) % nn
            f = (a, b, b+nn, a+nn); fs.append(f[::-1] if flip else f)
    return obj('g', vs, fs, m, sub=sub)

def lathe(pts, m, seg=128, wob=0, sub=0, freq=2.2):
    def fn(u, v):
        t = v*(len(pts)-1); i = min(int(t), len(pts)-2); f = t-i
        r = pts[i][0]*(1-f)+pts[i+1][0]*f; z = pts[i][1]*(1-f)+pts[i+1][1]*f; a = u*TAU
        p = Vector((cos(a)*r, sin(a)*r, z))
        if wob: p += Vector((cos(a), sin(a), .5))*noise.noise(p*freq)*wob*min(1, r*3)
        return p
    return grid(fn, seg, len(pts)-1, m=m, sub=sub)

def rounded(R, h, b, n=8, z=0, dome=0):
    """profile of a disc with softened edges"""
    p = [(.0001, z), (R*.5, z), (R-b, z)]+[(R-b+b*sin(t*pi/2/n), z+b-b*cos(t*pi/2/n)) for t in range(1, n+1)]
    p += [(R, z+h*k) for k in (.25, .5, .75) if b < h*k < h-b]
    p += [(R-b+b*cos(t*pi/2/n), z+h-b+b*sin(t*pi/2/n)) for t in range(0, n+1)]
    p += [((R-b)*k, z+h+dome*(1-k*k)) for k in (.85, .6, .3)]+[(.0001, z+h+dome)]
    return p

def at(o, x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1):
    o.location = (x, y, z); o.rotation_euler = (rx, ry, rz); o.scale = (s, s, s) if not hasattr(s, '__len__') else s; return o

def dup(o, **k):
    c = o.copy(); S.collection.objects.link(c); return at(c, **k)

def group(objs, name='grp'):
    e = bpy.data.objects.new(name, None); S.collection.objects.link(e)
    for o in objs:
        if o.parent is None: o.parent = e
    return e

def tube(path, rad, m, n=16, star=0, amp=0, sub=0, tip=False):
    """sweep a circle, or an n-point star, along a path"""
    P = [Vector(p) for p in path]; K = len(P); vs = []; fs = []; up = Vector((0, 0, 1))
    T = [(P[min(i+1, K-1)]-P[max(i-1, 0)]).normalized() for i in range(K)]
    N = T[0].orthogonal().normalized()
    for i in range(K):
        N = (N-T[i]*N.dot(T[i])).normalized(); B = T[i].cross(N); r = rad(i/(K-1)) if callable(rad) else rad
        for j in range(n):
            a = j/n*TAU; q = r*(1+amp*cos(a*star)) if star else r
            vs.append(P[i]+N*cos(a)*q+B*sin(a)*q)
    for i in range(K-1):
        for j in range(n): fs.append((i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j))
    fs += [tuple(range(n))[::-1], tuple((K-1)*n+j for j in range(n))]
    return obj('tube', vs, fs, m, sub=sub)

def voxel(objs, size, m, smooth=6):
    """melt several shapes into one, the way icing runs together"""
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object
    k = o.modifiers.new('r', 'REMESH'); k.mode = 'VOXEL'; k.voxel_size = size; k.use_smooth_shade = True
    k = o.modifiers.new('c', 'SMOOTH'); k.factor = .5; k.iterations = smooth
    bpy.ops.object.modifier_apply(modifier='r'); bpy.ops.object.modifier_apply(modifier='c')
    o.data.materials.clear(); o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); return o

# ---------- garnish ----------
def rosette(m, r=.26, h=.42, turns=2.6, seed=0):
    """cream piped through a star nozzle, wound up to a tip"""
    K = 150; p = []
    for i in range(K+1):
        t = i/K; a = t*turns*TAU+seed; R = r*.62*(1-t)**.85; p.append((cos(a)*R, sin(a)*R, r*.36+t*h*.86+.03*sin(t*pi)))
    return tube(p, lambda t: r*.46*(1-t)**.6+.004, m, n=48, star=7, amp=.2)

def cherry(s=1):
    def fn(u, v):
        a = u*TAU; b = v*pi; r = .16*sin(b); z = -.15*cos(b); d = max(0, 1-r/.07)*(1 if z > 0 else .3)
        return (cos(a)*r*1.03, sin(a)*r, z-d*.05*(1 if z > 0 else -1))
    b = grid(fn, 48, 32, m=M.cherry); c = random.uniform(-.1, .1)
    st = tube([(c*t*t*1.2+.02*sin(t*4), .1*t*t, .1+t*.42) for t in [i/12 for i in range(13)]], lambda t: .011+.012*t**8, M.stem, n=10)
    return group([b, st])

def strawberry():
    def R(v): return .2*(sin(min(1, v*1.18)*pi/2)**.75)*(1-max(0, v-.72)**2*7.5)
    def fn(u, v):
        a = u*TAU; r = max(.0001, R(v))
        return (cos(a)*r, sin(a)*r, v*.46)
    vs = grid(fn, 64, 48, m=M.straw); o = [vs]; sd = lathe([(.0001, -.017), (.007, -.008), (.009, .004), (.0001, .014)], M.seed, 10)
    for j in range(1, 11):
        v = j/12; n = max(4, int(R(v)*62))
        for i in range(n):
            a = (i+(j % 2)*.5)/n*TAU; r = R(v); d = dup(sd, x=cos(a)*r*.99, y=sin(a)*r*.99, z=v*.46, rz=a); o.append(d)
    sd.hide_render = True
    for i in range(8):
        a = i/8*TAU; L = .17
        o.append(obj('l', [(cos(a+q*w)*(L*t*.95+.01), sin(a+q*w)*(L*t*.95+.01), .45+.05*sin(t*pi)-.05*t) for t, w in ((0, .6), (.35, .34), (.75, .16), (1, .01)) for q in (-1, 0, 1)], [(j*3+k, j*3+k+1, j*3+k+4, j*3+k+3) for j in range(3) for k in range(2)], M.leaf, sub=1))
    return group(o)

def sprinkle(n, make, place):
    base = [make(i) for i in range(4)]
    for i in range(n):
        q = place(i)
        if q: dup(base[i % 4], **q)
    for b in base: b.hide_render = True

def chip(m, a, b, c):
    o = obj('c', [(x*a/2, y*b/2, z*c/2+abs(x)*random.uniform(-.2, .4)*c) for x in (-1, 0, 1) for y in (-1, 1) for z in (-1, 1)],
        [(0, 1, 5, 4), (4, 5, 9, 8), (2, 6, 7, 3), (6, 10, 11, 7), (0, 4, 6, 2), (4, 8, 10, 6), (1, 3, 7, 5), (5, 7, 11, 9), (0, 2, 3, 1), (8, 9, 11, 10)], m, sub=1)
    return o

def plate(r=1.3): return lathe([(.0001, 0), (r*.56, 0), (r*.6, .02), (r*.66, .05), (r*.84, .085), (r*.97, .115), (r, .13), (r*1.003, .145), (r*.99, .155), (r*.96, .15), (r*.84, .12), (r*.68, .085), (r*.6, .062), (r*.4, .058), (.0001, .058)], M.plate, 160, sub=1)

def stand(z=0, m=None):
    m = m or M.plate
    return lathe([(.0001, 0), (.95, 0), (1.0, .02), (1.0, .05), (.9, .09), (.5, .15), (.24, .3), (.18, .5), (.22, .68), (.5, .78), (1.6, .82), (2.1, .84), (2.16, .86), (2.18, .9), (2.16, .94), (2.1, .95), (2.0, .93), (.0001, .93)], m, 200, sub=1)

# ---------- cakes ----------
FL = {'chocolate': dict(body='chocm', drip='choc', rose='ccream'), 'blackforest': dict(body='cream', drip='choc', rose='cream'),
      'strawberry': dict(body='pink', drip='icing', rose='cream'), 'butterscotch': dict(body='butter', drip='caramel', rose='cream'),
      'pineapple': dict(body='pine', drip='glaze', rose='cream')}
R0, H0 = 1.5, 1.28

def cake(fl, z0=0):
    random.seed(7); noise.seed_set(3); f = FL[fl]; parts = []
    M.pink = mat('#f08fa6', .45, .3, (1, .4, .35), .06, bump=[(28, .12, 3)]); M.butter = mat('#e2a75b', .45, .3, (1, .6, .3), .06, bump=[(28, .12, 3)])
    M.pine = mat('#fbdc7c', .45, .3, (1, .75, .3), .06, bump=[(28, .12, 3)]); M.caramel = mat('#a8520c', .12, .3, (1, .4, .1), .08, coat=1, coatr=.04); M.glaze = mat('#f2a90c', .1, .35, (1, .55, .1), .1, coat=1, coatr=.03)
    body = getattr(M, f['body']); R, h = R0, H0
    parts.append(at(lathe(rounded(R, h, .1), body, 200, wob=.006, sub=1), z=z0))
    # drip: a pool on top with runs of different lengths, melted together
    pool = lathe(rounded(R+.035, .1, .05), None, 96); pool.location.z = z0+h-.035; bits = [pool]; n = 27
    bpy.context.view_layer.update()
    for i in range(n):
        a = i/n*TAU+random.uniform(-.05, .05); L = random.uniform(.12, .46)
        front = cos(a+pi/2)
        if front > .35: L = random.uniform(.08, .24)        # keep the front clear for the name
        w = random.uniform(.05, .072); x, y = cos(a)*(R+.022), sin(a)*(R+.022)
        t = tube([(x, y, z0+h+.02-L*k/10) for k in range(11)], lambda t, w=w: w*(1.1-.35*sin(t*pi*.8)+.18*t), None, 14); bits.append(t)
        s = lathe([(.0001, -w*1.2), (w*.8, -w*.8), (w*1.17, 0), (w*.8, w*.8), (.0001, w*1.2)], None, 14, sub=1); s.location = (x, y, z0+h-L); bits.append(s)
    for o in bits:
        for k in list(o.modifiers): o.modifiers.remove(k)
    parts.append(voxel(bits, .022, getattr(M, f['drip']), 8))
    top = z0+h+.06; rm = getattr(M, f['rose'])
    base = rosette(rm, .27, .4); n = 12
    for i in range(n):
        a = i/n*TAU+pi/12-pi/2; parts.append(dup(base, x=cos(a)*(R-.31), y=sin(a)*(R-.31), z=top, rz=a+random.uniform(0, 1), s=random.uniform(.97, 1.03)))
        if fl in ('chocolate', 'blackforest') or (fl == 'pineapple' and i % 2):
            c = cherry(); parts.append(at(c, cos(a)*(R-.31), sin(a)*(R-.31), top+.45, random.uniform(-.2, .2), random.uniform(-.2, .2), random.uniform(0, 6)))
    base.hide_render = True
    if fl == 'strawberry':
        for i in range(13):
            a = i*2.4; r = .22*math.sqrt(i)
            parts.append(at(strawberry(), cos(a)*r, sin(a)*r, top+.02+max(0, .28-r*.35), random.uniform(-.35, .35)+(.9 if i % 3 == 0 else 0), random.uniform(-.35, .35), random.uniform(0, 6), random.uniform(.95, 1.15)))
    if fl in ('chocolate', 'blackforest'):
        def curl(i): 
            r = .05+.02*i; return tube([(cos(t*5)*r*(1-t*.5), t*.36-.18, sin(t*5)*r*(1-t*.5)) for t in [k/24 for k in range(25)]], lambda t: .022*sin(pi*(t*.9+.05))+.004, M.chocm, 8)
        def pl(i):
            a = random.uniform(0, TAU); r = .82*math.sqrt(random.random()); return dict(x=cos(a)*r, y=sin(a)*r, z=top+.05+.32*(1-r)*random.random(), rx=random.uniform(-.6, .6), ry=random.uniform(-.6, .6), rz=random.uniform(0, 6), s=random.uniform(.8, 1.3))
        sprinkle(150, curl, pl)
    if fl == 'butterscotch':
        cr = mat('#c87a1c', .18, .3, (1, .5, .1), .06, coat=1, coatr=.05, vary=('#f0b75a', 7, .2))
        def pl(i):
            a = random.uniform(0, TAU); r = .95*math.sqrt(random.random()); return dict(x=cos(a)*r, y=sin(a)*r, z=top+.03+.22*(1-r)*random.random(), rx=random.uniform(0, 6), ry=random.uniform(0, 6), rz=random.uniform(0, 6), s=random.uniform(.6, 1.4))
        sprinkle(420, lambda i: chip(cr, .11, .08, .07), pl)
    if fl == 'pineapple':
        pm = mat('#f7c21c', .18, .5, (1, .6, .1), .12, coat=.8, coatr=.06, vary=('#ffe07a', 6, .25))
        def wedge(i):
            def fn(u, v):
                a = (v-.5)*1.0; c = u*TAU; q = 1+.035*sin(a*46); rr = .29+.15*max(-1, min(1, 1.5*cos(c)))*q; return (cos(a)*rr, sin(a)*rr, .062*max(-1, min(1, 1.6*sin(c))))
            o = grid(fn, 28, 40, m=pm); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary]); bm.to_mesh(o.data); bm.free(); return o
        for i in range(9):
            a = i/9*TAU; parts.append(at(wedge(i), cos(a)*.3, sin(a)*.3, top+.12+(i % 3)*.03, 0, -.5, a, 1.1))
        parts.append(at(cherry(1.2), 0, 0, top+.42))
    # piped shells around the foot
    n = 44; sh = tube([(0, -.13+.26*t, .075*sin(t*pi*.9)+.02) for t in [k/16 for k in range(17)]], lambda t: .092*(sin(pi*min(1, t*1.25+.12)))**.7*(1-t*.55)+.004, rm, 40, star=7, amp=.16)
    for i in range(n):
        a = i/n*TAU; parts.append(dup(sh, x=cos(a)*(R+.05), y=sin(a)*(R+.05), z=z0+.05, rz=a))
    sh.hide_render = True
    return parts


# ---------- pastry ----------
def pastry():
    random.seed(4); parts = [plate(1.25)]; sp = mat('#3a1a0d', .85, .1, (1, .4, .2), .03, bump=[(30, .9, 8), (9, .5, 4)], vary=('#54270f', 14, .2)); z = .07
    def slab(h, m, grow=0, wob=.012, bev=.02):
        L, W = 1.75+grow, .62+grow*.6; pts = []; n = 26
        out = [(-L*.55+L*t, -W*t) for t in [k/n for k in range(n+1)]]+[(L*.45+.13*cos(a), W*sin(a)) for a in [(-pi/2+pi*k/18) for k in range(1, 18)]]+[(-L*.55+L*t, W*t) for t in [1-k/n for k in range(n)]]
        c = Vector((.25, 0)); prof = [(0, .0), (1-bev, 0), (1, h*.18), (1, h*.5), (1, h*.82), (1-bev, h), (0, h)]
        vs = [];
        for k, (s, zz) in enumerate(prof):
            for x, y in out:
                p = Vector((c.x+(x-c.x)*max(s, .001), y*max(s, .001), z+zz)); q = noise.noise(p*7)*wob; vs.append(p+Vector((q, q*.7, q*.3 if 0 < k < 6 else 0)))
        N = len(out); return obj('s', vs, [(k*N+i, k*N+(i+1) % N, (k+1)*N+(i+1) % N, (k+1)*N+i) for k in range(6) for i in range(N)], m, sub=1)
    for h, m, g, w in ((.24, sp, 0, .02), (.1, M.cream, .03, .035), (.24, sp, 0, .02), (.1, M.cream, .03, .035), (.22, sp, 0, .02), (.12, M.cream, .05, .012), (.045, M.choc, .055, .008)):
        parts.append(slab(h, m, g, w)); z += h-.008
    parts += [at(rosette(M.cream, .3, .46), .42, 0, z), at(cherry(), .42, 0, z+.5, .1, .1, 1, 1.1)]
    def pl(i): return dict(x=random.uniform(-.5, .25), y=random.uniform(-.2, .2)*(1+0), z=z+.02, rz=random.uniform(0, 6), s=random.uniform(.5, .9))
    sprinkle(16, lambda i: tube([(cos(t*5)*.05, t*.3-.15, sin(t*5)*.05) for t in [k/16 for k in range(17)]], .014, M.chocm, 8), pl)
    e = group([o for o in S.objects if o.parent is None and not o.get('done')]); e.rotation_euler.z = -.95

# ---------- momos ----------
def momos():
    random.seed(5); parts = [plate(1.4)]
    m = mat('#cf5a12', .3, .22, (1, .4, .12), .05, coat=.65, coatr=.14, vary=('#8a2204', 4.5, .16), bump=[(9, .3, 4), (45, .3, 4)])
    def one(k):
        tw = .8
        def fn(u, v):
            a = u*TAU; t = v; r = .37*(sin(min(1, t*1.05+.12)*pi*.93))**.62 if t < .97 else .004; z = .46*t**1.05*(1+.05*sin(a*2+k))
            pl = max(0, (t-.28)/.72); pleat = 1+.16*pl**.8*(abs(sin(a*7+pl*tw*5+k+.35*sin(a*2+k*3)))*2-1)*(1-.3*pl)*(.8+.4*noise.noise(Vector((cos(a)*2, sin(a)*2, k*5.))))
            r = r*pleat; q = noise.noise(Vector((cos(a)*r*3, sin(a)*r*3, z*3+k*7)))*.03
            return (cos(a)*(r+q), sin(a)*(r+q), z*.92-.1*max(0, (t-.9)*10)*.6)
        return grid(fn, 168, 44, m=m, sub=1)
    b = [one(k) for k in range(3)]
    for i, (x, y, z) in enumerate([(0, 0, .06), *[(cos(i/6*TAU+.3)*.76, sin(i/6*TAU+.3)*.76, .07) for i in range(6)], (.3, -.22, .46), (-.32, .12, .47)]):
        dup(b[i % 3], x=x, y=y, z=z, rx=random.uniform(-.13, .13), ry=random.uniform(-.13, .13), rz=i*1.3)
    for o in b: o.hide_render = True
    drop(130, lambda i: lathe([(.026, -.02), (.034, -.02), (.034, .02), (.026, .02), (.026, -.02)], M.herb, 14), 1.0, .6, 1.3)
    drop(80, lambda i: chip(M.chilli, .05, .035, .012), 1.0, .6, 1.2); drop(90, lambda i: chip(M.sesame, .05, .028, .02), .95, .6, 1)

def drop(n, make, R, s0, s1, zmax=5):
    """let small pieces fall straight down on to whatever is there"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); hits = []
    hid = [o for o in S.objects if o.hide_render]
    for o in hid: o.hide_viewport = True
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    for i in range(n):
        a = random.uniform(0, TAU); r = R*math.sqrt(random.random()); ok, p, nn, *_ = S.ray_cast(dg, Vector((cos(a)*r, sin(a)*r, zmax)), Vector((0, 0, -1)))
        if ok: hits.append((p+nn*.008, nn))
    base = [make(i) for i in range(4)]
    for i, (p, nn) in enumerate(hits):
        c = base[i % 4].copy(); S.collection.objects.link(c); s = random.uniform(s0, s1)
        c.matrix_world = Matrix.Translation(p) @ nn.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(random.uniform(0, 6), 4, 'Z') @ Matrix.Rotation(random.uniform(-.3, .3), 4, 'X') @ Matrix.Scale(s, 4)
    for b in base: b.hide_render = True

# ---------- things that really tumble (physics) ----------
def tumble(objs, solids, frames=90):
    bpy.ops.rigidbody.world_add(); w = S.rigidbody_world; w.point_cache.frame_end = frames; w.substeps_per_frame = 12; w.solver_iterations = 20
    def add(o, kind, shape):
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(); o.rigid_body.type = kind; o.rigid_body.collision_shape = shape; o.rigid_body.collision_margin = .004; o.rigid_body.use_margin = True; o.rigid_body.friction = .75; o.rigid_body.restitution = 0; o.rigid_body.linear_damping = .2; o.rigid_body.angular_damping = .5; o.select_set(False)
    for o in solids: add(o, 'PASSIVE', 'MESH')
    for o in objs: add(o, 'ACTIVE', 'CONVEX_HULL')
    for f in range(1, frames+1): S.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); ms = [o.evaluated_get(dg).matrix_world.copy() for o in objs]
    bpy.ops.rigidbody.world_remove()
    for o, k in zip(objs, ms): o.matrix_world = k
    for o in objs:
        if o.matrix_world.translation.z < .02 or o.matrix_world.translation.xy.length > 1.02 or o.matrix_world.translation.z > 1.25: o.hide_render = True

def pasta():
    random.seed(6)
    bowl = lathe([(.0001, 0), (.62, 0), (.66, .05), (.72, .1), (1.02, .3), (1.24, .58), (1.36, .72), (1.4, .75), (1.4, .775), (1.36, .775), (1.2, .64), (.98, .39), (.7, .2), (.0001, .17)], M.plate, 160)
    pm = mat('#eec06a', .36, .25, (1, .65, .3), .04, coat=.35, coatr=.2, vary=('#fbe6b4', 3, .2), bump=[(40, .12, 2)]); P = []
    def penne(i):
        L, r = .215, .073
        def fn(u, v):
            a = u*TAU; prof = [(r, -1), (r, -.5), (r, 0), (r, .5), (r, 1), (r*.72, 1), (r*.72, 0), (r*.72, -1), (r, -1)]; k = v*8; j = min(int(k), 7); q = prof[j]; rr = q[0]*(1+(.035*abs(sin(a*9)) if q[0] == r else 0))
            return (cos(a)*rr, sin(a)*rr, q[1]*L+cos(a)*r*.75)
        return grid(fn, 54, 8, m=pm)
    b = [penne(0)]
    for i in range(150):
        o = b[0].copy(); S.collection.objects.link(o); a = i*2.4; r = .62*math.sqrt((i % 17)/17); at(o, cos(a)*r, sin(a)*r, .55+i*.035, pi/2+random.uniform(-.6, .6), random.uniform(-.6, .6), random.uniform(0, 6)); P.append(o)
    b[0].hide_render = True; b[0].location.z = -50
    tumble(P, [bowl], 130)
    sauce = mat('#fbe3b4', .24, .5, (1, .75, .5), .1, coat=.6, coatr=.1)
    at(grid(lambda u, v: (cos(u*TAU)*v*1.12, sin(u*TAU)*v*1.12, .47+.05*noise.noise(Vector((cos(u*TAU)*v*3, sin(u*TAU)*v*3, 1)))+.17*(1-v*v)), 96, 24, m=sauce))
    for i in range(26):   # ribbons of sauce lying over the pasta
        pass
    bowl.modifiers.new('s', 'SUBSURF').render_levels = 1
    drop(120, lambda i: chip(M.herb, .07, .045, .01), .95, .6, 1.3); drop(110, lambda i: chip(M.pep, .022, .02, .016), 1, .6, 1.3); drop(40, lambda i: chip(M.chilli, .045, .03, .012), .95, .6, 1.2)

def fries():
    random.seed(8); fm = mat('#d97f14', .5, .2, (1, .6, .2), .04, coat=.15, coatr=.3, vary=('#f3b443', 4, .2), bump=[(26, .35, 5), (90, .25, 2)])
    card = mat('#a30d2b', .55, coat=.15, bump=[(120, .05, 2)]); inner = mat('#f4e8d6', .7); parts = [plate(1.4)]
    def shell(off, m, top):
        def fn(u, v):
            a = u*TAU; w, d = .52+.2*v+off, .26+.14*v+off*.8; e = 3.2; c, s = cos(a), sin(a); x = abs(c)**(2/e)*math.copysign(1, c)*w; y = abs(s)**(2/e)*math.copysign(1, s)*d
            H = .98+(.26*(abs(c)**1.6) if s > 0 else -.12*(1-abs(c)**2.2))*top; return (x, y, .06+v*H)
        return grid(fn, 160, 20, m=m)
    shell(0, card, 1); shell(-.018, inner, 1)
    bs = [obj('f', [(x*.055+.02*noise.noise(Vector((z*1.7, k, 0))), y*.055+.02*noise.noise(Vector((z*1.7, k, 5))), z*.62) for z in [j/5-1 for j in range(11)] for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(j*4+i, j*4+(i+1) % 4, j*4+4+(i+1) % 4, j*4+4+i) for j in range(10) for i in range(4)]+[(3, 2, 1, 0), (40, 41, 42, 43)], fm) for k in range(6)]
    for b in bs:
        k = b.modifiers.new('b', 'BEVEL'); k.width = .013; k.segments = 3
    for i in range(78):
        x = random.uniform(-.47, .47); y = random.uniform(-.12, .13); dup(bs[i % 6], x=x, y=y, z=.8+random.uniform(0, .4)*(1-abs(x)*.7), rx=-y*.4+random.uniform(-.06, .06), ry=x*.42+random.uniform(-.07, .07), rz=random.uniform(0, 3))
    for i in range(6): dup(bs[i], x=random.uniform(-.9, -.5) if i % 2 else random.uniform(-.2, .5), y=random.uniform(-.8, -.55), z=.13+.05*(i // 3), rx=pi/2, rz=random.uniform(1.25, 1.9), ry=0, s=.8)
    for b in bs: b.hide_render = True
    at(lathe([(.0001, 0), (.2, 0), (.24, .04), (.3, .22), (.31, .235), (.295, .235), (.27, .2), (.0001, .19)], M.plate, 80), .82, -.42, .08)
    at(lathe([(.27, 0), (.22, .03), (.15, .02), (.1, .07), (.05, .06), (.0001, .1)], M.icing, 60, wob=.03, sub=1), .82, -.42, .27)
    ms = mat('#b03a10', .8, vary=('#7a2408', 20, .2)); drop(420, lambda i: chip(ms, .02, .018, .012), .85, .5, 1.3); drop(50, lambda i: chip(M.herb, .05, .035, .01), .8, .6, 1.1)

# ---------- burger ----------
def paint(o, fn):
    c = o.data.color_attributes.new('c', 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(o.data.vertices): c.data[i].color = fn(v.co)
def mix(a, b, t): t = max(0, min(1, t)); a, b = lin(a), lin(b); return [x+(y-x)*t for x, y in zip(a, b)]

def burger(z=.07, spread=0, parts=None):
    random.seed(9); noise.seed_set(2); L = []
    bun = mat('#c9742a', .5, .2, (1, .5, .2), .05, coat=.16, coatr=.35, bump=[(4, .35, 4), (60, .16, 4)], attr='c')
    def col(top):
        def f(p):
            n = noise.noise(p*3)*.12; r = p.xy.length
            t = (p.z/.62 if top else p.z/.3)+n
            return mix('#f2cd8e', '#b45a18', t*2.6) if t < .45 else mix('#b45a18', '#8a3d0e', (t-.45)*1.4)
        return f
    a = lathe([(.0001, 0), (.8, 0), (.95, .03), (1.0, .12), (1.0, .2), (.96, .27), (.9, .28), (.0001, .28)], bun, 160, wob=.03); paint(a, lambda p: mix('#b45a18', '#f2cd8e', (p.z-.17)*8+noise.noise(p*4)*.4)); a.modifiers.new('s', 'SUBSURF').render_levels = 1; L.append((a, 0))
    lm = mat('#5f9a22', .32, .3, (.4, 1, .15), .05, coat=.25, vary=('#a9cf5a', 2.4, .25), bump=[(12, .4, 4)])
    def leaf(u, v):
        t = u*TAU; r = .35+.88*v; k = max(0, v-.45)/.55; c1 = Vector((cos(t)*3.2, sin(t)*3.2, 0)); a1 = noise.noise(c1); a2 = noise.noise(c1*2.3+Vector((9, 0, 0))); a3 = noise.noise(c1*4.6+Vector((0, 7, 0))); w = k**1.2*(.2*a1+.22*a2+.16*a3); q = r+k*(.1*a2-.1+.12*noise.noise(c1*1.3)); return (cos(t)*q, sin(t)*q, w-.12*k*k)
    o = grid(leaf, 420, 24, m=lm); o.modifiers.new('t', 'SOLIDIFY').thickness = .012; L.append((o, .33))
    pt = mat('#3b1a0c', .55, .1, (1, .3, .1), .04, coat=.45, coatr=.25, vary=('#5f2c14', 7, .22), bump=[(16, 1, 8), (45, .7, 4)])
    o = lathe(rounded(1.0, .27, .11, 10), pt, 200, wob=.045, freq=6); L.append((o, .37))
    ch = mat('#f7a414', .28, .4, (1, .55, .1), .08, coat=.2)
    def cheese(u, v):
        x, y = (u-.5)*1.86, (v-.5)*1.86; r = max(abs(x)*.55+abs(y)*.55, math.hypot(x, y)); d = max(0, math.hypot(x, y)-.93); return (x-x*d*.45, y-y*d*.45, -d*1.15-.02*noise.noise(Vector((x*2, y*2, 0))))
    o = grid(cheese, 60, 60, closeu=False, m=ch); k = o.modifiers.new('t', 'SOLIDIFY'); k.thickness = .04; k = o.modifiers.new('b', 'BEVEL'); k.width = .012; k.segments = 3; o.rotation_euler.z = .55; L.append((o, .665))
    tm = mat('#c42414', .16, .5, (1, .2, .1), .08, coat=.8, coatr=.06, vary=('#e2542e', 4, .2)); tg = []
    for x, y in ((-.36, -.3), (.4, -.26), (.02, .42)): tg.append(at(lathe(rounded(.5, .075, .025, 5), tm, 72), x, y, 0, random.uniform(-.05, .05), random.uniform(-.05, .05)))
    L.append((group(tg), .69)); on = mat('#efe3ee', .2, .5, (1, .8, 1), .08, coat=.6, vary=('#b77aa5', 3, .16)); g = []
    for i in range(7): r = random.uniform(.24, .42); g.append(at(lathe([(r, 0), (r+.045, 0), (r+.045, .05), (r, .05), (r, 0)], on, 60), random.uniform(-.42, .42), random.uniform(-.42, .42), i*.006, random.uniform(-.08, .08), random.uniform(-.08, .08)))
    L.append((group(g), .775))
    prof = [(.0001, .03), (.8, .03), (.95, 0), (1.03, .06), (1.05, .16), (1.02, .28), (.95, .39), (.84, .49), (.68, .575), (.5, .635), (.3, .67), (.12, .685), (.0001, .687)]
    t = lathe(prof, bun, 200, wob=.03); paint(t, col(True)); t.modifiers.new('s', 'SUBSURF').render_levels = 2; se = [t]
    sd = lathe([(.0001, -.05), (.014, -.03), (.021, 0), (.014, .03), (.0001, .045)], M.sesame, 14, sub=1); used = []
    for i in range(900):
        a = random.uniform(0, TAU); r = .86*math.sqrt(random.random())
        if any((cos(a)*r-x)**2+(sin(a)*r-y)**2 < .0075 for x, y in used) or len(used) > 95: continue
        used.append((cos(a)*r, sin(a)*r)); pr = prof[4:]
        for (r1, z1), (r2, z2) in zip(pr, pr[1:]):
            if r2 <= r <= r1: q = (r1-r)/(r1-r2); zz = z1+(z2-z1)*q; sl = math.atan2(z2-z1, r1-r2); break
        c = sd.copy(); S.collection.objects.link(c); nn = Vector((sin(sl)*cos(a), sin(sl)*sin(a), cos(sl))); c.matrix_world = Matrix.Translation(Vector((cos(a)*r, sin(a)*r, zz))+nn*.016) @ nn.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(random.uniform(0, 6), 4, 'Y') @ Matrix.Rotation(0, 4, 'X') @ Matrix.Diagonal((1, .6, 1, 1)); se.append(c)
    sd.hide_render = True; L.append((group(se), .8)); K = [0, .5, .95, 1.45, 1.95, 2.35, 2.9]
    for (o, zz), k in zip(L, K): o.location.z += z+zz+k*spread
    return L

# ---------- garlic bread ----------
def wood(col='#7a4522', dark='#4a2611', gloss=.2, stretch=(1.2, 14, 14)):
    m = mat(col, .45, coat=gloss, coatr=.25); n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1.6; t.inputs['Detail'].default_value = 10; t.inputs['Distortion'].default_value = .6
    r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .68; r.color_ramp.elements[0].color = lin(dark); r.color_ramp.elements[1].color = lin(col)
    u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .25; u.inputs['Distance'].default_value = .01
    l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs['Vector']); l.new(t.outputs['Fac'], r.inputs[0]); l.new(r.outputs[0], b.inputs['Base Color']); l.new(t.outputs['Fac'], u.inputs['Height']); l.new(u.outputs[0], b.inputs['Normal']); return m

def box(x, y, z, w, d, h, m, bev=.02):
    o = obj('b', [(i*w/2, j*d/2, k*h) for i in (-1, 1) for j in (-1, 1) for k in (0, 1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m); o.location = (x, y, z)
    k = o.modifiers.new('b', 'BEVEL'); k.width = bev; k.segments = 4; k.limit_method = 'ANGLE'; o.modifiers.new('n', 'WEIGHTED_NORMAL'); return o

def bread():
    random.seed(3); noise.seed_set(5); box(0, 0, .0, 3.0, 2.0, .09, wood(), .035)
    cr = mat('#f3c86a', .42, .3, (1, .65, .25), .05, coat=.35, coatr=.25, bump=[(10, .8, 7), (30, .9, 6)], attr='c')
    for i in range(8):
        def fn(u, v):
            a = u*TAU; t = .12; pr = [(.0001, -t), (.5, -t), (.9, -t), (.985, -t*.75), (1, 0), (.985, t*.75), (.93, t), (.8, t), (.6, t), (.4, t), (.2, t), (.0001, t)]; k = v*66/6; j = min(int(k), 10); f = k-j; r = pr[j][0]*(1-f)+pr[j+1][0]*f; z = pr[j][1]*(1-f)+pr[j+1][1]*f
            w = 1+.07*noise.noise(Vector((cos(a)*1.4, sin(a)*1.4, i*3.))); p = Vector((cos(a)*r*.52*w, sin(a)*r*.4*w, z))
            if r < .95 and z > 0: p.z += noise.noise(p*8+Vector((0, 0, i*9.)))*.028+noise.noise(p*19+Vector((0, 0, i*9.)))*.018
            return p
        o = grid(fn, 160, 88, m=cr)
        def c(p, i=i):
            r = math.hypot(p.x/.52, p.y/.4); n = noise.noise(p*5+Vector((i, 0, 0)))+.6*noise.noise(p*14)
            return mix('#f7d98c', '#cf8420', (r-.5)*1.9+n*.8) if r < .9 and p.z > 0 else mix('#b8671a', '#6d3410', (r-.9)*8+n*.4)
        paint(o, c); row, k = divmod(i, 4)
        o.matrix_world = Matrix.Translation((-.86+k*.56+row*.1, .36-row*.62, .3+(.02 if row else .1))) @ Matrix.Rotation(random.uniform(-.12, .12)-.12, 4, 'Z') @ Matrix.Rotation(.62+random.uniform(-.05, .05), 4, 'X') @ Matrix.Rotation(-.22, 4, 'Y')
    bpy.context.view_layer.update(); drop(360, lambda i: chip(M.herb, .05, .03, .008), 1.25, .5, 1.3, 4); drop(80, lambda i: chip(M.chilli, .035, .025, .01), 1.1, .5, 1.1, 4)

# ---------- shake ----------
def shake():
    random.seed(2); g = mat('#ffffff', .02, trans=1, ior=1.12, spec=.5); lq = mat('#7d3512', .5, vary=('#a3562a', 2.4, .3))
    lathe([(.0001, 0), (.46, 0), (.5, .03), (.48, .09), (.24, .16), (.2, .24), (.3, .34), (.42, .7), (.55, 1.5), (.62, 1.95), (.635, 1.965), (.62, 1.98), (.6, 1.965), (.525, 1.5), (.39, .72), (.26, .4), (.0001, .36)], g, 160, sub=1).visible_shadow = False
    lathe([(.0001, .365), (.255, .405), (.385, .72), (.518, 1.5), (.575, 1.85), (.5, 1.88), (.0001, 1.88)], lq, 160, sub=1)
    sy = mat('#1c0803', .15, coat=1)
    for i in range(9):
        a = i/9*TAU; tube([(cos(a+.5*sin(t*4+i))*(.385+.145*t)*.997, sin(a+.5*sin(t*4+i))*(.385+.145*t)*.997, .78+t*.85) for t in [k/30 for k in range(31)]], lambda t: .022*sin(pi*(.05+.9*t))+.003, sy, 10)
    at(rosette(M.cream, .62, .85, 3.1), 0, 0, 1.78); ck = mat('#160c0a', .75, bump=[(40, .5, 4)])
    st = mat('#a30d2b', .4, coat=.5); tube([(.26+.12*t, .12, 1.4+t*1.75) for t in [k/6 for k in range(7)]], .045, st, 24)
    drop(150, lambda i: chip(ck, .05, .04, .03), .5, .4, 1.3)
    for i in range(5):
        a = i*1.3; tube([(cos(a+t*1.2)*(.1+.42*t), sin(a+t*1.2)*(.1+.42*t), 2.72-.72*t**1.2) for t in [k/16 for k in range(17)]], lambda t: .024+.012*t, sy, 10)

# ---------- light, camera, render ----------
def area(loc, tgt, size, power, col='#ffffff', sy=None):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = power; d.color = lin(col)[:3]; d.size = size
    if sy: d.shape = 'RECTANGLE'; d.size_y = sy
    o = bpy.data.objects.new('a', d); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def studio(span=3, z=.7, amb=.45, catcher=True):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = lin('#f3e6dc'); b.inputs[1].default_value = amb
    k = span/3
    area((-3.6*k, -1.8*k, 4.6*k), (0, 0, z), 2.4*k, 330*k*k, '#fff2e2'); area((4.4*k, -2.6*k, 2.2*k), (0, 0, z), 3*k, 70*k*k, '#ffe6da'); area((1.2*k, 4.4*k, 3.4*k), (0, 0, z), 2.6*k, 260*k*k, '#fff8f0'); area((-4.5*k, .5*k, 1.2*k), (0, 0, z), 1, 45*k*k, sy=4*k)
    if catcher:
        p = obj('floor', [(-30, -30, 0), (30, -30, 0), (30, 30, 0), (-30, 30, 0)], [(0, 1, 2, 3)], mat('#ffffff', .8)); p.is_shadow_catcher = True

def camera(tgt, dist, elev, lens=85, az=0):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); e = math.radians(elev); a = math.radians(az)-pi/2
    t = Vector(tgt); o.location = t+Vector((cos(a)*cos(e), sin(a)*cos(e), sin(e)))*dist; o.rotation_euler = (t-o.location).to_track_quat('-Z', 'Y').to_euler(); S.camera = o; return o

def setup(w, h, samples, transparent=True):
    r = S.render; r.engine = 'CYCLES'; r.resolution_x = w; r.resolution_y = h; r.resolution_percentage = 100; r.film_transparent = transparent
    c = S.cycles; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 8; c.transmission_bounces = 8; c.transparent_max_bounces = 8; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4
    if transparent: S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = -.12
    else: S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = .45
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if transparent else 'RGB'

def shoot(path): S.render.filepath = path; bpy.ops.render.render(write_still=True)

VIEW = {'pastry': ((0, 0, .8), 9.0, 20), 'momos': ((0, 0, .36), 8.2, 33), 'pasta': ((0, 0, .5), 8.2, 35), 'bread': ((0, 0, .28), 8.6, 40), 'burger': ((0, 0, .78), 8.0, 13), 'fries': ((0, 0, .78), 8.6, 17), 'shake': ((0, 0, 1.52), 11.2, 9)}
def food(name):
    wipe(); mats()
    if name.startswith('cake-'):
        stand(); cake(name[5:], .93); studio(4.2, 1.5); camera((0, 0, 1.55), 12.9, 13)
    else:
        if name == 'burger': plate(1.4)
        globals()[name](); studio(); camera(*VIEW[name])

def placed(fn, x=0, y=0, z=0, s=1, rz=0):
    """build a dish at the origin, then move all of it"""
    for o in S.objects:
        o['done'] = 1; o.hide_viewport = True
    old = set(S.objects); fn(); new = [o for o in S.objects if o not in old]; e = bpy.data.objects.new('dish', None); S.collection.objects.link(e)
    for o in new:
        if o.parent is None: o.parent = e
        o['done'] = 1
    at(e, x, y, z, rz=rz, s=s); return e

if __name__ == '__main__':
    out, size, samples, *names = sys.argv[1:]
    for n in names: food(n); setup(int(size), int(size), int(samples)); shoot(os.path.join(os.path.abspath(out), n+'.png'))
