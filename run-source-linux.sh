#!/bin/bash
# run-source-linux.sh — Launch tsubuyaki-art on Linux
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Fix Electron sandbox on Linux
sudo sysctl -w kernel.unprivileged_userns_clone=1 2>/dev/null || true

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "[tsubuyaki] Installing dependencies..."
  npm install
fi

# Ports: 55772 61893 64355
echo "[tsubuyaki] Launching Electron app..."
npx electron . \
  --no-sandbox \
  --enable-transparent-visuals \
  --disable-gpu-compositing \
  "$@"
