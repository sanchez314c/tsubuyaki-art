/**
 * Tests for tsubuyaki-art main.js
 * Uses Node's built-in test runner (Node 20+)
 *
 * Tests the extractable logic: CLI arg parsing, scene whitelist validation,
 * and the structure of the Electron main process configuration.
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');

// --- Whitelist validation (mirrors main.js logic) ---
const ALLOWED_SCENES = new Set([
  'index.html', 'hypercube.html', 'blackhole.html', 'penrose.html',
  'aurora.html', 'ouroboros.html', 'waterflow.html'
]);

function resolveScene(argv) {
  const rawScene = argv.find(a => a.endsWith('.html'));
  return (rawScene && ALLOWED_SCENES.has(path.basename(rawScene)))
    ? path.basename(rawScene)
    : 'index.html';
}

function parseFlags(argv) {
  return {
    onTop: argv.includes('--on-top'),
    ghost: argv.includes('--ghost')
  };
}

// --- Tests ---

describe('Scene whitelist', () => {
  it('allows all 7 known scenes', () => {
    const scenes = ['index.html', 'hypercube.html', 'blackhole.html', 'penrose.html', 'aurora.html', 'ouroboros.html', 'waterflow.html'];
    for (const s of scenes) {
      assert.ok(ALLOWED_SCENES.has(s), `${s} should be in whitelist`);
    }
  });

  it('rejects unknown scenes', () => {
    assert.ok(!ALLOWED_SCENES.has('evil.html'));
    assert.ok(!ALLOWED_SCENES.has('../../etc/passwd'));
  });
});

describe('CLI scene resolution', () => {
  it('returns index.html when no scene arg provided', () => {
    assert.equal(resolveScene(['node', 'electron', '.']), 'index.html');
  });

  it('returns index.html when no HTML arg present', () => {
    assert.equal(resolveScene(['electron', '.', '--on-top']), 'index.html');
  });

  it('resolves valid scene by basename', () => {
    assert.equal(resolveScene(['electron', '.', 'blackhole.html']), 'blackhole.html');
  });

  it('resolves valid scene with full path (strips to basename)', () => {
    assert.equal(resolveScene(['electron', '.', '/tmp/blackhole.html']), 'blackhole.html');
  });

  it('falls back to index.html for unknown scene', () => {
    assert.equal(resolveScene(['electron', '.', 'nonexistent.html']), 'index.html');
  });

  it('falls back to index.html for path traversal attempt', () => {
    assert.equal(resolveScene(['electron', '.', '../../etc/passwd.html']), 'index.html');
  });

  it('falls back for deeply nested traversal', () => {
    assert.equal(resolveScene(['electron', '.', '../../../tmp/evil.html']), 'index.html');
  });

  it('resolves each valid scene correctly', () => {
    const scenes = ['hypercube.html', 'penrose.html', 'aurora.html', 'ouroboros.html', 'waterflow.html'];
    for (const s of scenes) {
      assert.equal(resolveScene(['electron', '.', s]), s);
    }
  });
});

describe('CLI flag parsing', () => {
  it('detects --on-top flag', () => {
    const flags = parseFlags(['electron', '.', '--on-top']);
    assert.equal(flags.onTop, true);
    assert.equal(flags.ghost, false);
  });

  it('detects --ghost flag', () => {
    const flags = parseFlags(['electron', '.', '--ghost']);
    assert.equal(flags.ghost, true);
    assert.equal(flags.onTop, false);
  });

  it('detects both flags together', () => {
    const flags = parseFlags(['electron', '.', 'blackhole.html', '--on-top', '--ghost']);
    assert.equal(flags.onTop, true);
    assert.equal(flags.ghost, true);
  });

  it('no flags returns false for both', () => {
    const flags = parseFlags(['electron', '.', 'blackhole.html']);
    assert.equal(flags.onTop, false);
    assert.equal(flags.ghost, false);
  });
});

describe('main.js structure', () => {
  it('file is valid JavaScript', () => {
    const fs = require('fs');
    const src = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
    // Should not throw if parseable
    new Function('require', src);
  });

  it('contains security-critical patterns', () => {
    const fs = require('fs');
    const src = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
    assert.ok(src.includes('ALLOWED_SCENES'), 'Must have scene whitelist');
    assert.ok(src.includes('path.basename'), 'Must sanitize with path.basename');
    assert.ok(src.includes('contextIsolation'), 'Must enable contextIsolation');
    assert.ok(src.includes('nodeIntegration'), 'Must reference nodeIntegration');
    assert.ok(src.includes('!win'), 'Must null-guard win in toggleGhost');
  });

  it('whitelist in file matches test whitelist', () => {
    const fs = require('fs');
    const src = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
    for (const scene of ALLOWED_SCENES) {
      assert.ok(src.includes(`'${scene}'`), `main.js must list '${scene}' in ALLOWED_SCENES`);
    }
  });
});

describe('HTML scene files', () => {
  it('all 7 scene files exist', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const fp = path.join(dir, scene);
      assert.ok(fs.existsSync(fp), `${scene} must exist`);
    }
  });

  it('all scenes have CSP meta tag', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const src = fs.readFileSync(path.join(dir, scene), 'utf8');
      assert.ok(src.includes('Content-Security-Policy'), `${scene} must have CSP`);
    }
  });

  it('all scenes have SRI integrity on CDN script', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const src = fs.readFileSync(path.join(dir, scene), 'utf8');
      assert.ok(src.includes('integrity="sha512-'), `${scene} must have SRI hash`);
      assert.ok(src.includes('crossorigin="anonymous"'), `${scene} must have crossorigin`);
    }
  });

  it('all scenes load p5.js 1.11.3', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const src = fs.readFileSync(path.join(dir, scene), 'utf8');
      assert.ok(src.includes('p5.js/1.11.3'), `${scene} must reference p5.js 1.11.3`);
    }
  });

  it('all scenes use transparent background', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const src = fs.readFileSync(path.join(dir, scene), 'utf8');
      assert.ok(src.includes('background: transparent'), `${scene} must use transparent background`);
    }
  });

  it('all scenes call clear() not background()', () => {
    const fs = require('fs');
    const dir = path.join(__dirname, '..');
    for (const scene of ALLOWED_SCENES) {
      const src = fs.readFileSync(path.join(dir, scene), 'utf8');
      assert.ok(src.includes('clear()'), `${scene} must use clear() for transparency`);
      // background() with arguments would break transparency
      const bgMatch = src.match(/background\([^)]+\)/g);
      assert.equal(bgMatch, null, `${scene} must not call background() with args`);
    }
  });
});
