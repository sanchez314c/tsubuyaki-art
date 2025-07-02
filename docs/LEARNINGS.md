# Learnings

## Transparency in Electron

- `backgroundColor: '#00000000'` (8-digit hex with alpha) is needed for true transparency.
- The `transparent: true` flag alone isn't enough on all platforms.
- `hasShadow: false` removes the OS window shadow that would appear around the transparent window.
- In the HTML, both `html` and `body` need `background: transparent !important`.

## p5.js in Electron

- You MUST use `clear()` instead of `background()` in `draw()`. `background()` fills with an opaque color and breaks transparency.
- `setup()` and `draw()` must be assigned to `window` (e.g., `window.setup = () => ...`) when using p5.js in global mode inside a module context.
- p5.js loaded from CDN gets cached by Chromium's network cache. First load needs internet, subsequent launches work from cache.

## Ghost Mode

- `setIgnoreMouseEvents(true, { forward: true })` is the correct call. Without `forward: true`, hover CSS effects stop working.
- There's no way to toggle ghost mode back from the window itself since the window can't receive clicks. Users need to kill the process.

## Performance

- 20,000 points per frame runs fine on modern GPUs with p5.js 2D rendering.
- The ouroboros scene (16,000 body + 200 flow + 30 spark particles) is the most complex and still maintains 60fps.
- Curl noise (waterflow scene) is more expensive than simple parametric equations. The flow field calculation dominates.

## Platform Quirks

- Linux requires `--no-sandbox` for Electron.
- `-webkit-app-region: drag` on the canvas makes the entire window draggable, but it also captures right-click for the context menu.
- `skipTaskbar: true` hides the window from the taskbar, which is great for aesthetics but means users can lose track of the window.
