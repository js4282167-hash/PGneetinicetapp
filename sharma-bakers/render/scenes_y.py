"""Whole pictures: studio, counter, window.  python scenes.py OUT WIDTH HEIGHT SAMPLES name"""
import sys, os, random
from food import *
import food as F

def go(fn, W, H, spp, path):
    F.wipe(); globals()['S'] = F.S; mats(); fn(W, H); setup(W, H, spp, False); shoot(path)

def world(col, k):
    w = bpy.data.worlds.new('w'); F.S.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = lin(col); b.inputs[1].default_value = k

def sweep(m, back=6, r=2.2):
    """a paper backdrop curving from table to wall"""
    pr = [(-14, 0)]+[(back-r, 0)]+[(back-r+r*sin(t/16*pi/2), r-r*cos(t/16*pi/2)) for t in range(1, 17)]+[(back, 16)]
    return grid(lambda u, v: ((u-.5)*60, *pr[min(int(v*(len(pr)-1)+.001), len(pr)-1)]), 2, len(pr)-1, closeu=False, m=m)

def gobo(loc, tgt, cols=2, rows=3, w=1.5, h=2.0):
    """window bars between the sun and the set"""
    m = mat('#000000', 1); v = Vector(tgt)-Vector(loc); q = v.to_track_quat('-Z', 'Y'); c = Vector(loc)+v*.42; bars = []
    for i in range(cols+1): bars.append((w*(i/cols-.5), 0, .09, h+.1))
    for i in range(rows+1): bars.append((0, h*(i/rows-.5), w+.1, .09))
    big = 14
    bars += [(-(w+big)/2, 0, big, big*2), ((w+big)/2, 0, big, big*2), (0, (h+big)/2, w, big), (0, -(h+big)/2, w, big)]
    for x, y, a, b in bars:
        o = obj('bar', [(x-a/2, y-b/2, 0), (x+a/2, y-b/2, 0), (x+a/2, y+b/2, 0), (x-a/2, y+b/2, 0)], [(0, 1, 2, 3)], m); o.matrix_world = Matrix.Translation(c) @ q.to_matrix().to_4x4(); o.visible_camera = False; o.visible_glossy = False

def studio_red(W, H):
    tall = H > W; world('#ffd9d0', .16)
    sweep(mat('#8a0f2c', .75, bump=[(1.2, .25, 6), (40, .12, 3)], vary=('#780a24', .6, .3)), 5.5)
    placed(lambda: (stand(), cake('blackforest', .93)), 0, 0, 0)
    random.seed(11)
    for x, y in ((-2.75, -1.35), (-2.4, -1.75), (2.55, -1.6), (2.95, -1.2), (-1.5, -2.35)): at(cherry(1.35), x, y, .2, random.uniform(-1.2, 1.2), random.uniform(-1.2, 1.2), random.uniform(0, 6))
    sun = area((-8, -5.2, 7.4), (0, 1.5, 1.6), .3, 5200, '#ffe3c4'); gobo((-8, -5.2, 7.4), (.2, 1.6, 2.2), 2, 3, 3.2, 3.9)
    area((5, -5, 3), (0, 0, 1.4), 4, 120, '#ffd8d2'); area((-3, -6, 4.5), (0, 0, 1.6), 3.5, 260, '#fff0e6'); area((3, 4, 5), (0, 0, 2), 2, 260, '#ffe9dd')
    if tall: camera((0, 0, 2.5), 17.5, 7.5, 62)
    else: camera((-1.75, 0, 1.75), 15.4, 8, 62)

def jar(m, x, y, z, s, fill):
    g = mat('#ffffff', .02, trans=1, ior=1.12)
    def f():
        lathe([(.0001, 0), (.42, 0), (.47, .04), (.48, .12), (.48, .85), (.46, .95), (.36, 1.03), (.35, 1.1), (.375, 1.12), (.33, 1.12), (.32, 1.03), (.43, .94), (.45, .84), (.45, .12), (.42, .05), (.0001, .04)], g, 96, sub=1).visible_shadow = False
        lathe([(.0001, 1.1), (.4, 1.1), (.41, 1.12), (.41, 1.24), (.39, 1.27), (.0001, 1.28)], m, 96); lathe([(.0001, 1.27), (.05, 1.28), (.05, 1.32), (.09, 1.37), (.05, 1.43), (.0001, 1.44)], m, 40); fill()
    placed(f, x, y, z, s)

def biscuits(col, dark, seed):
    def f():
        random.seed(seed); m = mat(col, .75, .1, bump=[(16, .8, 6)], vary=(dark, 5, .25)); b = lathe(rounded(.15, .06, .025, 5, dome=.02), m, 40, wob=.01)
        for l in range(9):
            for i in range(7):
                a = i/6*TAU+l*.5; r = 0 if i == 6 else .27; dup(b, x=cos(a)*r, y=sin(a)*r, z=.06+l*.075+random.uniform(0, .02), rx=random.uniform(-.35, .35), ry=random.uniform(-.35, .35), rz=random.uniform(0, 6))
        b.hide_render = True
    return f

def counter(W, H):
    """an old bakery counter: limewashed wall, wooden shelf, jars, cakes"""
    tall = H > W; world('#ffe9cf', .3)
    wall = mat('#e2a012', .9, bump=[(1.4, .5, 8), (22, .25, 5)], vary=('#efb52e', .7, .35)); obj('wall', [(-20, 2.6, -8), (20, 2.6, -8), (20, 2.6, 16), (-20, 2.6, 16)], [(0, 1, 2, 3)], wall)
    w1 = wood('#8a4f27', '#4d2611', .35); top = box(0, .3, -.22, 30, 5, .22, w1, .04); box(0, -2.0, -6, 30, .3, 5.8, wood('#6d3a1c', '#3c1c0c', .3), .02)
    lid = mat('#c9b48a', .28, metal=1)
    placed(lambda: (stand(), cake('strawberry', .93)), .2, -.2, 0); placed(lambda: (stand(), cake('chocolate', .93)), 4.6, .75, 0, .86)
    jar(lid, -2.9, .9, 0, 1.75, biscuits('#d9a55c', '#b87a35', 1)); jar(lid, -4.7, 1.0, 0, 1.75, biscuits('#6b3a1e', '#8a5230', 2)); jar(lid, -6.5, 1.0, 0, 1.75, biscuits('#e6c588', '#c99a55', 3))
    placed(pastry, -2.75, -1.35, 0, .72, .2); placed(pastry, 2.75, -1.35, 0, .72, -.1)
    area((-8, -6, 7.5), (0, 1, 1), .5, 4200, '#ffdca8'); gobo((-8, -6, 7.5), (.5, 2.6, 2.6), 3, 3, 4.6, 3.9)
    area((4, -7, 4), (0, 0, 1), 4, 330, '#ffeeda'); area((-2, -7, 5), (0, 0, 1), 4, 300, '#fff1dd')
    if tall: camera((.1, 0, 2.6), 17, 8, 55)
    else: camera((-.3, 0, 2.05), 18.2, 8, 60)

def window(W, H):
    """the display behind a high-street shop window"""
    world('#ffe6c4', .22); obj('wall', [(-20, 3.4, -8), (20, 3.4, -8), (20, 3.4, 16), (-20, 3.4, 16)], [(0, 1, 2, 3)], mat('#1c4536', .6, bump=[(30, .08, 3)]))
    for i in range(-14, 15): box(i*1.1, 3.38, -1, .05, .06, 14, mat('#163a2d', .5), .015)
    marble = mat('#f0ece4', .15, coat=1, coatr=.05, vary=('#c9c4bb', 1.1, .06)); box(0, 0, -.25, 30, 6.4, .25, marble, .05); box(0, -.2, -6, 30, 5.8, 5.74, mat('#173B2F', .4, coat=.3), .02); brass = mat('#c89a48', .25, metal=1)
    for x in (-7.6, 7.6): box(x, 1.9, 2.55, 6.2, 1.7, .1, wood('#6d3a1c', '#3c1c0c', .4), .02)
    placed(lambda: (stand(), cake('blackforest', .93)), 0, .4, 0, 1.12); placed(lambda: (stand(), cake('strawberry', .93)), -4.7, .5, 0, .92); placed(lambda: (stand(), cake('butterscotch', .93)), 4.7, .5, 0, .92)
    for x, r in ((-2.6, .3), (2.6, -.2), (-7.2, .1), (7.2, 0)): placed(pastry, x, -1.5, 0, .72, r)
    for x in (-8.4, -6.4, 6.4, 8.4): placed(pastry, x, 1.9, 2.65, .66, .1)
    for x in (-4.7, 0, 4.7):
        lathe([(.0001, 0), (.05, 0), (.06, .2), (.5, .5), (.52, .5), (.07, .24), (.02, .28), (.02, 6), (.0001, 6)], brass, 64).location = (x, .3, 5.2)
        d = bpy.data.lights.new('p', 'POINT'); d.energy = 190; d.color = lin('#ffcf94')[:3]; d.shadow_soft_size = .16; o = bpy.data.objects.new('p', d); F.S.collection.objects.link(o); o.location = (x, .2, 5.1); o.visible_camera = False
    area((-6, -8, 7), (0, 0, 1), 4, 1100, '#fff0dd'); area((6, -8, 4), (0, 0, 1), 4, 260, '#ffe9d2')
    camera((0, 0, 2.6), 19, 6, 50 if W > H else 40)

if __name__ == '__main__':
    out, w, h, spp, name = sys.argv[1:]; go(globals()[name.split('.')[0]], int(w), int(h), int(spp), os.path.join(os.path.abspath(out), name+'.png'))
