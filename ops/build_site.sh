#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="$ROOT/platform/fa-web"
OUT="$ROOT/site"

cd "$APP"

npm ci
npm run build

# If using static export (adjust depending on your Next config/version):
# npm run export

# Example: if export outputs to "out"
if [ -d "$APP/out" ]; then
  rsync -av --delete "$APP/out/" "$OUT/"
else
  echo "No static export output found (expected $APP/out). Configure export first."
  exit 1
fi
