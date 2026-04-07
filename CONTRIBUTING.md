# Contributing

Thanks for your interest in contributing to tsubuyaki-art.

## What to Contribute

**New scenes** are the most welcome contribution. A scene is a single HTML file that:

- Runs a generative animation using p5.js 1.9.0 (loaded from CDN)
- Uses a transparent canvas (500x500, `background: transparent`)
- Fits the tsubuyaki spirit: compact mathematical equation, no external assets
- Has a title in the `<title>` tag: `つぶやきProcessing — Scene Name`

**Bug fixes** for existing scenes (rendering issues, performance problems, Linux compatibility).

**Electron shell improvements** (new CLI flags, window behavior, accessibility).

## How to Submit

1. Fork the repo
2. Create a branch: `git checkout -b scene/my-scene-name` or `fix/description`
3. Write your scene or fix
4. Test it: `npx electron . your-scene.html`
5. Add an entry to `scenes.md` describing the math
6. Open a PR with a screenshot or description of what it renders

## Scene Requirements

Every scene HTML file must:

- Set `background: transparent !important` on `html, body`
- Set `-webkit-app-region: drag` on `html, body` and `canvas`
- Call `createCanvas(500, 500)` in `setup`
- Call `clear()` each frame (not `background()`) to maintain transparency
- Load p5.js from `https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js`
- Use `window.setup` and `window.draw` (not bare `setup`/`draw`) to avoid global scope issues

## Code Style

- Comments should explain the math, not the JavaScript
- Variable names can be terse (single letters for tight equations)
- No external dependencies beyond p5.js
- Keep the spirit: small, elegant, mathematically interesting

## Performance

Desktop widgets run indefinitely. Keep per-frame work reasonable:

- 10,000 to 20,000 points per frame is fine for a particle scene
- Avoid allocating large arrays inside `draw()`
- Use `noStroke()` and `noFill()` to skip draw calls when not needed

## Questions

Open an issue or reach out via GitHub: [@sanchez314c](https://github.com/sanchez314c)
