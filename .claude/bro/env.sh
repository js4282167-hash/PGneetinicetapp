# shellcheck shell=bash
# Load first: source .claude/bro/env.sh
export BRO="${BRO_TOOLS:-$HOME/.bro-tools}"
export PATH="$BRO/web/node_modules/.bin:$BRO/py/bin:$PATH"
NODE_PATH="$BRO/web/node_modules:$(npm root -g)"; export NODE_PATH
export CHROME="${CHROME:-/opt/pw-browsers/chromium}"
[ -x "$CHROME" ] || CHROME="$(command -v google-chrome || command -v chromium)"
export CHROME_PATH="$CHROME" PUPPETEER_EXECUTABLE_PATH="$CHROME" HYPERFRAMES_BROWSER_PATH="$CHROME"
export BPY="$BRO/blender/bin/python"   # Blender: $BPY scene.py
export HYPERFRAMES_TELEMETRY_DISABLED=1 ASTRO_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1
