@echo off
:: run-source-windows.bat — Launch tsubuyaki-art on Windows
cd /d "%~dp0"

if not exist "node_modules" (
  echo [tsubuyaki] Installing dependencies...
  npm install
)

echo [tsubuyaki] Launching Electron app...
npx electron . %*
