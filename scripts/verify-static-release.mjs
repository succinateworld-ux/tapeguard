import {readFile, readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve, join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL('../dist/', import.meta.url));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const manifest = JSON.parse(await readFile(join(root, 'release.json'), 'utf8'));
if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
  throw new Error('The release manifest contains no files.');
}
const expected = new Map();
for (const entry of manifest.files) {
  if (typeof entry.path !== 'string' || entry.path.includes('\\') ||
      !/^[a-f0-9]{64}$/.test(entry.sha256) || expected.has(entry.path)) {
    throw new Error('Invalid or duplicated release manifest entry.');
  }
  const path = resolve(root, entry.path);
  if (!path.startsWith(root.endsWith(sep) ? root : root + sep)) {
    throw new Error(`Release path escapes the publish directory: ${entry.path}`);
  }
  if (digest(await readFile(path)) !== entry.sha256) {
    throw new Error(`Release hash mismatch: ${entry.path}`);
  }
  expected.set(entry.path, entry.sha256);
}
async function inspect(directory) {
  for (const item of await readdir(directory, {withFileTypes: true})) {
    const path = join(directory, item.name);
    if (item.isDirectory()) await inspect(path);
    else {
      const name = relative(root, path).split(sep).join('/');
      if (!item.isFile() || (name !== 'release.json' && !expected.has(name))) {
        throw new Error(`Unpinned deployment file: ${name}`);
      }
    }
  }
}
await inspect(root);
for (const name of ['index.html', 'app.js', 'style.css', 'challenge-reference.json']) {
  if (!expected.has(name)) throw new Error(`Missing required application file: ${name}`);
}
const reference = JSON.parse(await readFile(join(root, 'challenge-reference.json'), 'utf8'));
if (reference.path !== 'app.js' || reference.sha256 !== expected.get('app.js')) {
  throw new Error('The source challenge reference does not match app.js.');
}
console.log(JSON.stringify({
  verified: true,
  files: expected.size,
  sourceSha256: expected.get('app.js'),
  onchainPublished: manifest.onchainPublished === true
}));
