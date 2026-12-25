"""The dry fruit cake: a dark crumbly round with a piece cut out, and the slice. 1.5 units = 10 cm."""
from food import *
import food as F
R, H = 1.55, 1.02

def crumb(col, dark, light, pore=1.0, gloss=0):
    """baked crumb: patchy brown, open pores, slightly moist"""
    m = bpy.data.materials.new('crumb'); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Roughness'].default_value = .78; b.inputs['Subsurface Weight'].default_value = .12; b.inputs['Subsurface Radius'].default_value = (1, .45, .2); b.inputs['Subsurface Scale'].default_value = .035; b.inputs['Specular IOR Level'].default_value = .35
    b.inputs['Coat Weight'].default_value = gloss; b.inputs['Coat Roughness'].default_value = .28
    tc = n.new('ShaderNodeTexCoord').outputs['Object']
    def noise_(s, d=8): t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = s; t.inputs['Detail'].default_value = d; t.inputs['Roughness'].default_value = .65; l.new(tc, t.inputs['Vector']); return t.outputs['Fac']
    def ramp(f, *st):
        r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
        while len(e) < len(st): e.new(.5)
        for x, (p, c) in zip(e, st): x.position = p; x.color = c
        l.new(f, r.inputs[0]); return r.outputs[0]
    c = ramp(noise_(3.2), (.3, lin(dark)), (.52, lin(col)), (.72, lin(light)))
    v = n.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 17; w = n.new('ShaderNodeVectorMath'); w.operation = 'ADD'; nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 9; l.new(tc, nz.inputs['Vector']); k = n.new('ShaderNodeVectorMath'); k.operation = 'SCALE'; k.inputs[3].default_value = .12; l.new(nz.outputs['Color'], k.inputs[0]); l.new(tc, w.inputs[0]); l.new(k.outputs[0], w.inputs[1]); l.new(w.outputs[0], v.inputs['Vector'])
    p = ramp(v.outputs['Distance'], (.12, (.06, .03, .015, 1)), (.42, (1, 1, 1, 1)))
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = min(1, .7*pore); l.new(c, x.inputs[6]); l.new(p, x.inputs[7]); g = n.new('ShaderNodeMix'); g.data_type = 'RGBA'; g.blend_type = 'MULTIPLY'; g.inputs[0].default_value = .45; l.new(x.outputs[2], g.inputs[6]); l.new(ramp(noise_(46, 4), (.3, (.25, .2, .18, 1)), (.6, (1, 1, 1, 1))), g.inputs[7]); l.new(g.outputs[2], b.inputs['Base Color'])
    prev = None
    for f, s, d in ((p, .55*pore, .05), (noise_(34, 8), .75, .03), (noise_(110, 3), .4, .012)):
        u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = s; u.inputs['Distance'].default_value = d; l.new(f, u.inputs['Height'])
        if prev: l.new(prev, u.inputs['Normal'])
        prev = u.outputs[0]
    l.new(prev, b.inputs['Normal']); return m

def rough(p, amp): return (noise.noise(p*5.5)*.6+noise.noise(p*13)*.45+noise.noise(p*29)*.35)*amp

def fruits():
    """one of each, a few variations, hidden; returns name -> [objects]"""
    f = {}
    cash = mat('#e0b981', .5, .2, (1, .7, .4), .045, coat=.22, coatr=.3, vary=('#b5762f', 3.4, .2), bump=[(7, .25, 4), (40, .08, 3)])
    def cashew(i):
        def path(t): a = -1.25+2.6*t; return Vector((cos(a)*.135-.09, sin(a)*.15, .012*sin(t*9+i)))
        def fn(u, v):
            t = (1-cos(v*pi))/2; c = path(t); d = (path(min(1, t+.01))-path(max(0, t-.01))).normalized(); s = Vector((-d.y, d.x, 0)); r = .084*(max(0, 1-(2*t-1)**2)**.42)*(1.12-.34*t)*(1+.05*sin(t*6+i)); a = u*TAU; q = 1+.05*noise.noise(Vector((cos(a), sin(a), t*4+i*3)))
            return c+(s*cos(a)*1.0+Vector((0, 0, 1))*sin(a)*.88)*r*q
        return grid(fn, 28, 30, m=cash)
    alm = mat('#a05a26', .58, .08, (1, .4, .15), .03, coat=.22, coatr=.35, vary=('#6b3412', 9, .2), bump=[(16, .5, 6), (60, .25, 3)])
    def almond(i):
        def fn(u, v):
            a = u*TAU; t = v; x = (t-.5)*.37; w = .103*(sin(pi*min(1, t**.72))**.62) if 0 < t < 1 else 0; rg = 1+.03*sin(a*11+i); return (x, cos(a)*w*rg, sin(a)*w*.58*rg)
        return grid(fn, 66, 36, m=alm)
    ras = [mat('#3a1408', .38, .2, (1, .35, .1), .05, coat=.45, coatr=.2, vary=('#1c0905', 5, .25), bump=[(24, .5, 5)]), mat('#7a3a0c', .35, .35, (1, .5, .12), .06, coat=.5, coatr=.18, vary=('#4a1e08', 5, .25), bump=[(24, .5, 5)])]
    def raisin(i):
        def fn(u, v):
            a = u*TAU; b = v*pi; d = Vector((cos(a)*sin(b), sin(a)*sin(b), cos(b))); w = 1-.30*abs(noise.noise(d*3.3+Vector((i*7, 0, 0))))**.7-.12*abs(noise.noise(d*8+Vector((0, i*5, 0)))); return (d.x*.115*w, d.y*.076*w, d.z*.062*w)
        return grid(fn, 48, 30, m=ras[i % 2])
    gl = {'r': ('#96090f', '#5c0408'), 'g': ('#3a6a18', '#234a0c'), 'y': ('#c9780f', '#96500a')}
    tm = {k: mat(c, .34, .5, (1, .3, .15) if k == 'r' else (.6, 1, .2) if k == 'g' else (1, .6, .15), .06, coat=.3, coatr=.22, vary=(d, 6, .3), bump=[(20, .5, 4)]) for k, (c, d) in gl.items()}
    def tutti(i):
        s = random.uniform(.027, .038); o = obj('t', [(x*s*random.uniform(.75, 1.25), y*s*random.uniform(.75, 1.25), z*s*random.uniform(.75, 1.2)) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], tm['rryrgyrr'[i % 8]]); k = o.modifiers.new('b', 'BEVEL'); k.width = .015; k.segments = 3; return o
    ch = mat('#8c0610', .24, .4, (1, .1, .05), .07, coat=.6, coatr=.13, vary=('#54020a', 3, .3), bump=[(9, .35, 5), (30, .1, 3)])
    def cherry_(i):
        def fn(u, v):
            a = u*TAU; b = v*pi; d = Vector((cos(a)*sin(b), sin(a)*sin(b), cos(b))); w = 1+.09*noise.noise(d*2.1+Vector((i*3, 1, 0)))-.05*abs(noise.noise(d*5+Vector((i, 0, 0)))); return d*.142*w*(1 if d.z < .6 else 1-.25*(d.z-.6))
        return grid(fn, 44, 30, m=ch)
    for k, fn, n in (('cashew', cashew, 3), ('almond', almond, 3), ('raisin', raisin, 4), ('tutti', tutti, 8), ('cherry', cherry_, 3)):
        f[k] = [fn(i) for i in range(n)]
        for o in f[k]: o.location.z = -70
    return f

def put(o, p, rot, s=1, sq=None):
    c = o.copy(); S_ = F.S; S_.collection.objects.link(c); c.matrix_world = Matrix.Translation(p) @ rot.to_4x4() @ (Matrix.Diagonal((*sq, 1)) if sq else Matrix.Scale(s, 4)); return c

def sector(a0, a1, fr, z0, seed, crust, inside, density=1.0):
    """the part of the cake between two angles (radians), with real cut faces"""
    random.seed(seed); noise.seed_set(4); new0 = set(F.S.objects); T = a1-a0
    def prof(t):      # up the side and over the top edge, softly
        if t < .62: k = t/.62; return R*(.965+.035*k**.5) , .05+(H-.17)*k
        k = (t-.62)/.38; return R-.15*(1-cos(k*pi/2)), H-.12+.12*sin(k*pi/2)
    def side(u, v):
        a = a0+T*u; r, z = prof(v); p = Vector((cos(a)*r, sin(a)*r, z)); e = min(1, min(u, 1-u)*T*R/.03+.0); q = rough(p, .055)*e; return p+Vector((cos(a), sin(a), .25))*q
    grid(side, int(230*T), 110, closeu=False, m=crust)
    def topz(x, y): r = math.hypot(x, y); return H+.05*(1-(r/R)**2)+rough(Vector((x, y, H)), .045)*(1 if r < R-.2 else max(0, (R-.15-r)/.05+0))
    def top(u, v): a = a0+T*u; r = (R-.15)*v; x, y = cos(a)*r, sin(a)*r; return (x, y, topz(x, y))
    grid(top, int(150*T), 70, closeu=False, m=crust)
    for a, sg in ((a0, -1), (a1, 1)):                              # cut faces
        d = Vector((cos(a), sin(a), 0)); nn = Vector((-sin(a), cos(a), 0))*sg
        def edge(z):
            t = .62*(z-.05)/(H-.17) if z < H-.12 else .62+.38*math.asin(min(1, (z-H+.12)/.12))/(pi/2); return prof(max(0, min(1, t)))[0]
        def face(u, v):
            z = .05+(H+.05*(1-u*u)*.9-.05)*v; r = u*(edge(min(H, z))+.004); p = d*r+Vector((0, 0, z)); e = min(1, 8*min(v, 1-v), 14*(1-u)); return p+nn*((rough(p*1.4, .085)-.05*max(0, noise.noise(p*9+Vector((3, 0, 0)))-.12)/.4)*e-.004)
        grid(face, 210, 130, closeu=False, m=inside, flip=sg > 0)
        # fruit sitting in the cut
        pts = []
        def spot(gap, tries=60):
            for _ in range(tries):
                r, z = random.uniform(.06, R-.12), random.uniform(.12, H-.07)
                if all((r-x)**2+(z-y)**2 > (gap+g)**2 for x, y, g in pts): pts.append((r, z, gap)); return d*r+Vector((0, 0, z))
        B = Matrix((d, Vector((0, 0, 1)), d.cross(Vector((0, 0, 1))))).transposed()
        for k, num, gap, sc, deep in (('cherry', 4, .13, .82, .012), ('cashew', 7, .11, .74, .006), ('almond', 6, .11, .8, .008), ('raisin', 30, .07, .95, .010), ('tutti', 85, .034, .95, .008)):
            for i in range(int(num*density)):
                p = spot(gap)
                if p: q = sc*random.uniform(.75, 1.15); put(random.choice(fr[k]), p-nn*deep, B @ Matrix.Rotation(random.uniform(0, 6), 3, 'Z') @ Matrix.Rotation(random.uniform(-.25, .25), 3, 'X'), sq=(q, q*random.uniform(.7, 1), .34 if k in ('cherry', 'cashew', 'almond') else .55 if k == 'raisin' else .9))
    # fruit just showing through the crust at the side
    for i in range(int(26*T)):
        a = random.uniform(a0+.06, a1-.06); z = random.uniform(.15, H-.18); k = random.choices(('tutti', 'raisin'), (6, 3))[0]; nrm = Vector((cos(a), sin(a), 0)); put(random.choice(fr[k]), nrm*(R*.985-(.0 if k == 'tutti' else .025))+Vector((0, 0, z)), nrm.to_track_quat('Z', 'Y').to_matrix() @ Matrix.Rotation(random.uniform(0, 6), 3, 'Z'), 1)
    # and heaped on top, big pieces first, each finding its own place
    done = []
    def inside_(x, y, g):
        r = math.hypot(x, y); an = (math.atan2(y, x)-a0) % TAU; return r < R-.09-g*.35 and an < T and min(an, T-an)*max(r, .02) > g*.55
    for lay, (k, num, g, h) in enumerate((('cherry', 12, .145, .10), ('cashew', 50, .12, .055), ('almond', 50, .11, .05), ('raisin', 120, .066, .045), ('tutti', 330, .032, .03))):
        for i in range(int(num*T/TAU*1.25)):
            for _ in range(90):
                q = random.uniform(0, T)+a0; r = R*math.sqrt(random.random()); x, y = cos(q)*r, sin(q)*r
                hit = [c for c in done if (c[0]-x)**2+(c[1]-y)**2 < ((g+c[2])*(.93 if k == 'cashew' else .84))**2]
                if inside_(x, y, g) and not hit: break
            else: continue
            done.append((x, y, g)); put(random.choice(fr[k]), Vector((x, y, topz(x, y)+h*.8)), Matrix.Rotation(random.uniform(0, 6), 3, 'Z') @ Matrix.Rotation(random.uniform(-.35, .35), 3, 'X') @ Matrix.Rotation(random.uniform(-.25, .25), 3, 'Y'), random.uniform(.92, 1.12))
    big = [c for c in done if c[2] > .1]                            # a second, looser layer nearer the middle
    for i in range(int(56*T/TAU)):
        x, y, g = random.choice(big); x += random.uniform(-.13, .13); y += random.uniform(-.13, .13); k = random.choice(('cashew', 'almond', 'cashew', 'raisin', 'raisin', 'almond', 'cherry'))
        if inside_(x, y, .14) and math.hypot(x, y) < R*.8: put(random.choice(fr[k]), Vector((x, y, topz(x, y)+(.17 if k != 'cherry' else .22))), Matrix.Rotation(random.uniform(0, 6), 3, 'Z') @ Matrix.Rotation(random.uniform(-.6, .6), 3, 'X') @ Matrix.Rotation(random.uniform(-.5, .5), 3, 'Y'), random.uniform(.95, 1.1))
    # a few crumbs at the foot of the cut
    for i in range(16):
        a = random.choice((a0, a1)); s = -1 if a == a0 else 1; r = random.uniform(.2, R); p = Vector((cos(a)*r, sin(a)*r, 0))+Vector((-sin(a), cos(a), 0))*s*random.uniform(.03, .22); c = chip(inside, *(random.uniform(.025, .07) for _ in range(3))); at(c, p.x, p.y, .02, rz=random.random()*6)
    return [o for o in F.S.objects if o not in new0]

def materials(): return crumb('#6d3515', '#47200c', '#88471e', .55, .16), crumb('#884a20', '#5c2c12', '#ab6934', 1.25, .06)

def cut_cake(fr, mats_, open0=-108, open1=-24): return sector(math.radians(open1), math.radians(open0+360), fr, 0, 31, *mats_)
def slice_(fr, mats_, ang=38):
    h = math.radians(ang)/2; o = sector(-h, h, fr, 0, 57, *mats_, 1.0)
    for x in o: x.matrix_world = Matrix.Translation((-R*.62, 0, .07)) @ x.matrix_world
    return o
