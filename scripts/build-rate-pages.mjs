/**
 * Generates the /rates/* profession pages and the /rates hub from
 * scripts/rates-data.mjs, using the shared shell in scripts/shell.mjs.
 *
 * The site itself stays a plain static site with no build step — this
 * script is a one-off authoring tool and its OUTPUT is committed. Run it
 * only when rates-data.mjs changes:
 *
 *   node scripts/build-rate-pages.mjs
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROFESSIONS, UPDATED } from './rates-data.mjs';
import { SITE, esc, money, longDate, siteNodes, page } from './shell.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ------------------------------------------------------- profession page --- */

function professionPage(p) {
  const url = `${SITE}/rates/${p.slug}-hourly-rate`;
  const title = `Freelance ${p.name} Hourly Rate (2026) | Loomrate`;
  const desc = `What freelance ${p.plural} charge in 2026: hourly bands by experience level, typical project fees, and a free calculator for your income target.`;

  const lo = p.tiers[0].low;
  const hi = p.tiers[p.tiers.length - 1].high;

  const tierRows = p.tiers.map(t => `                        <tr>
                            <td class="tier">${esc(t.label)}</td>
                            <td class="band">$${t.low}&ndash;$${t.high}</td>
                            <td class="note">${esc(t.note)}</td>
                        </tr>`).join('\n');

  const projectRows = p.projects.map(pr => `                        <tr>
                            <td class="tier">${esc(pr.name)}</td>
                            <td class="band">${esc(pr.range)}</td>
                        </tr>`).join('\n');

  const drivers = p.drivers.map(d => `                <div class="driver">
                    <h3>${esc(d.title)}</h3>
                    <p>${esc(d.text)}</p>
                </div>`).join('\n');

  const mistakes = p.mistakes.map(m => `                    <li>${esc(m)}</li>`).join('\n');

  const faqHtml = p.faqs.map(f => `                <div class="faq-item">
                    <h3>${esc(f.q)}</h3>
                    <p>${esc(f.a)}</p>
                </div>`).join('\n');

  const related = p.related.map(slug => {
    const r = PROFESSIONS.find(x => x.slug === slug);
    if (!r) return '';
    return `                <a class="related-card" href="/rates/${r.slug}-hourly-rate">${esc(r.name)}<span>Median ${money(r.median)}/hr</span></a>`;
  }).filter(Boolean).join('\n');

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      ...siteNodes(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `Freelance ${p.name} Hourly Rate (2026)`,
        description: desc,
        inLanguage: 'en-US',
        datePublished: '2026-07-21',
        dateModified: UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@type': 'Occupation', name: `Freelance ${p.name}` },
        publisher: { '@id': `${SITE}/#organization` }
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: p.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: `${p.name} Rate Calculator`,
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        isPartOf: { '@id': `${SITE}/#website` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Freelance Rates', item: `${SITE}/rates` },
          { '@type': 'ListItem', position: 3, name: `${p.name} Rates`, item: url }
        ]
      }
    ]
  };

  const header = `        <header>
            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                <a href="/">Home</a><span aria-hidden="true">/</span>
                <a href="/rates">Freelance Rates</a><span aria-hidden="true">/</span>
                <span aria-current="page">${esc(p.name)}</span>
            </nav>
            <h1>Freelance ${esc(p.name)}<br><span>Hourly Rate in 2026</span></h1>
            <p class="standfirst">What ${esc(p.plural)} actually charge &mdash; by experience level, by project, and what you need to charge to hit your own income target.</p>
            <p class="updated">Last reviewed ${longDate(UPDATED)} &middot; US market</p>
        </header>`;

  const body = `        <p style="font-size:1.02rem;">${esc(p.intro)}</p>

        <h2>Freelance ${esc(p.lower)} rates by experience level</h2>
        <div class="card">
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th scope="col">Experience</th><th scope="col">Hourly band</th><th scope="col">Typical work</th></tr>
                    </thead>
                    <tbody>
${tierRows}
                    </tbody>
                </table>
            </div>
            <p style="margin:1.1rem 0 0;font-size:0.86rem;color:var(--text-muted);">Median across the field: <strong style="color:var(--accent);">${money(p.median)}/hour</strong>. Bands describe what independent ${esc(p.plural)} bill clients in the US market &mdash; not salary equivalents. <a href="/methodology">How these figures are built</a>.</p>
        </div>

        <h2>What you need to charge to hit your income goal</h2>
        <p>Market bands tell you what is normal. They do not tell you what <em>works for you</em> &mdash; that depends on your expenses, your tax rate, and how much of your week is actually billable. Fill in your own numbers:</p>

        <div class="card">
            <div class="calc-grid">
                <div class="input-group">
                    <label for="target">Target take-home income (year)</label>
                    <input type="number" id="target" class="input-control" value="75000" min="0" step="1000" inputmode="numeric">
                </div>
                <div class="input-group">
                    <label for="expenses">Business expenses (year)</label>
                    <input type="number" id="expenses" class="input-control" value="6000" min="0" step="500" inputmode="numeric">
                </div>
                <div class="input-group">
                    <label for="tax">Tax + self-employment rate (%)</label>
                    <input type="number" id="tax" class="input-control" value="27" min="0" max="70" step="1" inputmode="numeric">
                </div>
                <div class="input-group">
                    <label for="weeks">Weeks worked per year</label>
                    <input type="number" id="weeks" class="input-control" value="46" min="1" max="52" step="1" inputmode="numeric">
                </div>
                <div class="input-group">
                    <label for="hours">Hours worked per week</label>
                    <input type="number" id="hours" class="input-control" value="40" min="1" max="90" step="1" inputmode="numeric">
                </div>
                <div class="input-group">
                    <label for="nonbill">Non-billable share of week (%)</label>
                    <input type="number" id="nonbill" class="input-control" value="${p.nonBillablePct}" min="0" max="90" step="1" inputmode="numeric">
                </div>
            </div>

            <div class="result">
                <div class="result-label">Your minimum billable hourly rate</div>
                <div class="result-value" id="out_rate" aria-live="polite">$0</div>
                <div class="result-sub" id="out_sub"></div>
            </div>

            <div class="gauge">
                <div class="gauge-head"><span>Where that sits in the ${esc(p.lower)} market</span></div>
                <div class="gauge-track"><div class="gauge-marker" id="marker" style="left:0%"></div></div>
                <div class="gauge-scale"><span>$${lo}</span><span>$${hi}+</span></div>
                <p class="gauge-verdict" id="verdict"></p>
            </div>

            <p style="margin:1.4rem 0 0;font-size:0.84rem;color:var(--text-muted);">Runs entirely in your browser &mdash; nothing is sent anywhere. For a project-by-project view including platform fees, scope creep, and per-client profitability, use the <a href="/calculator">full rate calculator</a>.</p>
        </div>

        <h2>Typical ${esc(p.lower)} project fees</h2>
        <div class="card">
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th scope="col">Engagement</th><th scope="col">Typical range</th></tr>
                    </thead>
                    <tbody>
${projectRows}
                    </tbody>
                </table>
            </div>
        </div>

        <h2>What actually moves a ${esc(p.lower)}'s rate</h2>
${drivers}

        <h2>Pricing mistakes that cost ${esc(p.plural)} the most</h2>
        <div class="card">
            <ul class="mistakes">
${mistakes}
            </ul>
            <p style="margin:1.25rem 0 0;font-size:0.9rem;">Each of these shows up the same way: a rate that looks fine on paper and a bank balance that disagrees. The <a href="/calculator">project calculator</a> exposes the gap by pricing the unpaid hours alongside the billed ones.</p>
        </div>

        <div class="cta-band">
            <h2>Is your current rate actually working?</h2>
            <p>Put a real project through Loomrate and see your true take-home hourly rate after tax reserves, platform fees, overhead, and the hours you never invoiced.</p>
            <a href="/calculator" class="btn btn-primary">Analyse a project &mdash; free</a>
        </div>

        <h2>Frequently asked questions</h2>
        <div class="card">
${faqHtml}
        </div>

        <h2>Related freelance rates</h2>
        <div class="related-grid">
${related}
        </div>
        <p style="margin-top:1rem;font-size:0.9rem;"><a href="/rates">Browse all ${PROFESSIONS.length} freelance rate guides &rarr;</a></p>

        <p class="method-note">
            <strong>How we built these numbers.</strong> Bands are US-market estimates synthesised from public salary aggregators, marketplace rate data, and published industry pricing surveys, then cross-checked against typical project fees. They describe what independent freelancers bill clients, and they are wide on purpose &mdash; experience, niche, location, and client type move real rates more than any single average suggests. Treat them as a sanity check on your own numbers, not as a quote. Read the full <a href="/methodology">methodology</a>.
        </p>`;

  const script = `        var BANDS = ${JSON.stringify(p.tiers.map(t => ({ label: t.label, low: t.low, high: t.high })))};
        var LO = ${lo}, HI = ${hi};

        function fmt(n) {
            return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);
        }
        function num(id, fallback) {
            var v = parseFloat(document.getElementById(id).value);
            return isFinite(v) ? v : fallback;
        }

        function render() {
            var target = Math.max(0, num('target', 0));
            var expenses = Math.max(0, num('expenses', 0));
            var taxPct = Math.min(90, Math.max(0, num('tax', 0)));
            var weeks = Math.min(52, Math.max(1, num('weeks', 1)));
            var hours = Math.min(90, Math.max(1, num('hours', 1)));
            var nonBill = Math.min(95, Math.max(0, num('nonbill', 0)));

            // Take-home is what survives tax; gross it back up, then add expenses.
            var gross = (target / (1 - taxPct / 100)) + expenses;
            var billableHours = weeks * hours * (1 - nonBill / 100);
            var rate = billableHours > 0 ? gross / billableHours : 0;

            document.getElementById('out_rate').innerText = fmt(rate) + '/hr';
            document.getElementById('out_sub').innerText =
                fmt(gross) + ' of billings a year across ' + Math.round(billableHours).toLocaleString('en-US') +
                ' billable hours (' + Math.round(weeks * hours).toLocaleString('en-US') + ' hours worked, ' + Math.round(nonBill) + '% unbilled).';

            var pct = Math.max(0, Math.min(100, ((rate - LO) / (HI - LO)) * 100));
            document.getElementById('marker').style.left = pct + '%';

            var band = null;
            for (var i = 0; i < BANDS.length; i++) {
                if (rate >= BANDS[i].low && rate <= BANDS[i].high) { band = BANDS[i]; break; }
            }
            var verdict;
            if (rate < LO) {
                verdict = 'That is below the entry band for this field. Either the income target needs more billable hours behind it, or the rate needs to come up \\u2014 the market will support more.';
            } else if (rate > HI) {
                verdict = 'That is above the top of the typical band. It is achievable with a strong niche and proven results, but it will not come from generalist work \\u2014 you would be selling specialisation.';
            } else if (band) {
                verdict = 'That lands in the ' + band.label.split('\\u2014')[0].trim().toLowerCase() + ' band ($' + band.low + '\\u2013$' + band.high + '). If that matches your experience, your target is realistic on these hours.';
            } else {
                verdict = 'That sits between the published bands \\u2014 realistic, but worth checking against your actual experience level above.';
            }
            document.getElementById('verdict').innerText = verdict;
        }

        function init() {
            ['target', 'expenses', 'tax', 'weeks', 'hours', 'nonbill'].forEach(function (id) {
                document.getElementById(id).addEventListener('input', render);
            });
            render();
        }`;

  return page({ url, title, desc, jsonld, header, bodyHtml: body, script });
}

/* -------------------------------------------------------------- hub page --- */

function hubPage() {
  const url = `${SITE}/rates`;
  const title = 'Freelance Rates by Profession (2026 Benchmarks) | Loomrate';
  const desc = `Hourly rate benchmarks for ${PROFESSIONS.length} freelance professions in 2026 — bands by experience, typical project fees, and a calculator that turns your income goal into a rate.`;

  const sorted = [...PROFESSIONS].sort((a, b) => a.name.localeCompare(b.name));

  const rows = sorted.map(p => {
    const lo = p.tiers[1].low, hi = p.tiers[2].high;
    return `                        <tr>
                            <td class="tier"><a href="/rates/${p.slug}-hourly-rate">${esc(p.name)}</a></td>
                            <td class="band">${money(p.median)}/hr</td>
                            <td class="note">$${lo}&ndash;$${hi} mid-to-senior</td>
                        </tr>`;
  }).join('\n');

  const cards = sorted.map(p =>
    `                <a class="related-card" href="/rates/${p.slug}-hourly-rate">${esc(p.name)}<span>Median ${money(p.median)}/hr</span></a>`
  ).join('\n');

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      ...siteNodes(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Freelance Rates by Profession (2026)',
        description: desc,
        inLanguage: 'en-US',
        dateModified: UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` }
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#list`,
        name: 'Freelance hourly rate guides by profession',
        numberOfItems: sorted.length,
        itemListElement: sorted.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `Freelance ${p.name} Hourly Rate`,
          url: `${SITE}/rates/${p.slug}-hourly-rate`
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Freelance Rates', item: url }
        ]
      }
    ]
  };

  const header = `        <header>
            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                <a href="/">Home</a><span aria-hidden="true">/</span>
                <span aria-current="page">Freelance Rates</span>
            </nav>
            <h1>Freelance Rates<br><span>by Profession</span></h1>
            <p class="standfirst">2026 hourly benchmarks for ${PROFESSIONS.length} freelance fields &mdash; bands by experience level, typical project fees, and the pricing decisions that actually move your rate.</p>
            <p class="updated">Last reviewed ${longDate(UPDATED)} &middot; US market</p>
        </header>`;

  const body = `        <p style="font-size:1.02rem;">Every guide below covers the same ground: what the field pays by experience level, what typical projects go for, what separates the top of the band from the bottom, and a calculator that converts your own income goal into the hourly rate you would need to charge. Averages are a starting point &mdash; your expenses, tax rate, and unbillable hours decide whether a rate actually works.</p>

        <h2>Median freelance rates at a glance</h2>
        <div class="card">
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th scope="col">Profession</th><th scope="col">Median</th><th scope="col">Mid-to-senior range</th></tr>
                    </thead>
                    <tbody>
${rows}
                    </tbody>
                </table>
            </div>
            <p style="margin:1.1rem 0 0;font-size:0.86rem;color:var(--text-muted);">US market, independent freelance billing rates. See <a href="/methodology">methodology</a> for how the bands are assembled.</p>
        </div>

        <h2>All rate guides</h2>
        <div class="related-grid">
${cards}
        </div>

        <div class="cta-band">
            <h2>Benchmarks are the easy half</h2>
            <p>Knowing the market rate does not tell you whether a specific project is worth taking. Loomrate prices the whole thing &mdash; tax reserves, platform fees, overhead, and the unpaid hours nobody quotes for.</p>
            <a href="/calculator" class="btn btn-primary">Open the calculator &mdash; free</a>
        </div>

        <h2>Related tools</h2>
        <div class="related-grid">
            <a class="related-card" href="/salary-to-hourly">Salary &rarr; Hourly<span>Convert a salary to a freelance rate</span></a>
            <a class="related-card" href="/day-rate-calculator">Day Rate Converter<span>Hourly &harr; day rate</span></a>
            <a class="related-card" href="/freelance-vs-employee">Freelance vs. Employee<span>True comparison after costs</span></a>
            <a class="related-card" href="/quarterly-tax-estimator">Quarterly Tax Estimator<span>What to set aside</span></a>
        </div>`;

  return page({ url, title, desc, ogType: 'website', jsonld, header, bodyHtml: body });
}

/* ------------------------------------------------------------------ run --- */

mkdirSync(join(ROOT, 'rates'), { recursive: true });

for (const p of PROFESSIONS) {
  writeFileSync(join(ROOT, 'rates', `${p.slug}-hourly-rate.html`), professionPage(p), 'utf8');
}
writeFileSync(join(ROOT, 'rates', 'index.html'), hubPage(), 'utf8');

console.log(`Wrote ${PROFESSIONS.length} profession pages + 1 hub page to /rates`);
