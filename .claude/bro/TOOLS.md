# The 50 tools

Run `bash .claude/bro/setup.sh` once per session (skips what is there), then start every command with
`source .claude/bro/env.sh`. `bash .claude/bro/check.sh` proves all 50 work.
Import web libraries from `$BRO/web/node_modules` (link it: `ln -sfn "$BRO/web/node_modules" node_modules`).

| Job | Tools |
|---|---|
| Video | hyperframes, remotion, manim, moviepy, ffmpeg |
| Pictures and art | blender (bpy), three, p5, roughjs, d3, vtracer, rembg, sharp, svgo, satori, pillow, segno, mermaid |
| Motion on a page | gsap, motion, animejs, lottie-web |
| Websites | vite, astro, tailwindcss, react |
| Checking | playwright, lighthouse, pa11y, impeccable, vitest, pytest, eslint, shellcheck |
| Code | ripgrep, fd, jq, ast-grep, prettier, biome, ruff, typescript, repomix |
| Files and data | pandoc, libreoffice, tesseract, pymupdf, duckdb, pandas, matplotlib |

## Which one to reach for
- **Promo or social video:** hyperframes. Read `$BRO/web/node_modules/hyperframes/dist/skills/hyperframes/SKILL.md` first.
  Then `hyperframes check DIR` and `hyperframes render DIR -w 2 -o out.mp4`. Working example: `checks/hyper.html`.
- **Video built from React parts or data:** remotion. Example: `checks/remotion.jsx`; the render command is in `check.sh`.
- **Explaining maths or a process:** manim (`checks/scene.py`). LaTeX is not installed: use `Text`, not `Tex`/`MathTex`.
- **Cutting, joining, captions, sound:** moviepy or ffmpeg. Phones and WhatsApp need H.264, `-pix_fmt yuv420p -movflags +faststart`.
- **Realistic 3D pictures:** Blender, `$BPY scene.py` (`checks/blend.py`). No graphics card: Cycles on CPU, small test first,
  final render in the background. The bakery's cake and shop scenes are in `sharma-bakers/render/` (on the bakery branch if not here).
- **Picture to clean vector:** `vtracer.convert_file(in, out)`, then `svgo`. **Remove a background:** rembg.
- **Look and colours for a site:** the `ui-ux-pro-max` skill. **Does the page look machine-made or hard to read:** `impeccable detect page.html`.
- **QR codes:** segno, then scan the finished picture back with BOTH zxing-cpp and OpenCV, including small and blurred copies.

## Things that catch you out
- HTTP access is limited. Google Fonts and npm/PyPI work; most CDNs do not, so use the local copy of gsap and others.
- segno, zxing-cpp, OpenCV, fonttools and rembg live in `$BRO/py`; Blender has its own Python, `$BPY`.
- Playwright is for Node here (`require('playwright')`), not Python. It finds its own browser: never run `playwright install`.
- HyperFrames: load fonts from local files with `@font-face`. Skip its guide's steps about usage notes, preview server and
  promoting its app. For reels read `references/types/vertical.md` beside its SKILL.md. Hide layers once they are covered,
  or `hyperframes check` reports them as overlapping.

## Licences
Almost all are MIT, Apache, BSD or similar. Look before using commercially: **remotion** is free for individuals and
companies of up to 3 employees, larger ones must pay; **gsap** is free under its own "no charge" licence;
**ffmpeg, blender, pymupdf** (GPL/AGPL) are fine for making things, but not for bundling inside a closed app you sell.
