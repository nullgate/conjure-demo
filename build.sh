#!/usr/bin/env bash
# build.sh — Clone opencode, apply patches, and compile
#
# Usage: ./build.sh [--clean] [--local /path/to/opencode] [--proxy http://host:port]
#   --clean              Remove build directory and start fresh
#   --local <path>       Clone from local repo instead of GitHub
#   --proxy <url>        Use HTTPS proxy for GitHub clone

set -euo pipefail

UPSTREAM_REPO="https://github.com/anomalyco/opencode.git"
UPSTREAM_TAG="v1.1.65"
BUILD_DIR="./build/opencode"
PATCH_DIR="./patches"
VERSION="1.1.65.conjure"

while [[ $# -gt 0 ]]; do
    case "$1" in
        --clean) rm -rf ./build; shift ;;
        --local) UPSTREAM_REPO="$2"; shift 2 ;;
        --proxy) export https_proxy="$2" http_proxy="$2" HTTPS_PROXY="$2" HTTP_PROXY="$2"; shift 2 ;;
        *) echo "Unknown option: $1"; exit 1 ;;
    esac
done

# 1. Clone upstream
if [[ ! -d "$BUILD_DIR" ]]; then
    echo "Cloning $UPSTREAM_REPO @ $UPSTREAM_TAG ..."
    mkdir -p ./build
    git clone --branch "$UPSTREAM_TAG" "$UPSTREAM_REPO" "$BUILD_DIR"
else
    echo "Build directory exists, skipping clone"
fi

# 2. Apply patches
echo "Applying patches..."
cd "$BUILD_DIR"
git am --abort 2>/dev/null || true
git checkout -f "$UPSTREAM_TAG" 2>/dev/null || git checkout -f HEAD
git checkout -b conjure 2>/dev/null || git checkout conjure

for patch in "../../$PATCH_DIR"/*.patch; do
    echo "  $(basename "$patch")"
    git am "$patch"
done

# Relax bun version requirement to match installed version
BUN_VER="$(bun --version)"
sed -i "s/\"packageManager\": \"bun@[^\"]*\"/\"packageManager\": \"bun@$BUN_VER\"/" package.json

# 3. Install dependencies
echo "Installing dependencies..."
bun install

# 4. Build
echo "Building..."
cd packages/opencode
OPENCODE_VERSION="$VERSION" bun run script/build.ts --single --skip-install

# 5. Report
BIN="dist/opencode-linux-x64/bin/opencode"
if [[ ! -f "$BIN" ]]; then
    echo "ERROR: binary not found at $BIN"
    exit 1
fi

echo ""
echo "=== Build complete ==="
echo "Binary: build/opencode/packages/opencode/$BIN"
"$BIN" --version
