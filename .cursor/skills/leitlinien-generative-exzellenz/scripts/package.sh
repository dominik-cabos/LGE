#!/bin/sh
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"
library="$(basename "$root")"
zip_path="$HOME/Downloads/$library-$(date +%Y-%m-%d-%H%M).zip"

node "$root/scripts/validate.mjs"

rm -f "$zip_path"
cd "$(dirname "$root")"
zip -rqX "$zip_path" "$library" -x '*.DS_Store'

echo "$zip_path"
