# API Reference

## CLI Arguments

The app accepts arguments when launched via Electron:

```bash
npx electron . [scene.html] [--on-top] [--ghost]
```

| Argument     | Type       | Default      | Description                         |
| ------------ | ---------- | ------------ | ----------------------------------- |
| `scene.html` | positional | `index.html` | Which HTML scene file to load       |
| `--on-top`   | flag       | off          | Start with always-on-top enabled    |
| `--ghost`    | flag       | off          | Start in ghost mode (click-through) |

## Context Menu

Right-click the window to access:

| Action        | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| Ghost Mode    | Toggle click-through. Window becomes invisible to mouse events. |
| Always on Top | Toggle window pinning above all other windows.                  |
| Quit          | Close the application.                                          |

## Electron Window Configuration

```javascript
{
  width: 500, height: 500,
  transparent: true,
  frame: false,
  hasShadow: false,
  skipTaskbar: true,
  resizable: false,
  backgroundColor: '#00000000',
  webPreferences: {
    nodeIntegration: false,
    contextIsolation: true
  }
}
```

## p5.js Scene Interface

Every scene must implement two global functions:

- `window.setup()` - Called once. Must call `createCanvas(500, 500)`.
- `window.draw()` - Called every frame. Must call `clear()` first for transparency.
