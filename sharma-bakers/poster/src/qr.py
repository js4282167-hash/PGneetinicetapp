"""Writes qr.svg: same painter-style QR as the shop's QR poster, with square modules and a clear border."""
import segno, os
U = 'https://sharmabakerskangra.netlify.app'; q = segno.make(U, error='q', boost_error=False, micro=False); M = [list(r) for r in q.matrix]; n = len(M)
d = ''
for y, row in enumerate(M):
    x = 0
    while x < n:
        if row[x]:
            e = x
            while e < n and row[e]: e += 1
            d += f'M{x} {y}h{e-x}v1.02h-{e-x}z'; x = e
        else: x += 1
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'qr.svg'), 'w').write(f'<svg viewBox="-4 -4 {n+8} {n+8}" role="img" aria-label="QR code for sharmabakerskangra.netlify.app"><path fill="#17130E" d="{d}"/></svg>'); print(n)
