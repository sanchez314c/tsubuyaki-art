#!/bin/bash
# run-source-mac.sh — Launch tsubuyaki-art on macOS
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [ ! -d "node_modules" ]; then
  echo "[tsubuyaki] Installing dependencies..."
  npm install
fi

echo "[tsubuyaki] Launching Electron app..."
npx electron . "$@"
