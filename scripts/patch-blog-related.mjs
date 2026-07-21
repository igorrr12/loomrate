/**
 * Adds a "Related" block to the end of each blog post, linking into the
 * /rates cluster and the relevant tools.
 *
 *   node scripts/patch-blog-related.mjs
 *
 * Contextual links from topically-related posts are worth far more than
 * footer links, both for crawl discovery and for readers. Idempotent - 
 * the block is marked and skipped if already present.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MARKER = 'data-related-block';

/** Per-post links, most relevant first. */
const RELATED = {
  'how-much-to-charge-freelance-web-developer.html': {
    lead: 'Benchmarks and tools for developers',
    links: [
      ['/rates/web-developer-hourly-rate', 'Freelance web developer rates (2026)'],
      ['/rates/mobile-app-developer-hourly-rate', 'Mobile app developer rates'],
      ['/rates/ux-designer-hourly-rate', 'UX designer rates'],
      ['/calculator', 'True hourly rate calculator']
    ]
  },
  'how-to-set-your-freelance-day-rate.html': {
    lead: 'Work out your day rate',
    links: [
      ['/day-rate-calculator', 'Day rate ↔ hourly rate converter'],
      ['/rates/management-consultant-hourly-rate', 'Consulting day rates and utilisation'],
      ['/rates', 'Rate benchmarks for 20 professions'],
      ['/calculator', 'True hourly rate calculator']
    ]
  },
  'how-to-raise-freelance-rates-without-losing-clients.html': {
    lead: 'Know what the market pays before you raise',
    links: [
      ['/rates', 'Freelance rate benchmarks by profession'],
      ['/rates/graphic-designer-hourly-rate', 'Graphic designer rates'],
      ['/rates/copywriter-hourly-rate', 'Copywriter rates'],
      ['/calculator', 'True hourly rate calculator']
    ]
  },
  'real-cost-of-scope-creep.html': {
    lead: 'Price the work scope creep actually costs you',
    links: [
      ['/calculator', 'Measure scope creep on a real project'],
      ['/rates/video-editor-hourly-rate', 'Video editing - where revision creep bites hardest'],
      ['/rates/web-designer-hourly-rate', 'Web designer rates'],
      ['/rates', 'All rate benchmarks']
    ]
  },
  'freelance-taxes-how-much-to-set-aside.html': {
    lead: 'Plan the tax side properly',
    links: [
      ['/quarterly-tax-estimator', 'Quarterly estimated tax calculator'],
      ['/methodology', 'How we model tax in the calculators'],
      ['/rates', 'Rate benchmarks by profession'],
      ['/calculator', 'True hourly rate calculator']
    ]
  }
};

let changed = 0;

for (const [file, { lead, links }] of Object.entries(RELATED)) {
  const path = join(ROOT, 'blog', file);
  const html = readFileSync(path, 'utf8');

  if (html.includes(MARKER)) { console.log(`skip ${file} (already present)`); continue; }
  if (!html.includes('</article>')) { console.warn(`skip ${file} (no </article>)`); continue; }

  const items = links
    .map(([href, label]) => `                    <li><a href="${href}">${label}</a></li>`)
    .join('\n');

  const block = `
            <div class="callout" ${MARKER}>
                <p><strong>${lead}</strong></p>
                <ul style="margin: 0.5rem 0 0 1.15rem;">
${items}
                </ul>
            </div>
        </article>`;

  writeFileSync(path, html.replace('        </article>', block), 'utf8');
  console.log(`patched ${file}`);
  changed++;
}

console.log(changed ? `\n${changed} posts updated.` : 'No changes.');
