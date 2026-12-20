# つぶやきProcessing — Desktop Art Widget

Transparent Electron desktop widgets that run living mathematical animations directly on your desktop. Seven scenes rendered as 500x500 frameless windows — drag anywhere, float above other apps, or switch to ghost mode so clicks pass through.

[![Electron](https://img.shields.io/badge/electron-41.5.0-47848F?logo=electron)](https://electronjs.org)
[![p5.js](https://img.shields.io/badge/p5.js-1.11.3-ED225D?logo=p5dotjs)](https://p5js.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## What It Is

Tsubuyaki Processing is a Japanese creative coding tradition: compact mathematical equations that generate elaborate animations. Maximum visual impact from minimum code. This project wraps those equations in an Electron shell so they live on your desktop as floating art pieces.

Each scene is a standalone HTML file. No server. No build step. Run and go.

## Scenes

| File             | Scene           | Description                                                                    |
| ---------------- | --------------- | ------------------------------------------------------------------------------ |
| `index.html`     | Parametric Rose | 20,000-point 3D rose with 9-fold petal symmetry, breathes and rotates          |
| `hypercube.html` | 4D Tesseract    | 16 vertices, 32 edges rotating in 4D with perspective projection               |
| `blackhole.html` | Black Hole      | 18,000-particle accretion disk with Keplerian orbits and gravitational lensing |
| `penrose.html`   | Penrose Steps   | Impossible staircase with 60 eternally climbing walkers                        |
| `aurora.html`    | Aurora Borealis | 5 curtains, 4,000 particles each, Perlin noise shimmer                         |
| `ouroboros.html` | Ouroboros       | Jade serpent devouring its tail, 16,000-point body with scale patterning       |
| `waterflow.html` | Water Flowing   | 2,400 particles in cyan and gold curl noise streams                            |

## Quick Start

```bash
git clone https://github.com/sanchez314c/tsubuyaki-art
cd tsubuyaki-art
npm install
./run-source-linux.sh
```

Or pick a specific scene:

```bash
npx electron . blackhole.html
npx electron . aurora.html --on-top
npx electron . penrose.html --ghost
```

## CLI Flags

| Flag         | Effect                                      |
| ------------ | ------------------------------------------- |
| _(no flags)_ | Opens `index.html` (Parametric Rose)        |
| `scene.html` | Opens the named scene                       |
| `--on-top`   | Window stays above all other apps on launch |
| `--ghost`    | Click-through mode on launch                |

Right-click the widget to toggle Ghost Mode, Always on Top, or Quit.

## Linux Requirement

Electron's sandbox needs unprivileged user namespaces. If the app crashes on startup:

```bash
sudo sysctl -w kernel.unprivileged_userns_clone=1
```

Or use the `run-source-linux.sh` script, which handles this automatically.

## Project Structure

```
tsubuyaki-art/
├── main.js           # Electron main process — window creation, CLI parsing, context menu
├── preload.js        # Preload script (minimal, no node APIs exposed)
├── package.json      # npm config, electron devDependency
├── run-source-linux.sh  # Linux launcher
├── index.html        # Parametric Rose
├── hypercube.html    # 4D Tesseract
├── blackhole.html    # Black Hole
├── penrose.html      # Penrose Steps
├── aurora.html       # Aurora Borealis
├── ouroboros.html    # Ouroboros
├── waterflow.html    # Water Flowing
├── scenes.md         # Scene documentation and equations
└── docs/             # Full documentation
```

## Author

J. Michaels — [@sanchez314c](https://github.com/sanchez314c)
