"""Grades the render to the shop's yellow and adds a soft glow round each bulb.  python glow.py RENDER.png OUT.jpg   (reads RENDER.json for the bulbs and RENDER.mask.png for the wall)"""
import sys, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw
im = Image.open(sys.argv[1]).convert('RGB'); w, h = im.size
hsv = np.asarray(im.convert('HSV')).astype(float); H, Sa, V = hsv[..., 0]*360/255, hsv[..., 1]/255, hsv[..., 2]/255
st = lambda x, a, b: np.clip((x-a)/(b-a), 0, 1)
wt = np.asarray(Image.open(sys.argv[1][:-4]+'.mask.png').convert('L').resize((w, h))).astype(float)/255*st(V, .15, .4)          # only the painted wall and the sign's moulding
J = json.load(open(sys.argv[1][:-4]+'.json'))
H2 = H+(44.5-H)*.8*wt; S2 = Sa+(np.maximum(Sa, .93)-Sa)*.85*wt
ic = (1-st(Sa, .3, .45))*st(V, .5, .7)*(1-wt); V2 = V+(np.clip(V, 0, 1)**.72-V)*ic; V2 = V2+(V2**.93-V2)*(1-wt)*(1-ic); S2 = S2*(1-.25*ic)                 # china a little brighter, and a small lift for the cake
a = np.asarray(Image.merge('HSV', [Image.fromarray(np.clip(x, 0, 255).round().astype('uint8')) for x in (H2*255/360, S2*255, V2*255)]).convert('RGB')).astype(float)/255
g = np.zeros((h, w))
n = max(2, w//400); lit = lambda x, y: 0 <= x < w and 0 <= y < h and a[max(0, y-n):y+n+1, max(0, x-n):x+n+1, :].min(2).max() > .42
B = [b for b in J['bulbs'] if lit(int(b[0]*w), int(b[1]*h))]      # only bulbs the camera can see
for r, k in ((.007, .55), (.02, .32), (.055, .12)):
    y, x = np.ogrid[0:h, 0:w]
    for bx, by in B: g += k*np.exp(-((x-bx*w)**2+(y-by*h)**2)/(2*(r*w)**2))
out = 1-(1-a)*(1-np.clip(g[..., None]*np.array([1, .74, .3]), 0, .92)); out += np.random.default_rng(1).normal(0, .006, (h, w, 1))
Image.fromarray((np.clip(out, 0, 1)*255).round().astype('uint8')).save(sys.argv[2], quality=93, subsampling=0)
