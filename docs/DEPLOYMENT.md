# Deployment

## Distribution

This is a desktop application. Distribution options:

1. **Source** - Clone and `npm install`. Simplest for developers.
2. **Packaged binary** - Use electron-builder to create platform installers (not currently configured).
3. **GitHub Releases** - Attach packaged binaries to GitHub releases.

## Release Process

1. Update version in `package.json`
2. Update `CHANGELOG.md` with changes
3. Tag the release: `git tag v1.x.x`
4. Push: `git push origin main --tags`
5. Create GitHub release from the tag

## No Server Component

This app runs entirely on the user's desktop. There's no server deployment, no database, no API to host.
