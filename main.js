const { app, BrowserWindow, Menu, screen } = require("electron");
const path = require("path");

// Allowed scene files — whitelist prevents arbitrary file loading via CLI arg
const ALLOWED_SCENES = new Set([
  "index.html",
  "hypercube.html",
  "blackhole.html",
  "penrose.html",
  "aurora.html",
  "ouroboros.html",
  "waterflow.html",
]);

// Random ports: 55772, 61893, 64355
if (process.platform === "linux") {
  app.commandLine.appendSwitch("enable-transparent-visuals");
  app.commandLine.appendSwitch("disable-gpu-compositing");
  app.commandLine.appendSwitch("no-sandbox");
}

let win;
let ghostMode = false;

// CLI args: npx electron . scene.html [--on-top] [--ghost]
const rawScene = process.argv.find((a) => a.endsWith(".html"));
const scene =
  rawScene && ALLOWED_SCENES.has(path.basename(rawScene))
    ? path.basename(rawScene)
    : "index.html";
const startOnTop = process.argv.includes("--on-top");
const startGhost = process.argv.includes("--ghost");

function createWindow() {
  win = new BrowserWindow({
    width: 500,
    height: 500,
    transparent: true,
    frame: false,
    hasShadow: false,
    skipTaskbar: true,
    alwaysOnTop: startOnTop,
    resizable: false,
    backgroundColor: "#00000000",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile(scene);

  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;
  win.setPosition(width - 520, height - 520);

  win.webContents.on("context-menu", () => {
    const menu = Menu.buildFromTemplate([
      {
        label: ghostMode
          ? "◈ Disable Ghost Mode"
          : "◇ Ghost Mode (click-through)",
        click: toggleGhost,
      },
      {
        label: win.isAlwaysOnTop()
          ? "◈ Disable Always on Top"
          : "◇ Always on Top",
        click: () => win.setAlwaysOnTop(!win.isAlwaysOnTop()),
      },
      { type: "separator" },
      { label: "✕ Quit", click: () => app.quit() },
    ]);
    menu.popup();
  });

  if (startGhost) {
    ghostMode = true;
    win.setIgnoreMouseEvents(true, { forward: true });
  }

  win.on("closed", () => {
    win = null;
  });
}

function toggleGhost() {
  if (!win) return;
  ghostMode = !ghostMode;
  win.setIgnoreMouseEvents(ghostMode, { forward: true });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
