# Tsubuyaki Art - AI Assistant Context

## What This Is

A transparent desktop generative art app built with Electron and p5.js. Each scene is a standalone HTML file rendered as a frameless, transparent widget that floats on the desktop. The name comes from the Japanese concept of "tsubuyaki processing" (tweet-length code art).

## Tech Stack

- **Runtime:** Electron 40.x
- **Rendering:** p5.js 1.9.0 (loaded from CDN)
- **Language:** JavaScript (vanilla, no build step)

## Project Structure

```
main.js           - Electron main process, window creation, context menu
preload.js        - Minimal preload (no APIs exposed)
index.html         - Default scene: Parametric Rose (20k point cloud)
hypercube.html     - 4D Tesseract with dual rotation
blackhole.html     - Accretion disk with gravitational lensing
penrose.html       - Impossible staircase with walker particles
aurora.html        - Northern lights curtain simulation
ouroboros.html     - Eternal serpent consuming its tail
waterflow.html     - Dual-stream curl noise flow field
scenes.md          - Gallery documentation for all scenes
run-source-linux.sh - Launch script
```

## Key Architecture Decisions

- Each scene is self-contained in a single HTML file with inline p5.js code
- Window is transparent, frameless, 500x500, positioned bottom-right
- Context menu (right-click) toggles ghost mode and always-on-top
- CLI args: `npx electron . [scene].html [--on-top] [--ghost]`
- No IPC needed since scenes are purely visual with no data flow

## Build/Run Commands

```bash
npm install           # Install Electron
npx electron .        # Launch default scene (rose)
npx electron . blackhole.html --on-top   # Specific scene, pinned
./run-source-linux.sh # Shortcut launcher
```

## Things to Watch Out For

- p5.js is loaded from CDN, not bundled. Offline mode won't work without bundling it.
- All scenes use `clear()` each frame for transparency. Using `background()` breaks transparency.
- The `-webkit-app-region: drag` CSS makes the entire canvas draggable.
- Ghost mode uses `setIgnoreMouseEvents(true, { forward: true })`. The `forward: true` is needed so hover events still work.
