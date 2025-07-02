# TODO

## Planned Features

- [ ] Bundle p5.js locally for offline support
- [ ] Add a tray icon with scene switcher menu (swap scenes without restarting)
- [ ] Add scene parameter controls (speed, color, particle count) via keyboard shortcuts
- [ ] Package with electron-builder for one-click install

## Known Issues

- Ghost mode can't be toggled off without restarting (no input events reach the window)
- Position is hardcoded to bottom-right of primary display
- No multi-monitor awareness (always uses primary display)

## Technical Debt

- p5.js CDN dependency (should be bundled for offline use)
- No package-lock.json in the repo

## Ideas

- [ ] Seasonal scenes (snowfall, cherry blossoms, autumn leaves)
- [ ] Interactive scenes that respond to system events (CPU load, time of day)
- [ ] Wallpaper engine integration
- [ ] Scene transition/crossfade when switching
