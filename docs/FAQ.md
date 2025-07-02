# FAQ

## How do I switch between scenes?

Close the app and relaunch with a different scene file:

```bash
npx electron . blackhole.html
```

There's no in-app scene switcher. Each scene runs as its own instance.

## Can I run multiple scenes at once?

Yes. Launch multiple instances in separate terminals:

```bash
npx electron . aurora.html --on-top &
npx electron . ouroboros.html --on-top &
```

## How do I make the window click-through?

Either launch with `--ghost` or right-click and select "Ghost Mode". To undo ghost mode, you'll need to quit and relaunch (since you can't click the window to right-click it).

## Why does the window appear at the bottom-right?

The code positions it at `width - 520, height - 520` from the primary display's work area. Edit `main.js` line 35 to change the position.

## Can I change the window size?

The window is hardcoded to 500x500 in `main.js`, and all scenes create a 500x500 canvas. To change it, update both the window size in `main.js` and the `createCanvas()` call in the scene HTML.

## Does it work offline?

Not by default. p5.js loads from CDN. To work offline, download p5.min.js locally and change the `<script src>` in each HTML file.

## Why is there no taskbar icon?

The `skipTaskbar: true` setting hides it. This is intentional since the widget is meant to be unobtrusive desktop decoration. Remove this line from `main.js` if you want a taskbar entry.
