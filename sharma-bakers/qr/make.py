import segno,re
U='https://sharmabakerskangra.netlify.app'
q=segno.make(U,error='q',boost_error=False,micro=False); M=[list(r) for r in q.matrix]; n=len(M); print('modules',n,q.designator)
K='#17130E'
def eye(x,y): return f'<path fill-rule="evenodd" d="M{x} {y}h7v7h-7zM{x+1} {y+1}v5h5v-5z"/><rect x="{x+2}" y="{y+2}" width="3" height="3"/>'
c=n/2; R=2.5; d=''
for y in range(n):
    for x in range(n):
        if not M[y][x] or (x<7 and y<7) or (x>=n-7 and y<7) or (x<7 and y>=n-7): continue
        if (x+.5-c)**2+(y+.5-c)**2<(R+.5)**2: continue
        d+=f'M{x} {y}h1.02v1.02h-1.02z'
qr=f'<svg class="qr" viewBox="-4 -4 {n+8} {n+8}" shape-rendering="geometricPrecision"><g fill="{K}"><path d="{d}"/>{eye(0,0)}{eye(n-7,0)}{eye(0,n-7)}</g><circle cx="{c}" cy="{c}" r="{R}" fill="{K}"/><circle cx="{c}" cy="{c}" r="{R-.32}" fill="none" stroke="#F7B90A" stroke-width=".2"/><text x="{c}" y="{c+.92}" text-anchor="middle" font-family="Rozha One" font-size="2.9" fill="#F7B90A">श</text></svg>'
h=open('next/yellow.html').read(); i=h.index('<svg class="cn "'); cn=h[i:h.index('</svg>',i)+6].replace('class="cn "','class="C"')
corners=''.join(cn.replace('class="C"',f'class="cn {k}"') for k in ('a','b','c','d'))
base='''<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Khand:wght@500;700&family=Mukta:wght@400;700&family=Rozha+One&display=block"><style>
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0}body{background:#17130E;color:#FBF0D2;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p{position:relative;overflow:hidden;background:#17130E;text-align:center;display:flex;flex-direction:column;align-items:center}
.z{font-family:"Rozha One",serif;line-height:1.15}.k{font-family:Khand,sans-serif;font-weight:700;line-height:1.2}.y{color:#F7B90A}
.f{position:absolute;border:solid #F7B90A}.f2{position:absolute;border:solid #FBF0D2}.cn{position:absolute}.cn.b{transform:scaleX(-1)}.cn.c{transform:scaleY(-1)}.cn.d{transform:scale(-1)}
.box{background:#FBF0D2;position:relative}.qr{display:block;width:100%}
'''
poster=base+'''.p{width:210mm;height:297mm;padding-top:20mm}.f{inset:6mm;border-width:2.6mm}.f2{inset:10.4mm;border-width:.5mm}.cn{width:21mm;height:21mm}.a,.b{top:13mm}.c,.d{bottom:13mm}.a,.c{left:13mm}.b,.d{right:13mm}
h1{font-weight:400;font-size:60pt;text-shadow:.8mm .8mm 0 #7A5700}h2{font-weight:400;font-size:39pt;text-shadow:.6mm .6mm 0 #7A5700}.s{font-size:16pt;margin-top:2mm}
.box{width:138mm;margin-top:7mm;border:2.6mm solid #F7B90A;outline:.5mm solid #FBF0D2;outline-offset:1.4mm}.t{font-size:32pt;margin-top:7mm}.t2{font-size:23pt;margin-top:.5mm}.w{font-size:18.5pt;margin-top:3.5mm;color:#17130E;background:#F7B90A;padding:1.6mm 7mm .6mm}.n{font-size:15pt;margin-top:3.5mm}
</style><div class="p"><i class="f"></i><i class="f2"></i>'''+corners+'<h1 class="z" lang="hi">शर्मा बेकर्स</h1><h2 class="z">Sharma Bakers</h2><p class="k s y">तहसील चौक, कांगड़ा में 1948 से &nbsp;•&nbsp; Tehsil Chowk, Kangra, since 1948</p><div class="box">'+qr+'</div><p class="k t y" lang="hi">स्कैन करें, WhatsApp पर ऑर्डर भेजें</p><p class="k t2">Scan to order cakes and fast food</p><p class="k w">sharmabakerskangra.netlify.app</p><p class="k n">Cakes 98164 50604 &nbsp;•&nbsp; Fast food 98160 77752</p></div>'
sq=base+'''.p{width:1080px;height:1080px;padding-top:54px}.f{inset:20px;border-width:14px}.f2{inset:44px;border-width:3px}.cn{width:92px;height:92px}.a,.b{top:58px}.c,.d{bottom:58px}.a,.c{left:58px}.b,.d{right:58px}
h1{font-weight:400;font-size:78px;text-shadow:4px 4px 0 #7A5700}h2{font-weight:400;font-size:50px;text-shadow:3px 3px 0 #7A5700}.box{width:680px;margin-top:14px;border:12px solid #F7B90A}.t{font-size:46px;margin-top:12px}.t2{font-size:33px}
</style><div class="p"><i class="f"></i><i class="f2"></i>'''+corners+'<h1 class="z" lang="hi">शर्मा बेकर्स</h1><h2 class="z">Sharma Bakers</h2><div class="box">'+qr+'</div><p class="k t y" lang="hi">स्कैन करके ऑर्डर करें</p><p class="k t2">Scan to order • sharmabakerskangra.netlify.app</p></div>'
open('qr/poster.html','w').write(poster); open('qr/square.html','w').write(sq)
