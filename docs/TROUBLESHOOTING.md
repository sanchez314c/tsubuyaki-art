# Troubleshooting

## Black/opaque background instead of transparent

**Cause:** Using `background()` instead of `clear()` in the draw loop.
**Fix:** Every scene's `draw()` function must call `clear()` as its first operation. Never use `background()`.

## Window won't launch on Linux

**Error:** `FATAL:credentials_cc.cc - Permission denied`
**Fix:** Run with `--no-sandbox`:

```bash
npx electron . --no-sandbox
```

Or use `run-source-linux.sh` which handles this.

## Blank white window

**Cause:** p5.js failed to load from CDN. Check your internet connection.
**Fix:** Open DevTools (`Ctrl+Shift+I` if menu bar is enabled) and check the console for network errors.

## Can't interact with window after enabling ghost mode

**Expected behavior.** Ghost mode makes the window click-through. You can't right-click it to disable ghost mode.
**Fix:** Kill the process from terminal: `pkill -f electron` or close it from your system's process manager.

## Scene renders but animation is choppy

**Cause:** Scenes with high particle counts (16,000-20,000 points) may lag on older hardware.
**Fix:** Reduce the particle count in the scene's HTML file. Look for constants like `N`, `BODY_PTS`, or `PTS_PER_CURTAIN`.

## Window appears on wrong monitor

The app positions itself on the primary display. If you have multiple monitors, the window always appears on your primary.
**Fix:** Edit `main.js` line 32-35 to use a different display or remove the `setPosition` call to let the OS decide.
