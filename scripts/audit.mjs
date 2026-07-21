/**
 * Static SEO / integrity audit for the whole site.
 *
 *   node scripts/audit.mjs
 *
 * Checks every .html file for the things that silently break rankings:
 * missing or mis-sized titles and descriptions, canonical mismatches,
 * broken internal links, invalid JSON-LD, duplicate titles, missing
 * social tags, and pages absent from sitemap.xml.
 *
 * Exit code 1 if any ERROR-level problem is found.
 */

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.loomrate.com';

const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

/* ------------------------------------------------------------- discovery --- */

const SKIP_DIRS = new Set(['.git', 'node_modules', 'scripts', 'docs', '.claude', 'favicons', '.iconbuild']);

function htmlFiles(dir = ROOT, out = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) htmlFiles(full, out);
    else if (entry.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = htmlFiles();

/** /rates/foo.html -> /rates/foo ; /index.html -> / ; /blog/index.html -> /blog */
function urlPathFor(file) {
  let p = '/' + relative(ROOT, file).split('\\').join('/');
  if (p.endsWith('/index.html')) p = p.slice(0, -'/index.html'.length) || '/';
  else p = p.replace(/\.html$/, '');
  return p === '' ? '/' : p;
}

/** Resolve an internal href back to a file on disk (mirrors Vercel cleanUrls). */
function resolveInternal(href, fromFile) {
  let path = href.split('#')[0].split('?')[0];
  if (!path) return true;                        // pure anchor
  if (!path.startsWith('/')) {
    path = '/' + relative(ROOT, resolve(dirname(fromFile), path)).split('\\').join('/');
  }
  if (path === '/') return existsSync(join(ROOT, 'index.html'));
  const rel = path.replace(/^\//, '');
  return existsSync(join(ROOT, rel))
    || existsSync(join(ROOT, rel + '.html'))
    || existsSync(join(ROOT, rel, 'index.html'));
}

/* ---------------------------------------------------------------- checks --- */

const titles = new Map();
const descs = new Map();
const pagePaths = [];

for (const file of files) {
  const name = relative(ROOT, file).split('\\').join('/');
  const html = readFileSync(file, 'utf8');
  const urlPath = urlPathFor(file);
  pagePaths.push(urlPath);

  // Markup only - template literals inside <script> are not real links.
  const markup = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const pick = re => (html.match(re) || [])[1]?.trim();

  /* --- title --- */
  const title = pick(/<title>([\s\S]*?)<\/title>/i);
  if (!title) err(name, 'missing <title>');
  else {
    if (title.length < 25) warn(name, `title very short (${title.length} chars)`);
    if (title.length > 65) warn(name, `title ${title.length} chars - will truncate in SERPs: "${title}"`);
    if (titles.has(title)) err(name, `duplicate <title> - also on ${titles.get(title)}`);
    else titles.set(title, name);
  }

  /* --- meta description --- */
  const desc = pick(/<meta\s+name="description"\s+content="([\s\S]*?)"/i);
  if (!desc) err(name, 'missing meta description');
  else {
    if (desc.length < 100) warn(name, `meta description short (${desc.length} chars)`);
    if (desc.length > 165) warn(name, `meta description ${desc.length} chars - will truncate`);
    if (descs.has(desc)) err(name, `duplicate meta description - also on ${descs.get(desc)}`);
    else descs.set(desc, name);
  }

  /* --- canonical --- */
  const canonical = pick(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonical) err(name, 'missing canonical');
  else {
    const expected = urlPath === '/' ? `${SITE}/` : `${SITE}${urlPath}`;
    if (canonical !== expected) err(name, `canonical "${canonical}" != expected "${expected}"`);
  }

  /* --- social parity (og/twitter title must match <title>) --- */
  for (const prop of ['og:title', 'twitter:title']) {
    const v = pick(new RegExp(`<meta\\s+property="${prop}"\\s+content="([\\s\\S]*?)"`, 'i'));
    if (!v) warn(name, `missing ${prop}`);
    else if (title && v !== title) warn(name, `${prop} differs from <title>`);
  }
  if (!/og:image/.test(html)) warn(name, 'missing og:image');

  /* --- viewport / lang --- */
  if (!/<meta\s+name="viewport"/i.test(html)) err(name, 'missing viewport meta');
  if (!/<html[^>]+lang=/i.test(html)) err(name, 'missing <html lang>');

  /* --- headings --- */
  const h1s = markup.match(/<h1[\s>]/gi) || [];
  if (h1s.length === 0) err(name, 'no <h1>');
  else if (h1s.length > 1) warn(name, `${h1s.length} <h1> elements`);

  // The brand suffix belongs in <title>, never in on-page copy.
  const h1Text = (markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]
    ?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (h1Text && /\|\s*Loomrate/i.test(h1Text)) err(name, `<h1> contains the "| Loomrate" title suffix: "${h1Text}"`);
  if (title && /\|\s*Loomrate\s*\|/i.test(title)) err(name, `<title> has a doubled brand suffix: "${title}"`);

  /* --- theme conventions (CLAUDE.md) --- */
  if (!/localStorage\.getItem\('fpa_theme'\)/.test(html)) warn(name, 'no pre-paint theme script - will flash on load');
  if (/<body[^>]+data-theme=/i.test(html)) err(name, 'data-theme hard-coded on <body> (must live on <html>)');
  if (!/assets\/loomrate-enhance\.css/.test(html)) err(name, 'missing shared enhancement stylesheet');

  /* --- JSON-LD --- */
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) warn(name, 'no JSON-LD structured data');
  for (const [, raw] of blocks) {
    try {
      const data = JSON.parse(raw);
      const nodes = data['@graph'] || [data];
      for (const n of nodes) {
        if (!n['@type']) warn(name, 'JSON-LD node without @type');
        if (n['@type'] === 'FAQPage') {
          for (const q of n.mainEntity || []) {
            if (!q.acceptedAnswer?.text) err(name, 'FAQPage question missing acceptedAnswer.text');
          }
        }
      }
    } catch (e) {
      err(name, `invalid JSON-LD: ${e.message}`);
    }
  }

  /* --- internal links --- */
  const seen = new Set();
  for (const [, href] of markup.matchAll(/<a\s[^>]*href="([^"]+)"/gi)) {
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) continue;
    if (seen.has(href)) continue;
    seen.add(href);
    if (!resolveInternal(href, file)) err(name, `broken internal link: ${href}`);
  }

  /* --- images need alt + dimensions --- */
  for (const [tag] of markup.matchAll(/<img\s[^>]*>/gi)) {
    if (!/\salt=/i.test(tag)) warn(name, `<img> without alt: ${tag.slice(0, 70)}`);
  }
}

/* ------------------------------------------------------------- sitemap --- */

const sitemapPath = join(ROOT, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  err('sitemap.xml', 'missing');
} else {
  const xml = readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const locPaths = new Set(locs.map(l => {
    const p = l.replace(SITE, '');
    return p === '' ? '/' : p;
  }));

  for (const p of pagePaths) {
    if (!locPaths.has(p)) err('sitemap.xml', `page not listed: ${p}`);
  }
  for (const p of locPaths) {
    if (!pagePaths.includes(p)) err('sitemap.xml', `lists non-existent page: ${p}`);
  }
  const dupes = locs.filter((l, i) => locs.indexOf(l) !== i);
  if (dupes.length) err('sitemap.xml', `duplicate <loc>: ${[...new Set(dupes)].join(', ')}`);
}

/* -------------------------------------------------------------- report --- */

console.log(`Audited ${files.length} HTML pages.\n`);

if (warns.length) {
  console.log(`WARNINGS (${warns.length})`);
  for (const w of warns) console.log('  ! ' + w);
  console.log('');
}
if (errors.length) {
  console.log(`ERRORS (${errors.length})`);
  for (const e of errors) console.log('  x ' + e);
  console.log('');
  process.exit(1);
}
console.log('No errors.');
