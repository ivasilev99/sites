#!/usr/bin/env bash
# Renders _build/cv.html to PDF with headless Chrome.
#   public copy (no phone) -> assets/cv/Velko-Penev-CV.pdf (served by the site)
#   full copy (with phone) -> $1, default ~/Downloads/Velko Penev CV.pdf
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
WEB="$(dirname "$HERE")"
FULL="${1:-$HOME/Downloads/Velko Penev CV.pdf}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

# The phone number is never committed: pass it in VELKO_PHONE for the full copy.
#   VELKO_PHONE="+359 ..." _build/cv.sh "<full copy path>"
render() {
  "$CHROME" --headless=new --disable-gpu --no-first-run --user-data-dir="$PROFILE" \
    --no-pdf-header-footer --virtual-time-budget=3000 \
    --print-to-pdf="$2" "file://$SRC$1" 2>/dev/null
}

# Render from a temp copy beside the original's assets; the phone is filled in only there.
SRC="$HERE/.cv-render.html"
trap 'rm -rf "$PROFILE" "$SRC"' EXIT
sed "s|{{PHONE}}|${VELKO_PHONE:-}|" "$HERE/cv.html" > "$SRC"

render "?public" "$WEB/assets/cv/Velko-Penev-CV.pdf"
if [ -n "${VELKO_PHONE:-}" ]; then render "" "$FULL"; echo "full:   $FULL"; else echo "full:   skipped (set VELKO_PHONE)"; fi
echo "public: $WEB/assets/cv/Velko-Penev-CV.pdf"
