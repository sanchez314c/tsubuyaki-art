# Development

## Dev Environment Setup

1. Clone the repo and run `npm install`
2. That's the entire setup. No build step, no config files, no env vars.

## Running

```bash
npx electron .                    # Default scene (rose)
npx electron . blackhole.html     # Specific scene
npx electron . aurora.html --on-top --ghost  # Pinned + click-through
```

## Creating a New Scene

1. Copy any existing `.html` file
2. Keep the HTML boilerplate (transparent body, p5.js CDN link, drag region CSS)
3. Replace the `<script>` contents with your p5.js code
4. Use `clear()` in `draw()`, never `background()`
5. Canvas must be 500x500 to match the window size
6. Test: `npx electron . yourscene.html`
7. Document it in `scenes.md`

## Scene Template

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Scene Name</title>
    <style>
      * {
        margin: 0;
        padding: 0;
      }
      html,
      body {
        background: transparent !important;
        overflow: hidden;
        width: 100vw;
        height: 100vh;
        -webkit-app-region: drag;
      }
      canvas {
        display: block;
        -webkit-app-region: drag;
      }
    </style>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
  </head>
  <body>
    <script>
      let t = 0;
      window.setup = () => createCanvas(500, 500);
      window.draw = () => {
        clear();
        t += 0.01;
        // Your rendering code here
      };
    </script>
  </body>
</html>
```

## Code Style

- Vanilla JavaScript, no TypeScript
- p5.js global mode (setup/draw on window)
- Single-letter variables OK for math-heavy code (t, i, k, e)
- No external dependencies beyond p5.js
