/**
 * Normalises the <div class="footer-links"> block on the hand-written pages
 * so every page links to the /rates hub, /methodology and /about.
 *
 *   node scripts/patch-footers.mjs
 *
 * There is no shared include in this project (see CLAUDE.md), so the footer
 * is duplicated across ~18 pages. Patching it by script keeps the copies in
 * sync instead of drifting.
 *
 * Idempotent: running it twice changes nothing. Preserves the Terms/Privacy
 * modal links where they exist, and re-points the old "About" modal link at
 * the real /about page.
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'scripts', 'docs', '.claude', 'favicons', '.iconbuild', 'rates']);
const SKIP_FILES = new Set(['about.html', 'methodology.html']);   // generated, already canonical

function htmlFiles(dir = ROOT, out = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) htmlFiles(full, out);
    else if (entry.endsWith('.html') && !SKIP_FILES.has(entry)) out.push(full);
  }
  return out;
}

/** Links every page should carry, in order. Modal links are appended after. */
const CANONICAL = [
  ['/', 'Home'],
  ['/calculator', 'Calculator'],
  ['/rates', 'Rates'],
  ['/tools', 'Tools'],
  ['/blog', 'Blog'],
  ['/faq', 'FAQ'],
  ['/glossary', 'Glossary'],
  ['/methodology', 'Methodology'],
  ['/about', 'About']
];

let changed = 0;

for (const file of htmlFiles()) {
  const name = relative(ROOT, file).split('\\').join('/');
  const html = readFileSync(file, 'utf8');

  const m = html.match(/(<div class="footer-links">)([\s\S]*?)(<\/div>)/);
  if (!m) continue;

  const [full, open, inner, close] = m;

  // Keep any modal-driven links (Terms / Privacy) exactly as they are, but
  // drop the old About modal — there is a real /about page now.
  const modalLinks = [...inner.matchAll(/<a href="#[^"]*"[^>]*onclick="showModal\([^)]*\)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter(([, label]) => !/about/i.test(label.trim()))
    .map(([tag]) => tag);

  // Indentation + separator style are inferred from the existing block so the
  // patched footer matches each page's formatting.
  const indent = (inner.match(/\n(\s+)</) || [, '                    '])[1];
  const inlineStyle = /<\/a><span class="separator">/.test(inner);
  const SEP = '<span class="separator">&middot;</span>';

  const parts = [
    ...CANONICAL.map(([href, label]) => `<a href="${href}">${label}</a>`),
    ...modalLinks
  ];

  let rebuilt;
  if (inlineStyle) {
    rebuilt = '\n' + parts
      .map((a, i) => indent + a + (i < parts.length - 1 ? SEP : ''))
      .join('\n') + '\n' + indent.slice(0, -4);
  } else {
    const withSeps = [];
    parts.forEach((a, i) => {
      withSeps.push(indent + a);
      if (i < parts.length - 1) withSeps.push(indent + SEP);
    });
    rebuilt = '\n' + withSeps.join('\n') + '\n' + indent.slice(0, -4);
  }

  const next = html.replace(full, open + rebuilt + close);
  if (next !== html) {
    writeFileSync(file, next, 'utf8');
    console.log(`patched ${name}`);
    changed++;
  }
}

console.log(changed ? `\n${changed} footers updated.` : 'All footers already canonical.');
