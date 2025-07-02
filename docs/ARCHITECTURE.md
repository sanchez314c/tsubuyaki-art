# Architecture

## System Overview

```
Electron Main Process (main.js)
    |
    ├── Creates BrowserWindow (transparent, frameless, 500x500)
    ├── Loads scene HTML file
    ├── Handles context menu (ghost mode, always-on-top)
    └── Manages CLI args (--on-top, --ghost)

Scene HTML Files (*.html)
    |
    ├── Load p5.js from CDN
    ├── Define setup() and draw() functions
    ├── Use clear() each frame for transparency
    └── Self-contained, no inter-scene communication

Preload Script (preload.js)
    └── Empty. No Node APIs exposed to renderer.
```

## Component Relationships

- `main.js` is the only Node.js code. It creates the window and loads whichever scene HTML the user specifies.
- Each `*.html` file is a complete p5.js sketch. They share no state, no imports, no communication.
- The preload script exists for Electron's security model but exposes nothing.

## Data Flow

There is no data flow. Each scene is a pure render loop:

1. `setup()` creates a 500x500 canvas
2. `draw()` calls `clear()` then renders the current frame
3. Time variable `t` increments each frame for animation

## Design Decisions

- **One file per scene** keeps things simple. No bundler, no imports, no build step.
- **CDN-loaded p5.js** avoids bundling a library. Tradeoff: requires internet on first load (browser caches it after).
- **Transparent frameless window** makes the art float directly on the desktop with no chrome.
- **Context menu instead of UI** keeps the window purely visual. Right-click for controls.
