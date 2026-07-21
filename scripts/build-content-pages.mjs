/**
 * Generates /methodology and /about from the shared shell.
 *
 *   node scripts/build-content-pages.mjs
 *
 * These are trust pages: they explain where the rate figures come from and
 * who publishes them. Google weighs both heavily for money-adjacent advice,
 * and every /rates/* page links to them.
 */

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, esc, longDate, page, siteNodes } from './shell.mjs';
import { PROFESSIONS, UPDATED } from './rates-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------------------------------------------------------- methodology --- */

function methodology() {
  const url = `${SITE}/methodology`;
  const title = 'How Loomrate Calculates Freelance Rates | Loomrate';
  const desc = 'The formulas behind every Loomrate calculator, where our 2026 rate benchmarks come from, and the limitations you should know before using them.';

  const faqs = [
    {
      q: 'How do you calculate a true freelance hourly rate?',
      a: 'Divide the gross billings you need by the hours you can actually bill. Gross billings are your take-home target grossed up for tax, plus business expenses. Billable hours are total hours worked minus the unpaid share — admin, sales, revisions. Skipping either adjustment is what makes most published rate advice too low.'
    },
    {
      q: 'Where do Loomrate rate benchmarks come from?',
      a: 'They are synthesised from public salary aggregators, marketplace and agency rate cards, and published industry pricing surveys, cross-checked against typical project fees for each field. They are presented as wide bands rather than single averages because experience, niche, location, and client type move real rates more than any average conveys.'
    },
    {
      q: 'Are the rate figures US-specific?',
      a: 'Yes. All bands describe the US market in 2026 and assume a freelancer billing clients directly. Rates in other markets differ substantially, and platform work through marketplaces typically clears below these bands after commission.'
    },
    {
      q: 'What tax rate should I use in the calculator?',
      a: 'Use your combined effective rate — federal, state, and self-employment tax — not your marginal bracket. Many US freelancers land somewhere around 25–30% once the self-employment component and the deduction for half of it are included, but this varies widely and is not tax advice. Check with an accountant for your situation.'
    },
    {
      q: 'Why does the calculator ask for non-billable hours?',
      a: 'Because it is the single biggest reason a rate that looks adequate is not. Proposals, invoicing, client email, marketing, and unpaid revisions typically consume 25–45% of a freelance week. A rate calculated against 40 billable hours when only 26 are billable is understated by more than half.'
    }
  ];

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      ...siteNodes(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Methodology — How Loomrate Calculates Freelance Rates',
        description: desc,
        inLanguage: 'en-US',
        dateModified: UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` }
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map(f => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Methodology', item: url }
        ]
      }
    ]
  };

  const header = `        <header>
            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                <a href="/">Home</a><span aria-hidden="true">/</span>
                <span aria-current="page">Methodology</span>
            </nav>
            <h1>How Loomrate<br><span>Calculates Rates</span></h1>
            <p class="standfirst">Every formula behind the calculators, where the benchmark figures come from, and what they cannot tell you.</p>
            <p class="updated">Last reviewed ${longDate(UPDATED)}</p>
        </header>`;

  const faqHtml = faqs.map(f => `                <div class="faq-item">
                    <h3>${esc(f.q)}</h3>
                    <p>${esc(f.a)}</p>
                </div>`).join('\n');

  const body = `        <p style="font-size:1.02rem;">Most published freelance rate advice fails in the same two places: it ignores tax, and it assumes every working hour is a billable hour. Loomrate exists because correcting for those two things changes the answer by more than any negotiating tactic will. This page documents exactly how each number is produced, so you can check the reasoning rather than trust it.</p>

        <h2>The core formula</h2>
        <p>Every rate calculator on this site resolves to the same identity: the money you need to bill, divided by the hours you can actually bill for.</p>
        <code class="formula">gross billings   = (take-home target ÷ (1 − tax rate)) + business expenses
billable hours   = weeks worked × hours per week × (1 − non-billable share)

minimum rate     = gross billings ÷ billable hours</code>
        <p>Two adjustments do the heavy lifting, and both are routinely skipped:</p>
        <ul>
            <li><strong>Grossing up for tax.</strong> A $75,000 take-home target at a 27% effective rate is not $75,000 of billings — it is about $102,700, before a single business expense.</li>
            <li><strong>Removing non-billable hours.</strong> A 40-hour week with 32% unpaid overhead gives 27 billable hours, not 40. The rate has to clear the whole week on the strength of those 27 hours.</li>
        </ul>
        <p>Applied together on typical inputs, these two corrections raise the required rate by roughly 60–90% over the naive "income ÷ 2,080 hours" calculation that most advice uses.</p>

        <h2>Where the benchmark bands come from</h2>
        <p>The bands on each <a href="/rates">profession rate page</a> are synthesised, not surveyed. They are assembled from four kinds of public input and reconciled against each other:</p>
        <ul>
            <li><strong>Salary aggregators</strong> — self-reported compensation data (PayScale, ZipRecruiter, Glassdoor and similar), which is broad but skews toward employment rather than independent billing.</li>
            <li><strong>Marketplace and agency rate cards</strong> — published rates for freelance and contract engagements, which reflect billing rather than salary but carry platform-specific distortion.</li>
            <li><strong>Industry pricing surveys</strong> — trade-body and community surveys within each field, which capture professional norms such as licensing and revision practice.</li>
            <li><strong>Typical project fees</strong> — used as a cross-check: if a stated hourly band cannot reproduce commonly quoted project prices at plausible hour counts, the band is wrong.</li>
        </ul>
        <p>Where sources disagree — and they always do — the bands are widened rather than averaged. A single "average rate" hides the thing that matters most, which is how much spread there is within a field and what moves you across it.</p>

        <h2>What the numbers deliberately are not</h2>
        <div class="card">
            <ul class="mistakes">
                <li><strong>Not a survey.</strong> Loomrate does not run a primary rate survey, and does not present these bands as one.</li>
                <li><strong>Not salary equivalents.</strong> Bands describe what independent freelancers bill clients. An employee earning the equivalent has paid holiday, employer tax contributions, and benefits that a freelance rate must cover itself.</li>
                <li><strong>Not global.</strong> Every figure is US-market, 2026. Other markets differ substantially.</li>
                <li><strong>Not tax advice.</strong> Tax inputs are estimates you supply. Effective rates vary by state, entity structure, deductions, and circumstance — check with an accountant.</li>
                <li><strong>Not a quote.</strong> A benchmark is a sanity check on your own numbers. What a specific client will pay for a specific project is a negotiation, not a lookup.</li>
            </ul>
        </div>

        <h2>How the profession bands are structured</h2>
        <p>Each of the ${PROFESSIONS.length} rate guides splits the field into four tiers rather than reporting one figure, because the spread within a profession is usually larger than the difference between professions:</p>
        <div class="card">
            <div class="table-wrap">
                <table>
                    <thead><tr><th scope="col">Tier</th><th scope="col">What it represents</th></tr></thead>
                    <tbody>
                        <tr><td class="tier">Entry</td><td>0–2 years independent. Execution against someone else's brief.</td></tr>
                        <tr><td class="tier">Mid</td><td>3–6 years. Owns the work end to end, client-facing, needs little direction.</td></tr>
                        <tr><td class="tier">Senior</td><td>7+ years. Sets direction, handles ambiguity, trusted with consequential work.</td></tr>
                        <tr><td class="tier">Specialist</td><td>Narrow expertise with thin supply — the band with the least price pressure.</td></tr>
                    </tbody>
                </table>
            </div>
            <p style="margin:1.1rem 0 0;font-size:0.86rem;color:var(--text-muted);">Years are a proxy, not a rule. The tier that matters is the one your work actually sits in.</p>
        </div>

        <h2>How the project calculator differs</h2>
        <p>The <a href="/calculator">main calculator</a> answers a narrower question than the rate pages: not "what should I charge" but "was this specific project worth it". It applies the same identity per project rather than per year, and adds the deductions that only exist at project level — platform commission, the hours quoted versus the hours actually spent, and overhead allocated across the month rather than assumed away.</p>
        <code class="formula">true hourly rate = (project fee
                    − platform fee
                    − tax reserve
                    − allocated overhead)
                   ÷ (quoted hours + unpaid hours)</code>
        <p>The gap between that figure and your headline rate is usually the entire argument for changing how you price.</p>

        <h2>Corrections and updates</h2>
        <p>Rate bands are reviewed and re-dated when the underlying sources move materially. The review date appears at the top of every rate page. If a band looks wrong for your field — particularly if you have primary data — that feedback is genuinely useful and welcome via the <a href="/about">about page</a>.</p>

        <h2>Frequently asked questions</h2>
        <div class="card">
${faqHtml}
        </div>

        <div class="cta-band">
            <h2>Run your own numbers</h2>
            <p>The formulas above are only useful applied to your actual situation. Every calculator on Loomrate runs in your browser — nothing is uploaded.</p>
            <a href="/calculator" class="btn btn-primary">Open the calculator</a>
        </div>

        <h2>Explore</h2>
        <div class="related-grid">
            <a class="related-card" href="/rates">Rates by profession<span>${PROFESSIONS.length} benchmark guides</span></a>
            <a class="related-card" href="/tools">Free tools<span>Quick single-purpose calculators</span></a>
            <a class="related-card" href="/glossary">Pricing glossary<span>Terms, defined plainly</span></a>
            <a class="related-card" href="/about">About Loomrate<span>Who builds this, and why</span></a>
        </div>`;

  return page({ url, title, desc, jsonld, header, bodyHtml: body });
}

/* ---------------------------------------------------------------- about --- */

function about() {
  const url = `${SITE}/about`;
  const title = 'About Loomrate | Free Freelance Pricing Calculators';
  const desc = 'Loomrate is an independent, free set of freelance pricing calculators. What it does, what it deliberately does not do, and how it makes money.';

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      ...siteNodes(),
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: 'About Loomrate',
        description: desc,
        inLanguage: 'en-US',
        dateModified: UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@id': `${SITE}/#organization` },
        publisher: { '@id': `${SITE}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: url }
        ]
      }
    ]
  };

  const header = `        <header>
            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                <a href="/">Home</a><span aria-hidden="true">/</span>
                <span aria-current="page">About</span>
            </nav>
            <h1>About<br><span>Loomrate</span></h1>
            <p class="standfirst">An independent set of free pricing calculators for people who bill their own time.</p>
            <p class="updated">Last updated ${longDate(UPDATED)}</p>
        </header>`;

  const body = `        <p style="font-size:1.02rem;">Loomrate started from a specific, unglamorous problem: freelancers quote a number, feel fine about it, and only discover months later that the work did not pay. Not because the rate was obviously low, but because the quote counted the hours that were invoiced and ignored the ones that were not — the revisions, the scoping calls, the invoice chasing, the tax that was never set aside.</p>

        <h2>What it does</h2>
        <p>Loomrate turns a project fee into the number that actually matters: what you keep per hour actually worked, after tax reserves, platform commission, overhead, and unpaid time. Around that core sit a set of single-purpose tools — <a href="/salary-to-hourly">salary-to-hourly conversion</a>, <a href="/day-rate-calculator">day-rate conversion</a>, <a href="/quarterly-tax-estimator">quarterly tax estimates</a>, <a href="/freelance-vs-employee">freelance-versus-employee comparison</a> — and <a href="/rates">${PROFESSIONS.length} profession rate guides</a> for checking your number against the wider market.</p>

        <h2>How it works</h2>
        <div class="card">
            <ul class="mistakes" style="list-style:none;">
                <li style="padding-left:0;"><strong>It runs in your browser.</strong> The calculators are client-side. Your figures are not uploaded, and the free tools do not require an account.</li>
                <li style="padding-left:0;"><strong>The reasoning is published.</strong> Every formula and every benchmark source is documented on the <a href="/methodology">methodology page</a> rather than presented as a black box.</li>
                <li style="padding-left:0;"><strong>Bands, not averages.</strong> Rate guides show ranges and what moves you through them, because a single average is the least useful number in pricing.</li>
            </ul>
        </div>

        <h2>What it deliberately is not</h2>
        <ul>
            <li><strong>Not financial or tax advice.</strong> Loomrate does arithmetic on numbers you supply. Tax rates, deductions, and entity structure are specific to your situation — an accountant is the right person for those.</li>
            <li><strong>Not a rate survey.</strong> The benchmark bands are synthesised from public sources, and the <a href="/methodology">methodology page</a> says exactly which and what that limits.</li>
            <li><strong>Not a marketplace.</strong> Loomrate does not take a cut of your work, place you with clients, or hold your invoices.</li>
        </ul>

        <h2>How Loomrate makes money</h2>
        <p>The core calculators and every rate guide are free and stay free. Revenue comes from two places, stated plainly so you can weigh it: an optional paid tier that unlocks advanced features in the main calculator — saved project history, client profitability analytics, CSV and PDF export — and affiliate commissions on some of the products listed under <a href="/recommended-tools">recommended tools</a>, at no extra cost to you. Affiliate relationships do not influence the rate benchmarks, which are assembled independently of any commercial arrangement.</p>

        <h2>Corrections and contact</h2>
        <p>The rate bands are the part most likely to be wrong for any individual field, and corrections from people working in them are the most useful input there is. If a band does not match what you see in your market — particularly if you have real data behind it — that is worth sending. Reach the site through the contact route listed on the <a href="/">homepage</a>.</p>

        <div class="cta-band">
            <h2>Start with a real project</h2>
            <p>The fastest way to see whether your pricing works is to put a project you have already delivered through the calculator and compare the result to what you assumed you earned.</p>
            <a href="/calculator" class="btn btn-primary">Open the calculator — free</a>
        </div>

        <h2>Explore</h2>
        <div class="related-grid">
            <a class="related-card" href="/rates">Rates by profession<span>${PROFESSIONS.length} benchmark guides</span></a>
            <a class="related-card" href="/methodology">Methodology<span>Every formula, documented</span></a>
            <a class="related-card" href="/tools">Free tools<span>Quick calculators, no signup</span></a>
            <a class="related-card" href="/blog">Blog<span>Pricing guides and breakdowns</span></a>
        </div>`;

  return page({ url, title, desc, ogType: 'website', jsonld, header, bodyHtml: body });
}

/* ------------------------------------------------------------------ run --- */

writeFileSync(join(ROOT, 'methodology.html'), methodology(), 'utf8');
writeFileSync(join(ROOT, 'about.html'), about(), 'utf8');
console.log('Wrote /methodology and /about');
