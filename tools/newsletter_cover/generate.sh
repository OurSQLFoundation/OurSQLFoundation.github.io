#!/usr/bin/env bash
# Render an OurSQL Newsletter cover (1732×908 PNG), same canvas as the Digest covers.
#
# Usage:
#   tools/newsletter_cover/generate.sh <Month> <Year> [issue] [output.png]
# Example:
#   tools/newsletter_cover/generate.sh November 2026 3 content/blog/newsletter-03-november-2026/cover.png
#
# Needs Google Chrome and network access (Inter is loaded from Google Fonts).
set -euo pipefail

MONTH="${1:?month, e.g. December}"
YEAR="${2:?year, e.g. 2026}"
ISSUE="${3:-}"
OUT="${4:-newsletter-cover-$(echo "$MONTH" | tr '[:upper:]' '[:lower:]')-$YEAR.png}"

DIR="$(cd "$(dirname "$0")" && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

URL="file://$DIR/template.html?month=$MONTH&year=$YEAR"
[ -n "$ISSUE" ] && URL="$URL&issue=$ISSUE"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=866,454 \
  --virtual-time-budget=5000 --allow-file-access-from-files \
  --user-data-dir="$TMP/profile" \
  --screenshot="$TMP/cover.png" "$URL" >/dev/null 2>&1

mkdir -p "$(dirname "$OUT")"
mv "$TMP/cover.png" "$OUT"
echo "Wrote $OUT"
