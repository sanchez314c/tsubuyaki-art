# Workflow

## Development Workflow

1. Create or modify a scene HTML file
2. Launch it: `npx electron . yourscene.html`
3. Iterate on the math/visuals
4. Test transparency on your actual desktop background
5. Test ghost mode and always-on-top
6. Document the scene in `scenes.md`
7. Commit

## Branching Strategy

- `main` is the stable branch
- Feature branches for new scenes: `scene/scene-name`
- Direct commits to main are fine for small tweaks

## Release Cycle

No formal release cycle. This is a personal art project. New scenes get added when inspiration strikes.

## CI/CD

None configured. The project has no build step and no tests (it's visual art, you test it by looking at it).
