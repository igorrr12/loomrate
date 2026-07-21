/**
 * Mechanical de-slop pass: removes the AI-design tells that are countable.
 *
 *   node scripts/deslop.mjs
 *
 * Runs over BOTH the committed .html and the generator sources in scripts/,
 * because fixing only the output means the next `node scripts/build-*.mjs`
 * puts every tell straight back.
 *
 * What it fixes:
 *   1. Em/en dashes  -> regular hyphens. The em-dash is the single most
 *      recognisable LLM writing signature.
 *   2. Fraunces      -> Manrope. Fraunces is one of the two display serifs
 *      that AI design output reaches for by default.
 *   3. Gradient-filled heading text -> solid colour.
 *
 * Idempotent: safe to re-run, converges after one pass.
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'node_modules', 'docs', '.claude', 'favicons', '.iconbuild']);

function targets(dir = ROOT, out = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP.has(e)) continue;
    const full = join(dir, e);
    if (statSync(full).isDirectory()) targets(full, out);
    else if (/\.(html|css|mjs)$/.test(e) && !/deslop|audit-design/.test(e)) out.push(full);
  }
  return out;
}

/* One family, many weights. DM Sans and Manrope are both geometric sans:
   pairing them gives no contrast axis, just two fonts doing one job. Manrope
   carries display and body here, which also drops a whole font request. */
const FONT_LINK = [
  [/&family=Fraunces:[^&"'>\s]*/g, ''],
  [/family=Fraunces:[^&"'>\s]*&/g, ''],
  [/family=DM\+Sans:[^&"'>\s]*/g, 'family=Manrope:wght@400;500;600;700;800'],
  [/&family=Manrope:wght@600;700;800/g, '']
];

const FONT_FAMILY = [
  [/font-family:\s*'Fraunces'[^;}]*/g, "font-family: 'Manrope', system-ui, sans-serif"],
  [/font-family:\s*Fraunces[^;}]*/g, "font-family: 'Manrope', system-ui, sans-serif"],
  [/font-family:\s*'DM Sans'[^;}]*/g, "font-family: 'Manrope', system-ui, sans-serif"],
  [/'Manrope',\s*'DM Sans',\s*system-ui/g, "'Manrope', system-ui"]
];

/* Side-stripe accents are an absolute ban: a thick coloured left border is
   never the intentional choice. Where a background tint already carries the
   emphasis, drop the stripe; where the colour is semantic, make it a full
   border instead. */
const SIDE_STRIPES = [
  [/\s*border-left:\s*[2-9]px solid var\(--(?:gold|border)\);?/g, ''],
  [/border-left:\s*[2-9]px solid var\(--(rose|mint|accent)\)/g, 'border: 1px solid var(--$1)'],
  [/\s*border-left:\s*[2-9]px solid transparent;?/g, '']
];

const DASHES = [
  // Numeric / range en-dashes tighten to a plain hyphen.
  [/&ndash;/g, '-'],
  [/–/g, '-'],
  // Em-dashes become a spaced hyphen, which the skill explicitly permits.
  [/[ \t]*&mdash;[ \t]*/g, ' - '],
  [/[ \t]*—[ \t]*/g, ' - ']
];

let filesChanged = 0;
const tally = { dashes: 0, fonts: 0, gradients: 0, stripes: 0 };

for (const file of targets()) {
  const name = relative(ROOT, file).split('\\').join('/');
  const before = readFileSync(file, 'utf8');
  let s = before;

  for (const [re, to] of DASHES) {
    const hits = (s.match(re) || []).length;
    if (hits) { tally.dashes += hits; s = s.replace(re, to); }
  }
  for (const [re, to] of [...FONT_LINK, ...FONT_FAMILY]) {
    const hits = (s.match(re) || []).length;
    if (hits) { tally.fonts += hits; s = s.replace(re, to); }
  }
  for (const [re, to] of SIDE_STRIPES) {
    const hits = (s.match(re) || []).length;
    if (hits) { tally.stripes += hits; s = s.replace(re, to); }
  }

  // Gradient-filled display headings -> solid text colour.
  const gradBlock = /\.explainer-title,\s*\n\.section-title \{[\s\S]*?\}/;
  if (gradBlock.test(s)) {
    tally.gradients++;
    s = s.replace(gradBlock, `.explainer-title,\n.section-title {\n    color: var(--text);\n}`);
  }

  // Per-page accent spans in <h1>: these were already overridden by the
  // shared layer, so the gradient never rendered. Remove the dead rule.
  const spanGrad = /header h1 span \{[^}]*-webkit-text-fill-color:\s*transparent;?[^}]*\}/g;
  const spanHits = (s.match(spanGrad) || []).length;
  if (spanHits) {
    tally.gradients += spanHits;
    s = s.replace(spanGrad, 'header h1 span { color: var(--accent); }');
  }

  // Collapse any double spaces the dash rewrite introduced, in markup text only.
  s = s.replace(/([a-z,.)])  +-  +([A-Za-z])/g, '$1 - $2');

  if (s !== before) { writeFileSync(file, s, 'utf8'); filesChanged++; console.log('  ' + name); }
}

console.log(`\nde-slop: ${filesChanged} files changed`);
console.log(`  dash replacements   ${tally.dashes}`);
console.log(`  font replacements   ${tally.fonts}`);
console.log(`  gradient headings   ${tally.gradients}`);
console.log(`  side stripes        ${tally.stripes}`);
