#!/usr/bin/env bash
# Build the static game bundle and serve it in the foreground for the preview tunnel.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT
export PROJECT_DIR

WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"

timed() {
  /usr/bin/time -p "$@"
}

timed mkdir -p "$WEB_DIR"

# Reinstall only when dependencies are missing or the manifest changed.
if [[ ! -x node_modules/.bin/vite ]] || [[ package.json -nt node_modules/.package-lock.json ]]; then
  if [[ -f package-lock.json ]]; then
    timed npm ci --no-audit --no-fund
  else
    timed npm install --no-audit --no-fund
  fi
fi

timed npm run build

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "[start] build did not produce $DIST_DIR/index.html" >&2
  exit 1
fi

# Publish the absolute built output location for the deployment controller.
timed node -e '
  const fs = require("node:fs");
  const path = require("node:path");
  const project = process.cwd();
  const directory = path.join(project, "dist");
  fs.writeFileSync(process.argv[1], JSON.stringify({ project, directory }) + "\n");
' "$WEB_DIR/deployment-output.json"

echo "[start] serving $DIST_DIR on http://0.0.0.0:$PORT"
exec /usr/bin/time -p node node_modules/vite/bin/vite.js preview \
  --host 0.0.0.0 \
  --port "$PORT" \
  --strictPort
