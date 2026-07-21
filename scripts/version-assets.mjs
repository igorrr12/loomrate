/**
 * Content-hash cache busting for the shared asset layer.
 *
 *   node scripts/version-assets.mjs
 *
 * The shared CSS/JS have no hash in their filenames, so any Cache-Control
 * longer than a few minutes serves returning visitors a stale stylesheet
 * after a deploy. Stamping ?v=<content-hash> on every reference means the
 * URL changes exactly when the file changes: visitors always get the current
 * asset, and unchanged assets stay cached.
 *
 * Run last, after the page generators. Idempotent.
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'node_modules', 'scripts', 'docs', '.claude', 'favicons', '.iconbuild']);

const ASSETS = [
  'assets/loomrate-enhance.css',
  'assets/loomrate-enhance.js',
  'assets/loomrate-home.css',
  'assets/loomrate-home.js'
];

const hashes = {};
for (const a of ASSETS) {
  const p = join(ROOT, a);
  if (!existsSync(p)) { console.warn(`warning: ${a} missing`); continue; }
  hashes[a] = createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 8);
}

function htmlFiles(dir = ROOT, out = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP.has(e)) continue;
    const full = join(dir, e);
    if (statSync(full).isDirectory()) htmlFiles(full, out);
    else if (e.endsWith('.html')) out.push(full);
  }
  return out;
}

let changed = 0;
for (const file of htmlFiles()) {
  const before = readFileSync(file, 'utf8');
  let s = before;
  for (const [asset, hash] of Object.entries(hashes)) {
    // Match the path with or without an existing ?v= stamp.
    const re = new RegExp(`/${asset.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}(\\?v=[a-f0-9]+)?`, 'g');
    s = s.replace(re, `/${asset}?v=${hash}`);
  }
  if (s !== before) { writeFileSync(file, s, 'utf8'); changed++; }
}

console.log('asset hashes:');
for (const [a, h] of Object.entries(hashes)) console.log(`  ${a}  ${h}`);
console.log(`stamped ${changed} pages`);
