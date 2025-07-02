# Tech Stack

## Runtime

| Technology | Version | Purpose |
|-----------|---------|---------|
| Electron | 40.4.x | Desktop window with transparency support |
| Node.js | 18+ | Electron's runtime |
| p5.js | 1.9.0 | 2D/3D creative coding library (loaded from CDN) |

## Languages

| Language | Usage |
|----------|-------|
| JavaScript | Main process (main.js), preload, all scene files |
| HTML/CSS | Scene containers with transparent background |

## Why These Choices

- **Electron** is the only cross-platform way to get truly transparent, frameless windows with GPU-accelerated canvas rendering.
- **p5.js** provides a clean creative coding API (setup/draw loop, math helpers, noise functions) with minimal boilerplate. It's the standard for generative art.
- **CDN loading** keeps the project tiny (no bundled libraries, one devDependency).
- **No TypeScript, no bundler, no framework** because the code is small (each scene is under 200 lines) and there's nothing to abstract.

## System Requirements

- Any OS that runs Electron (Linux, macOS, Windows)
- GPU with basic WebGL support (all scenes use 2D canvas, not WebGL)
- Internet connection for initial p5.js CDN load (cached after first use)
