# Quick Start

Get a generative art widget on your desktop in 4 steps:

```bash
# 1. Clone
git clone https://github.com/sanchez314c/tsubuyaki-art.git
cd tsubuyaki-art

# 2. Install
npm install

# 3. Launch (pick a scene)
npx electron . blackhole.html

# 4. Right-click the widget for options (ghost mode, always-on-top, quit)
```

## Available Scenes

| File             | What it looks like                         |
| ---------------- | ------------------------------------------ |
| `index.html`     | 3D parametric rose (white point cloud)     |
| `hypercube.html` | Rotating 4D tesseract (blue wireframe)     |
| `blackhole.html` | Accretion disk with lensing (orange/white) |
| `penrose.html`   | Impossible staircase with walkers (blue)   |
| `aurora.html`    | Northern lights curtains (green/purple)    |
| `ouroboros.html` | Serpent eating its tail (emerald/jade)     |
| `waterflow.html` | Flowing particles (cyan + gold)            |

## Linux Users

Use `./run-source-linux.sh` or add `--no-sandbox` to the Electron command.
