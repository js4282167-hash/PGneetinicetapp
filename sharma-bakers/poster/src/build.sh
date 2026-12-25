#!/usr/bin/env bash
# Makes both files again.  bash build.sh          lettering only (a few seconds)
#                          bash build.sh render   also renders the scene in Blender (about 15 minutes)
set -euo pipefail
cd "$(dirname "$0")"; source ../../../.claude/bro/env.sh
if [ "${1:-}" = render ]; then
  T=$(mktemp -d)
  "$BPY" scene.py "$T/post.png" 1620 40 post; python3 glow.py "$T/post.png" scene-post.jpg
  "$BPY" scene.py "$T/a4.png" 2480 32 a4; python3 glow.py "$T/a4.png" scene-a4.jpg
  rm -r "$T"
fi
python3 qr.py; node build.js
# trim the page to exactly 210 x 297 mm (the browser rounds it up by a fifth of a millimetre)
python3 - <<'P'
import pymupdf as fitz, os
f = '../sharma-bakers-christmas-A4.pdf'; d = fitz.open(f); p = d[0]; h = p.mediabox.height
p.set_mediabox(fitz.Rect(0, h-297/25.4*72, 210/25.4*72, h)); d.save(f+'.tmp', garbage=3, deflate=True); d.close(); os.replace(f+'.tmp', f)
P
