# Installation

## Prerequisites

- Node.js 20+ (`.nvmrc` pins to Node 24)
- npm (comes with Node)
- A desktop environment (the app renders transparent windows)

## Install Steps

```bash
git clone https://github.com/sanchez314c/tsubuyaki-art.git
cd tsubuyaki-art
npm install
```

That's it. The only dependency is Electron.

## Verify Installation

```bash
npx electron . index.html
```

You should see a white point-cloud rose animation floating on your desktop with a transparent background. Right-click it for the context menu.

## Linux Note

On some Linux systems, Electron needs the `--no-sandbox` flag:

```bash
npx electron . index.html --no-sandbox
```

Or use the launch script:

```bash
./run-source-linux.sh
```
