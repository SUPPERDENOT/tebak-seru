const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

function localPath(url) {
  if (/^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith('data:') || url.startsWith('#')) return null;
  return decodeURIComponent(url.split(/[?#]/, 1)[0]);
}

test('semua referensi script dan stylesheet lokal di index.html tersedia', () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  for (const ref of refs.map(localPath).filter(Boolean)) {
    assert.ok(fs.existsSync(path.join(root, ref)), `Referensi tidak ditemukan: ${ref}`);
  }
});

test('PeerJS memakai URL CDN absolut', () => {
  assert.match(html, /<script\s+src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/peerjs\/1\.5\.4\/peerjs\.min\.js"><\/script>/);
});

test('semua file dalam precache service worker tersedia', () => {
  const match = sw.match(/const\s+C\s*=\s*['"][^'"]+['"]\s*,\s*F\s*=\s*(\[[\s\S]*?\])/);
  assert.ok(match, 'Daftar precache F tidak ditemukan di sw.js');
  const files = Function(`return ${match[1]}`)();
  assert.ok(Array.isArray(files) && files.length > 0, 'Daftar precache kosong');
  for (const file of files) {
    const ref = localPath(file);
    if (ref) assert.ok(fs.existsSync(path.join(root, ref)), `File precache tidak ditemukan: ${file}`);
  }
});
