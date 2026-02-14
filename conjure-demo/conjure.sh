#!/usr/bin/env bash
# conjure.sh — Launch opencode-conjure for the demo project
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BIN="$SCRIPT_DIR/../build/opencode/packages/opencode/dist/opencode-linux-x64/bin/opencode"

if [[ ! -x "$BIN" ]]; then
    echo "Binary not found. Run ../build.sh first."
    exit 1
fi

# Runtime data
export OPENCODE_USAGE_LOG="$SCRIPT_DIR/.opencode/ephemeral/usage.jsonl"
mkdir -p "$SCRIPT_DIR/.opencode/ephemeral"

cd "$SCRIPT_DIR"
exec "$BIN" "$@"
