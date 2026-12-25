// Bundles each browser library and checks that it really draws or moves something.
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), M = path.join(process.env.BRO, "web/node_modules");
const esbuild = require(require.resolve("esbuild", { paths: [M, path.join(M, "hyperframes")] }));
const T = {
  three: `import * as T from 'three';const r=new T.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(100,100);document.body.append(r.domElement);const s=new T.Scene();s.background=new T.Color('#ff0000');r.render(s,new T.PerspectiveCamera());const g=r.getContext(),p=new Uint8Array(4);g.readPixels(50,50,1,1,g.RGBA,g.UNSIGNED_BYTE,p);done(p[0]>200&&p[1]<50)`,
  p5: `import p5 from 'p5';new p5(p=>{p.setup=()=>{p.createCanvas(50,50);p.background(0,255,0)};p.draw=()=>{const c=p.get(5,5);p.noLoop();done(c[1]>200&&c[0]<50)}})`,
  roughjs: `import r from 'roughjs';const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.append(r.svg(s).circle(50,50,40));done(s.querySelectorAll('path').length>0)`,
  d3: `import * as d from 'd3';d.select('body').selectAll('i').data([1,2,3]).enter().append('i');done(document.querySelectorAll('i').length===3)`,
  gsap: `import g from 'gsap';const e=document.body.appendChild(document.createElement('div'));g.to(e,{x:100,duration:.2,onComplete:()=>done(/100/.test(e.style.transform))})`,
  motion: `import {animate} from 'motion';const e=document.body.appendChild(document.createElement('div'));animate(e,{opacity:0},{duration:.2}).then(()=>done(getComputedStyle(e).opacity<.05))`,
  animejs: `import {animate} from 'animejs';const e=document.body.appendChild(document.createElement('div'));animate(e,{translateX:100,duration:200,onComplete:()=>done(/100/.test(e.style.transform))})`,
  "lottie-web": `import l from 'lottie-web';const e=document.body.appendChild(document.createElement('div'));const a=l.loadAnimation({container:e,renderer:'svg',animationData:{v:'5.5.0',fr:10,ip:0,op:10,w:50,h:50,layers:[]}});a.addEventListener('DOMLoaded',()=>done(!!e.querySelector('svg')))`,
};
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] }); console.log("ok    playwright");
  for (const [n, code] of Object.entries(T)) {
    try {
      const o = await esbuild.build({ stdin: { contents: code, resolveDir: path.dirname(M) }, bundle: true, write: false, format: "iife", logLevel: "silent", define: { "process.env.NODE_ENV": '"production"' } });
      const p = await b.newPage(); await p.setContent("<body></body>");
      const r = await Promise.race([p.evaluate((js) => new Promise((ok, no) => { window.done = ok; window.onerror = (m) => no(new Error(m)); const s = document.createElement("script"); s.textContent = js; document.body.append(s); }), o.outputFiles[0].text), new Promise((_, no) => setTimeout(() => no(new Error("timed out")), 12000))]);
      if (!r) throw new Error("drew nothing"); console.log("ok    " + n);
    } catch (e) { console.log("FAIL  " + n + "  " + String(e.message).slice(0, 200)); }
  }
  await b.close(); process.exit(0);
})();
