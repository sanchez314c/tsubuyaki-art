# Build & Compile

## Build System

There is no build step. The app runs directly from source. All code is vanilla JavaScript and HTML.

## Running from Source

```bash
npm install        # Install Electron
npx electron .     # Launch
```

## Packaging for Distribution

To create a distributable binary, you'd use electron-builder or electron-packager:

```bash
# Not currently configured, but would look like:
npm install --save-dev electron-builder
npx electron-builder --linux
```

## Platform Notes

| Platform | Notes                                                       |
| -------- | ----------------------------------------------------------- |
| Linux    | Use `--no-sandbox` flag or the `run-source-linux.sh` script |
| macOS    | Works out of the box with `npx electron .`                  |
| Windows  | Works out of the box with `npx electron .`                  |

## Output

No compiled output. The app runs directly from the source files. If packaged, Electron bundles everything into a platform-specific binary.
