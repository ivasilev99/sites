#!/usr/bin/env bash
# Renders the site page (cv.html?pdf, scaled to one A4 page) to PDF with headless Chrome.
#   public copy (no phone) -> assets/cv/Velko-Penev-CV.pdf (served by the site)
#   full copy with the phone number -> $1, only when VELKO_PHONE is set:
#   VELKO_PHONE="+359 ..." _build/cv.sh "<full copy path>"
# The phone number is never committed.
set -euo pipefail
WEB="$(cd "$(dirname "$0")/.." && pwd)"
FULL="${1:-$HOME/Downloads/Velko Penev CV.pdf}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
SRC="$WEB/.cv-render.html"
trap 'rm -rf "$PROFILE" "$SRC"' EXIT

render() {
  "$CHROME" --headless=new --disable-gpu --no-first-run --user-data-dir="$PROFILE" \
    --no-pdf-header-footer --virtual-time-budget=6000 \
    --print-to-pdf="$2" "file://$1?pdf" 2>/dev/null
}

render "$WEB/cv.html" "$WEB/assets/cv/Velko-Penev-CV.pdf"
echo "public: $WEB/assets/cv/Velko-Penev-CV.pdf"
if [ -n "${VELKO_PHONE:-}" ]; then
  sed -e "s|class=\"only-full\" hidden|class=\"only-full\"|" -e "s|{{PHONE}}|${VELKO_PHONE}|" "$WEB/cv.html" > "$SRC"
  render "$SRC" "$FULL"; echo "full:   $FULL"
else
  echo "full:   skipped (set VELKO_PHONE)"
fi
