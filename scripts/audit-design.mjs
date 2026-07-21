/**
 * Design-tell audit — mechanical detector for the "AI slop" signatures.
 *
 *   node scripts/audit-design.mjs
 *
 * Companion to audit.mjs (which covers SEO/integrity). This one only looks
 * for the visual/copy patterns that make a site read as machine-generated.
 * Counts are reported per page so the worst offenders are obvious.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'node_modules', 'scripts', 'docs', '.claude', 'favicons', '.iconbuild']);

function htmlFiles(dir = ROOT, out = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP.has(e)) continue;
    const full = join(dir, e);
    if (statSync(full).isDirectory()) htmlFiles(full, out);
    else if (e.endsWith('.html')) out.push(full);
  }
  return out;
}

/** Visible text only: strip script, style, and all tags. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
}

const totals = {};
const rows = [];

for (const file of htmlFiles()) {
  const name = relative(ROOT, file).split('\\').join('/');
  const html = readFileSync(file, 'utf8');
  const text = visibleText(html);
  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');

  const count = (re, hay = text) => (hay.match(re) || []).length;

  const t = {
    emDash: count(/—/g),
    enDash: count(/–/g),
    middleDot: count(/·/g),
    // Fraunces / Instrument Serif: named AI-default display serifs
    fraunces: count(/Fraunces/gi, html),
    instrumentSerif: count(/Instrument[_ ]Serif/gi, html),
    // gradient-filled heading text
    gradientText: count(/-webkit-text-fill-color:\s*transparent/gi, html),
    // scroll cues
    scrollCue: count(/\bScroll\b(?!bar)/g),
    // eyebrow-ish micro labels in CSS
    uppercaseTracking: count(/text-transform:\s*uppercase[^}]*letter-spacing/gi, html),
    // 3-equal-column grids
    threeEqualCols: count(/grid-template-columns:\s*(1fr\s+1fr\s+1fr|repeat\(3,\s*1fr\))/gi, html),
    // decorative separators in markup
    separatorSpans: count(/class="separator"/g, markup)
  };

  for (const [k, v] of Object.entries(t)) totals[k] = (totals[k] || 0) + v;
  const score = t.emDash + t.enDash + t.gradientText + t.scrollCue + t.threeEqualCols;
  rows.push({ name, ...t, score });
}

rows.sort((a, b) => b.score - a.score || b.emDash - a.emDash);

const pad = (s, n) => String(s).padEnd(n);
const num = (s, n) => String(s).padStart(n);

console.log('DESIGN-TELL AUDIT\n');
console.log(pad('page', 46) + num('em—', 5) + num('en–', 5) + num('·', 4) + num('grad', 6) + num('3col', 6) + num('scrl', 6));
console.log('-'.repeat(78));
for (const r of rows.slice(0, 14)) {
  console.log(pad(r.name, 46) + num(r.emDash, 5) + num(r.enDash, 5) + num(r.middleDot, 4) + num(r.gradientText, 6) + num(r.threeEqualCols, 6) + num(r.scrollCue, 6));
}
if (rows.length > 14) console.log(`... and ${rows.length - 14} more pages`);

console.log('\nSITE TOTALS');
for (const [k, v] of Object.entries(totals)) {
  if (v > 0) console.log(`  ${pad(k, 22)} ${v}`);
}

console.log('\nVERDICT');
const fails = [];
if (totals.emDash + totals.enDash > 0) fails.push(`${totals.emDash + totals.enDash} em/en dashes (skill 9.G: hard ban, zero allowed)`);
if (totals.fraunces > 0) fails.push(`Fraunces display serif on ${rows.filter(r => r.fraunces).length} pages (skill 4.1: banned as default)`);
if (totals.gradientText > 0) fails.push(`${totals.gradientText} gradient-filled headings (skill 9.A: no gradient text on large headers)`);
if (totals.scrollCue > 0) fails.push(`${totals.scrollCue} scroll cues (skill 9.F: banned)`);
if (totals.threeEqualCols > 0) fails.push(`${totals.threeEqualCols} three-equal-column grids (skill 9.C: banned)`);
if (!fails.length) console.log('  clean');
else fails.forEach(f => console.log('  x ' + f));
