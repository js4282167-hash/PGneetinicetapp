#!/usr/bin/env bash
# Proves each of the 50 tools really works by making something with it.
# Usage: bash .claude/bro/check.sh   (results in $OUT, about a minute)
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; source "$HERE/env.sh"
export OUT="${OUT:-$(mktemp -d)}" HERE; mkdir -p "$OUT"; cd "$OUT" || exit; ln -sfn "$BRO/web/node_modules" node_modules
t() { local n="$1"; shift; if timeout 90 bash -c "$*" >"$OUT/$n.log" 2>&1; then echo "ok    $n"; else echo "FAIL  $n   (log: $OUT/$n.log)"; fi; }
vid() { echo "ffprobe -v error -show_entries stream=codec_type,width -of csv=p=0 $1 | grep -q video"; }

g_code() {
  printf 'const  a = {b:1}\nexport default a\n' > s.js; printf 'x: number = 1' > /dev/null; echo 'const n: number = 1; export default n' > s.ts
  printf '#!/bin/bash\necho $1\n' > s.sh; printf 'import os\ndef f(): return 1\n' > s.py; printf 'def test_a():\n    assert 1 + 1 == 2\n' > test_s.py
  printf 'import {test,expect} from "vitest"\ntest("a",()=>expect(2).toBe(2))\n' > s.test.js; printf 'export default [{rules:{"no-undef":"error"}}]\n' > eslint.config.mjs; echo 'foo()' > bad.js
  t ripgrep "rg -q 'export default' s.js"
  t fd "\$(command -v fd || command -v fdfind) -q s.js || \$(command -v fd || command -v fdfind) s.js | grep -q s.js"
  t jq "echo '{\"a\":5}' | jq -e '.a==5'"
  t ast-grep "ast-grep run -p 'const \$A = \$B' -l js s.js | grep -q const"
  t prettier "prettier s.js | grep -q 'b: 1'"
  t biome "biome format --stdin-file-path=s.js < s.js | grep -q 'b: 1'"
  t ruff "ruff check s.py | grep -q F401"
  t typescript "tsc --noEmit --strict --skipLibCheck --ignoreConfig --types '' s.ts"
  t eslint "eslint bad.js | grep -q no-undef"
  t shellcheck "shellcheck s.sh | grep -q SC2086"
  t pytest "pytest -q -p no:cacheprovider test_s.py"
  t vitest "vitest run --root . s.test.js"
  t repomix "mkdir -p rp && cp s.js rp && repomix rp -o $OUT/rp.xml && grep -q 'export default' rp.xml"
}
g_docs() {
  printf '# Sharma\n\nHello **bakery**\n' > d.md
  t pandoc "pandoc d.md -o d.docx && test -s d.docx"
  t libreoffice "soffice -env:UserInstallation=file://$OUT/lo --headless --convert-to pdf d.docx && test -s d.pdf"
  t pymupdf "python -c \"import pymupdf;assert 'bakery' in pymupdf.open('d.pdf')[0].get_text()\""
  t duckdb "python -c \"import duckdb;assert duckdb.sql('select 6*7').limit(1).fetchall()==[(42,)]\""
  t pandas "python -c \"import pandas as p;assert p.DataFrame({'a':[1,2]}).a.sum()==3\""
  t matplotlib "MPLBACKEND=Agg python -c \"import matplotlib.pyplot as p;p.plot([1,3,2]);p.savefig('chart.png')\""
  t tesseract "python -c \"from PIL import Image,ImageDraw,ImageFont as F;i=Image.new('RGB',(700,160),'white');ImageDraw.Draw(i).text((30,40),'Sharma Bakers',fill=0,font=F.load_default(70));i.save('ocr.png')\" && tesseract ocr.png - | grep -q Sharma && tesseract --list-langs | grep -q hin"
}
g_art() {
  t pillow "python -c \"from PIL import Image,ImageDraw;i=Image.new('RGB',(320,320),'white');ImageDraw.Draw(i).ellipse((60,60,260,260),fill='#F7B90A');i.save('dot.png')\""
  t vtracer "python -c \"import vtracer;vtracer.convert_file('dot.png','dot.svg')\" && grep -q '<path' dot.svg"
  t svgo "svgo dot.svg -o dot.min.svg && test -s dot.min.svg"
  t sharp "node -e \"require('sharp')('dot.png').resize(100).webp().toFile('dot.webp').then(i=>process.exit(i.width==100?0:1))\""
  t segno "python -c \"import segno,cv2,zxingcpp;segno.make('hello',error='q').save('qr.png',scale=8);assert zxingcpp.read_barcodes(cv2.imread('qr.png'))[0].text=='hello'\""
  t satori "python -c \"import glob,matplotlib,os;print(os.path.join(matplotlib.get_data_path(),'fonts/ttf/DejaVuSans.ttf'))\" > font.txt && node $HERE/checks/satori.mjs"
  t rembg "python -c \"from PIL import Image;from rembg import remove,new_session as n;o=remove(Image.open('dot.png'),session=n('u2netp'));o.save('cut.png');assert o.mode=='RGBA' and o.getpixel((3,3))[3]<60\""
  t mermaid "echo '{\"executablePath\":\"$CHROME\",\"args\":[\"--no-sandbox\"]}' > pp.json; echo 'graph LR; A-->B' > m.mmd; mmdc -p pp.json -i m.mmd -o m.svg && test -s m.svg"
  t blender "\$BPY $HERE/checks/blend.py cube.png && test -s cube.png"
}
g_browser() { timeout 80 node "$HERE/checks/browser.cjs" 2>"$OUT/browser.log" || echo "FAIL  browser group (log: $OUT/browser.log)"; }
g_web() {
  mkdir -p site/src; ln -sfn "$BRO/web/node_modules" site/node_modules
  cat > site/index.html <<<'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>T</title><meta name="viewport" content="width=device-width"></head><body><main id="r"></main><script type="module" src="/src/m.jsx"></script></body></html>'
  cat > site/src/m.jsx <<<'import "./m.css"; import React from "react"; import {createRoot} from "react-dom/client"; createRoot(document.getElementById("r")).render(React.createElement("h1",{className:"text-4xl bg-amber-400"},"Hi"))'
  echo '@import "tailwindcss";' > site/src/m.css
  echo 'import t from "@tailwindcss/vite"; export default {plugins:[t()]}' > site/vite.config.mjs
  t vite "cd site && vite build && ls dist/assets/*.js"
  t react "grep -lq createRoot site/dist/assets/*.js || grep -q 'Hi' site/dist/assets/*.js"
  t tailwind "grep -q 'bg-amber-400' site/dist/assets/*.css"
  mkdir -p as/src/pages; echo '{"type":"module"}' > as/package.json; ln -sfn "$BRO/web/node_modules" as/node_modules; echo '<html lang="en"><body><h1>{1+1}</h1></body></html>' > as/src/pages/index.astro
  t astro "cd as && astro build && grep -q '<h1>2</h1>' dist/index.html"
  echo '<!DOCTYPE html><html><head><title>x</title></head><body><img src="a.png"><p style="color:#ccc;background:#fff">pale</p></body></html>' > poor.html
  t impeccable "impeccable detect --json poor.html > imp.json; test -s imp.json && grep -qi contrast imp.json"
  echo "{\"chromeLaunchConfig\":{\"executablePath\":\"$CHROME\",\"args\":[\"--no-sandbox\"]}}" > pa.json
  t pa11y "pa11y -c pa.json file://$OUT/poor.html | grep -qi 'alt'"
  (cd site/dist && exec python3 -m http.server 8931 >/dev/null 2>&1) & local s=$!; sleep 1
  t lighthouse "lighthouse http://localhost:8931 --quiet --only-categories=accessibility,performance --chrome-flags='--headless --no-sandbox' --output=json --output-path=lh.json && jq -e '.categories.accessibility.score>0.5' lh.json"
  kill $s 2>/dev/null
}
g_video() {
  t ffmpeg "ffmpeg -y -v error -f lavfi -i testsrc=d=1:s=320x240:r=12 -pix_fmt yuv420p a.mp4 && $(vid a.mp4)"
  t moviepy "python -c \"from moviepy import VideoFileClip as V,concatenate_videoclips as c;c([V('a.mp4'),V('a.mp4')]).write_videofile('b.mp4',logger=None)\" && $(vid b.mp4)"
  t manim "manim -ql --disable_caching --media_dir $OUT/mm $HERE/checks/scene.py S && $(vid '$(find mm -name S.mp4)')"
  t hyperframes "mkdir -p hf && cp $HERE/checks/hyper.html hf/index.html && cp node_modules/gsap/dist/gsap.min.js hf/ && hyperframes render hf -q draft -w 1 -f 24 -o $OUT/hf.mp4 && $(vid hf.mp4)"
  t remotion "mkdir -p rm && cp $HERE/checks/remotion.jsx rm/index.jsx && echo '{}' > rm/package.json && ln -sfn $BRO/web/node_modules rm/node_modules && cd rm && remotion render index.jsx S ../rm.mp4 --browser-executable=$CHROME --chrome-mode=chrome-for-testing --concurrency=1 && cd .. && $(vid rm.mp4)"
}
{ g_code & g_docs & g_browser & (g_art; g_web) & g_video & wait; } | tee "$OUT/result.txt"
n=$(grep -c '^ok' "$OUT/result.txt"); echo "$n of 50 tools work. Files: $OUT"; [ "$n" = 50 ]
