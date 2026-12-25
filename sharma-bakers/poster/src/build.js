// Lettering, QR and final files.  node build.js SCENE_DIR OUT_DIR   (needs scene-a4.jpg and scene-post.jpg)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const here = __dirname, [, , , outArg] = process.argv, out = path.resolve(outArg || path.join(here, '..'));
const L = JSON.parse(fs.readFileSync(path.join(here, 'layout.json'))), qr = fs.readFileSync(path.join(here, 'qr.svg'), 'utf8');
const css = (kind, u) => { const [w, h] = L[kind].page, s = L[kind].sign; return `
@font-face{font-family:Rozha;src:url(fonts/RozhaOne-Regular.ttf)}@font-face{font-family:Khand;font-weight:700;src:url(fonts/Khand-Bold.ttf)}@font-face{font-family:Khand;font-weight:600;src:url(fonts/Khand-SemiBold.ttf)}
@page{size:${w}mm ${h}mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}html,body{background:#17130E;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p{position:relative;width:${w * u + (kind === "a4" ? 1.5 : 0)}px;height:${h * u + (kind === "a4" ? .1 : 0)}px;overflow:hidden;color:#FBF0D2;font-family:Khand;font-weight:600;line-height:1.15}.p>img{position:absolute;inset:0;width:100%;height:100%}
.r{font-family:Rozha;font-weight:400;line-height:1.15}.y{color:#FFCF40}.a{position:absolute;white-space:nowrap}.c{left:0;width:${w * u}px;text-align:center}
.sign{position:absolute;left:${s[0] * u}px;width:${(s[2] - s[0]) * u}px;top:${s[1] * u}px;height:${(s[3] - s[1]) * u}px;text-align:center}
.ink{color:#17130E}.card{position:absolute;background:#FBF0D2;color:#17130E;text-align:center}.card svg{display:block;width:100%}.tag{position:absolute;background:#F7B90A;color:#17130E;font-weight:700;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:.06em}.tag i{position:absolute;border:solid #17130E}.num{font-weight:700;color:#FFCF40;line-height:1}
`; };
const html = (kind, u) => { const m = v => (v * u).toFixed(2) + 'px', a4 = kind === 'a4';
  const T = (cls, top, size, txt, extra = '', lang = '') => `<div class="a ${cls}" ${lang && `lang="${lang}"`} style="top:${m(top)};font-size:${m(size)};${extra}">${txt}</div>`;
  const sh = v => `text-shadow:${m(v)} ${m(v)} 0 #7A5700`;
  const card = (x, y, w) => `<div class="card" style="left:${m(x)};top:${m(y)};width:${m(w)};padding:0 0 ${m(1.8)}">${qr}<p style="font-weight:700;font-size:${m(4.5)};line-height:1.1;margin-top:${m(-1)}">sharmabakerskangra<br>.netlify.app</p></div>`;
  const Q = L[kind].card, B = L[kind].block, hi = t => `<span lang="hi">${t}</span>`, G = '&ensp;', x1 = 13;
  const side = (cx, top, k, a, c, lang) => [T('', top, 4.7 * k, a, `left:${m(cx - 25)};width:${m(50)};text-align:center`, lang), T('r y', top + 4.4 * k, 11 * k, '1948', `left:${m(cx - 25)};width:${m(50)};text-align:center`), T('', top + 17 * k, 4.7 * k, c, `left:${m(cx - 25)};width:${m(50)};text-align:center`, lang)].join('');
  const order = [
    T('y', B, 6.6, hi('क्रिसमस स्पेशल') + G + 'Christmas special', `left:${m(x1)};font-weight:700`),
    T('r', B + 5.6, 17, 'ड्राई फ्रूट केक', `left:${m(x1)}`, 'hi'), T('r', B + 23, 13.4, 'Dry Fruit Cake', `left:${m(x1)}`),
    `<div class="tag" style="left:${m(111)};top:${m(B + 9.4)};width:${m(36)};height:${m(28)};font-size:${m(10.2)}"><i style="inset:${m(1)};border-width:${m(.35)}"></i><span lang="hi">एगलेस</span><span>Eggless</span></div>`,
    T('', B + 40.6, 5.9, hi('WhatsApp पर ऑर्डर करें') + '<br>Order on WhatsApp', `left:${m(x1)};line-height:1.12`), T('num', B + 40.4, 14.8, '98164 50604', `left:${m(70)}`),
    T('', B + 55.3, 5.3, hi('तहसील चौक, कांगड़ा') + G + 'Tehsil Chowk, Kangra', `left:${m(x1)}`), T('', B + 55.3, 5.3, 'Sharma Fast Food' + G + '98160 77752', `right:${m(L[kind].page[0] - Q[2])}`),
    T('', B + 62.2, a4 ? 3 : 3.8, 'Illustration. The finished cake will vary.' + G + hi('यह सिर्फ़ नमूना है। असली केक थोड़ा अलग होगा।'), `left:${m(x1)};color:#D9CBA8`), card(Q[0], Q[1], Q[2] - Q[0])];
  const body = a4 ? [
    side(43, 37, 1, 'कांगड़ा में', 'से', 'hi'), side(167, 37, 1, 'Since', 'Kangra'),
    T('r c', 32.8, 17.4, 'शर्मा बेकर्स', sh(.55), 'hi'), T('r c', 50.4, 10.2, 'Sharma Bakers', sh(.4)),
    T('r c ink', 75.5, 19.6, 'क्रिसमस की शुभकामनाएँ', '', 'hi'), T('r c ink', 97.5, 17.6, 'Merry Christmas'), ...order] : [
    side(42, 28.6, .98, 'कांगड़ा में', 'से', 'hi'), side(174, 28.6, .98, 'Since', 'Kangra'),
    T('r c', 26, 16.6, 'शर्मा बेकर्स', sh(.55), 'hi'), T('r c', 43.3, 10, 'Sharma Bakers', sh(.4)),
    T('r c ink', 66, 20.4, 'क्रिसमस की शुभकामनाएँ', '', 'hi'), T('r c ink', 87.6, 17.4, 'Merry Christmas'), ...order];
  return `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Sharma Bakers, Kangra: Merry Christmas</title><style>${css(kind, u)}</style><div class="p"><img src="scene-${kind}.jpg" alt="">${body.join('')}</div></html>`; };
(async () => {
  const b = await chromium.launch(), only = process.env.ONLY;
  for (const [kind, u] of [['a4', 96 / 25.4], ['post', 5]]) { if (only && only !== kind) continue;
    const [w, h] = L[kind].page, f = path.join(here, `.${kind}.html`); fs.writeFileSync(f, html(kind, u));
    const p = await b.newPage({ viewport: { width: Math.round(w * u), height: Math.round(h * u) } }); await p.goto('file://' + f); await p.evaluate(() => Promise.all([...document.fonts].map(x => x.load())).then(() => document.fonts.ready));
    if (kind === 'a4') await p.pdf({ path: path.join(out, 'sharma-bakers-christmas-A4.pdf'), width: '210mm', height: '297mm', printBackground: true, pageRanges: '1' });
    else await p.screenshot({ path: path.join(out, 'sharma-bakers-christmas.png') });
    fs.unlinkSync(f); }
  await b.close();
})();
