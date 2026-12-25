#!/usr/bin/env bash
# Installs the tools used by Drawing Bro and Super Bro into ~/.bro-tools.
# Safe to run again: finished parts are skipped. Usage: bash .claude/bro/setup.sh
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
T="${BRO_TOOLS:-$HOME/.bro-tools}"
mkdir -p "$T/web" "$T/log"

system_tools() {
  dpkg -s libpango1.0-dev libcairo2-dev pkg-config ffmpeg fd-find shellcheck tesseract-ocr tesseract-ocr-hin jq ripgrep pandoc >/dev/null 2>&1 && return 0
  local pk=(libpango1.0-dev libcairo2-dev pkg-config fd-find shellcheck tesseract-ocr tesseract-ocr-hin)
  command -v ffmpeg >/dev/null || pk+=(ffmpeg)
  command -v jq >/dev/null || pk+=(jq)
  command -v rg >/dev/null || pk+=(ripgrep)
  command -v pandoc >/dev/null || pk+=(pandoc)
  dpkg -s "${pk[@]}" >/dev/null 2>&1 && return 0
  apt-get install -y -q "${pk[@]}" || { apt-get update -q; apt-get install -y -q "${pk[@]}"; }
}
web_tools() {
  cmp -s "$HERE/package-lock.json" "$T/web/.done" && return 0
  cp "$HERE/package.json" "$HERE/package-lock.json" "$T/web/" && cd "$T/web" &&
    PUPPETEER_SKIP_DOWNLOAD=1 PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --no-audit --no-fund &&
    cp package-lock.json .done
}
python_tools() {
  cmp -s "$HERE/requirements.txt" "$T/py/.done" && return 0
  [ -x "$T/py/bin/python" ] || uv venv -q --python 3.13 "$T/py"
  uv pip install -q --python "$T/py/bin/python" -r "$HERE/requirements.txt" && cp "$HERE/requirements.txt" "$T/py/.done"
}
blender() {
  [ -f "$T/blender/.done" ] && return 0
  [ -x "$T/blender/bin/python" ] || uv venv -q --python 3.13 "$T/blender"
  uv pip install -q --python "$T/blender/bin/python" "bpy==5.2.*" && touch "$T/blender/.done"
}
run() { if "$1" >"$T/log/$1.log" 2>&1; then echo "ready   $1"; else echo "FAILED  $1 (see $T/log/$1.log)"; return 1; fi; }

(run system_tools && run python_tools) & a=$!
run web_tools & b=$!
run blender & c=$!
bad=0; for p in $a $b $c; do wait "$p" || bad=1; done
exit $bad
