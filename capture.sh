#!/usr/bin/env bash
# Capture desktop and mobile evidence of the running preview.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

: "${CAPTURE_URL:?Set CAPTURE_URL to the preview URL to capture.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory.}"
export CAPTURE_URL CAPTURE_DIR

timed() {
  /usr/bin/time -p "$@"
}

# Evidence must never land in the source tree.
resolved_capture_dir="$(timed realpath -m "$CAPTURE_DIR")"
case "$resolved_capture_dir/" in
  "$PROJECT_DIR"/*)
    echo "[capture] refusing to write evidence inside the project: $resolved_capture_dir" >&2
    exit 1
    ;;
esac

timed mkdir -p "$CAPTURE_DIR"
timed node "$PROJECT_DIR/scripts/capture-views.mjs"
