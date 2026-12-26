"""Turns renders into web pictures.  python finish.py SRC_DIR IMG_DIR [FRAMES_DIR]"""
import sys, os, glob
import numpy as np
from PIL import Image, ImageFilter
src, out, *fr = sys.argv[1:]; os.makedirs(out, exist_ok=True)
SC = ('studio_red', 'counter', 'window')
def fade(im):
    """let the soft shadow melt away with distance from the dish, long before the picture's edge"""
    a = np.asarray(im).astype(float); h, w = a.shape[:2]; solid = Image.fromarray(np.where(a[..., 3] > 238, 255, 0).astype('uint8')).resize((200, 200))
    near = np.asarray(solid.filter(ImageFilter.GaussianBlur(17)).resize((w, h), Image.BICUBIC)).astype(float)/255; k = np.clip((near-.035)/.3, 0, 1); k = k*k*(3-2*k)
    y, x = np.mgrid[0:h, 0:w]; e = np.clip(np.minimum.reduce([x, y, w-1-x, h-1-y])/(w*.05), 0, 1); al = a[..., 3]; out = np.where(al > 238, al, al*k*e)
    a[..., 3] = np.where(out < 2, 0, out); return Image.fromarray(a.astype('uint8'))
for f in glob.glob(src+'/*.png'):
    n = os.path.basename(f)[:-4]
    if n.split('.')[0] in SC: Image.open(f).convert('RGB').save(f'{out}/{n}.webp', quality=82, method=6)
    elif n.startswith('cake-') or n in ('momos', 'pasta', 'bread', 'burger', 'fries', 'shake', 'pastry'):
        im = fade(Image.open(f).convert('RGBA')); s = 1000 if n.startswith('cake-') else 700; im = im.resize((s, s), Image.LANCZOS); im.save(f'{out}/{n}.webp', quality=82, method=6, alpha_quality=85)
        b = im.getchannel('A').point(lambda v: 255 if v > 200 else 0).getbbox(); c = ((b[0]+b[2])/2, (b[1]+b[3])/2); r = max(b[2]-b[0], b[3]-b[1])*.54; im.crop(tuple(int(v) for v in (c[0]-r, c[1]-r, c[0]+r, c[1]+r))).resize((200, 200), Image.LANCZOS).save(f'{out}/{n}-s.webp', quality=82, method=6)
if fr:
    os.makedirs(out+'/../frames', exist_ok=True)
    for f in glob.glob(fr[0]+'/f*.png'): fade(Image.open(f).convert('RGBA')).save(f'{out}/../frames/{os.path.basename(f)[:-4]}.webp', quality=74, method=6, alpha_quality=75)
