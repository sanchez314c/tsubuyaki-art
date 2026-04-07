# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.0.x   | Yes       |

## Reporting a Vulnerability

If you find a security issue, please email the maintainer directly rather than opening a public issue.

**Contact:** [GitHub Security Advisory](https://github.com/sanchez314c/tsubuyaki-art/security/advisories/new)

## Security Considerations

- The Electron window runs with `contextIsolation: true` and `nodeIntegration: false`. The preload script exposes zero Node APIs to the renderer.
- Each scene loads p5.js from the CloudFlare CDN (`cdnjs.cloudflare.com`). This is the only external resource loaded.
- The app uses transparent, frameless windows with no network communication beyond the CDN script tag.
- Ghost mode (`setIgnoreMouseEvents`) is a display feature only and does not affect security boundaries.
- No user data is collected, stored, or transmitted.
