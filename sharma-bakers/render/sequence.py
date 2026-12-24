"""Black forest cake coming together, one picture per frame.  python sequence.py OUT SIZE SAMPLES FRAMES part/parts"""
import sys, os
from food import *
import food as F

def ease(t, a, b): t = max(0, min(1, (t-a)/(b-a))); return t*t*t*(t*(6*t-15)+10)

def build():
    F.wipe(); globals()['S'] = F.S; mats(); stand(); z = .93; before = set(F.S.objects); parts = cake('blackforest', z); new = [o for o in F.S.objects if o not in before]
    coat = parts[0]; R = R0-.06; sp = mat('#3a1a0d', .85, .1, (1, .4, .2), .03, bump=[(26, .9, 8), (9, .5, 4)], vary=('#54270f', 12, .2)); rows = []; y = z+.004
    for h, m, g, w in ((.33, sp, 0, .02), (.11, M.cream, .02, .03), (.33, sp, 0, .02), (.11, M.cream, .02, .03), (.33, sp, 0, .02)):
        o = lathe(rounded(R+g, h, .045), m, 200, wob=w, sub=1, freq=5); o.location.z = y; rows.append((o, y)); y += h
    shell = [o for o in new if o is not coat and o.parent is None and not o.hide_render and o.location.z < z+.1 and o.location.xy.length > 1.4]
    top = group([o for o in new if o is not coat and o not in shell and o.parent is None], 'top')
    studio(4.2, 1.5); return coat, rows, shell, top, camera((0, 0, 1.55), 12.9, 13)

def pose(t, coat, rows, shell, top, cam):
    for i, (o, y) in enumerate(rows): o.location.z = y+(1-ease(t, .02+i*.07, .22+i*.08))*(.32+.52*i)
    rise = ease(t, .5, .74); coat.scale = (1, 1, max(.002, rise)); coat.hide_render = rise < .004
    for i, o in enumerate(shell): k = ease(t, .7+.12*((i*7) % 11)/11, .8+.12*((i*7) % 11)/11); o.scale = (max(.001, k),)*3; o.hide_render = k < .01
    top.location.z = (1-ease(t, .66, .95))*2.75; top.rotation_euler.z = -(1-ease(t, .5, 1))*.9
    k = 1-ease(t, .7, 1); e = math.radians(13); tg = Vector((0, 0, 1.55+1.2*k)); cam.location = tg+Vector((0, -cos(e), sin(e)))*(12.9+5.4*k)

if __name__ == '__main__':
    out, size, spp, n, part = sys.argv[1:]; n = int(n); a, b = map(int, part.split('-')); x = build(); setup(int(size), int(size), int(spp)); F.S.render.use_persistent_data = True
    for i in range(a, n, b): pose(i/(n-1), *x); shoot(os.path.join(os.path.abspath(out), 'f%02d.png' % i))
