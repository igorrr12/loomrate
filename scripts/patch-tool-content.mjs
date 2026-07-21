/**
 * Expands the single-purpose tool pages with real explainer + FAQ content.
 *
 *   node scripts/patch-tool-content.mjs
 *
 * Those pages shipped at 139-188 rendered words each, which is far too thin
 * to compete for their target queries against 1,500-word competitor pages.
 * This adds substantive content plus FAQPage markup.
 *
 * Note on the markup: Google fully deprecated FAQ *rich results* on
 * 2026-05-07, so FAQPage no longer earns a SERP feature. It is kept because
 * it remains valid schema.org, costs nothing, and still helps machine
 * readers parse the Q&A. The ranking value here is the visible copy.
 *
 * Idempotent — marked blocks are skipped if already present.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.loomrate.com';
const MARKER = 'data-deep-content';

const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ------------------------------------------------------------------ data --- */

const PAGES = {
  'salary-to-hourly.html': {
    slug: 'salary-to-hourly',
    sections: [
      {
        h2: 'Why "salary ÷ 2,080" gives you the wrong number',
        body: [
          `The standard conversion divides an annual salary by 2,080 — 52 weeks at 40 hours. It is the right arithmetic for an employee and the wrong arithmetic for a freelancer, because it silently assumes two things that are only true of employment: that every one of those hours is paid, and that the salary is the whole of what the job costs.`,
          `Neither holds when you work for yourself. Nobody pays you for the Tuesday you spent writing proposals, and your rate has to cover the costs an employer would otherwise absorb on your behalf. The gap between the two is not a rounding error — it is routinely 50–90% of the headline figure.`
        ]
      },
      {
        h2: 'What an employer pays that a salary figure never shows',
        body: [
          `A $90,000 salary does not cost an employer $90,000. On top of it they typically carry:`
        ],
        list: [
          `<strong>The employer half of payroll taxes</strong> — roughly 7.65% of wages in the US. As a freelancer you pay both halves through self-employment tax.`,
          `<strong>Health insurance</strong> — often the single largest line, and one you now buy at individual-market prices rather than group rates.`,
          `<strong>Retirement contributions</strong> — any match disappears entirely when you leave employment.`,
          `<strong>Paid time off</strong> — holiday, sick days, and public holidays are paid salary for hours not worked. Freelance equivalents are unpaid.`,
          `<strong>Equipment, software, and workspace</strong> — provided at work, bought by you when freelance.`,
          `<strong>Downtime between projects</strong> — an employee is paid in a quiet week. A freelancer is not.`
        ],
        after: [
          `This is why a straight salary-to-hourly conversion is a floor, not a target. To match the real value of a salaried package, most freelancers need a rate somewhere between 1.5× and 2× the naive hourly conversion — more if the field carries high non-billable overhead.`
        ]
      },
      {
        h2: 'A worked example',
        body: [
          `Take a $90,000 salary. The naive conversion gives $43.27/hour. Now recalculate it as a freelancer targeting the same take-home:`
        ],
        formula: `naive:      $90,000 ÷ 2,080 hrs            = $43.27/hr

realistic:  weeks actually worked            = 46  (6 weeks off)
            hours per week                   = 40
            non-billable share               = 30%
            billable hours                   = 46 × 40 × 0.70 = 1,288

            business expenses                = $6,000
            required billings                = $90,000 + $6,000 = $96,000

            rate                             = $96,000 ÷ 1,288 = $74.53/hr`,
        after: [
          `That is a 72% difference on identical take-home, before adding anything for the benefits the salary included. It is also why freelancers who price off salary benchmarks tend to end up working more for less — the benchmark was never measuring the same thing.`,
          `For a project-level view that also accounts for platform commission and scope creep, run a real engagement through the <a href="/calculator">full rate calculator</a>, or compare the two arrangements directly with the <a href="/freelance-vs-employee">freelance vs. employee comparator</a>.`
        ]
      }
    ],
    faqs: [
      { q: 'What hourly rate is equivalent to an $80,000 salary?', a: 'The naive conversion is $38.46/hour ($80,000 ÷ 2,080). As a freelancer targeting the same take-home you would typically need $60–$75/hour, because you are covering your own payroll taxes, benefits, unpaid time off, and non-billable hours. The exact figure depends on your expenses and how much of your week is billable.' },
      { q: 'How many hours are in a work year?', a: '2,080 is the standard full-time figure — 52 weeks at 40 hours. It is useful for salary comparisons but misleading for freelancers, who typically work 46–48 weeks and can only bill 60–75% of those hours once admin, sales, and unpaid revisions are removed.' },
      { q: 'How much more should a contractor charge than an employee earns?', a: 'A common rule of thumb is 1.5× to 2× the equivalent hourly salary. The multiplier covers the employer half of payroll tax, health insurance, retirement contributions, paid leave, equipment, and unpaid gaps between contracts. Fields with heavy non-billable overhead sit at the upper end.' },
      { q: 'Can I convert an hourly rate back to a salary?', a: 'Yes, and this calculator does both. Converting freelance-to-salary is the more useful direction when weighing a job offer: multiply your billable hours by your rate, subtract business expenses, then remember the salary figure comes with benefits your freelance income has to buy separately.' }
    ]
  },

  'freelance-vs-employee.html': {
    slug: 'freelance-vs-employee',
    sections: [
      {
        h2: 'The comparison almost everyone gets wrong',
        body: [
          `Comparing a freelance rate to a salary by annualising the rate is the most common error in this decision. It puts gross billings on one side of the scale and net compensation on the other, and gross billings always look bigger. The honest comparison converts both sides to the same thing: what actually reaches you, and what you had to give up to get it.`
        ]
      },
      {
        h2: 'What employment quietly includes',
        body: [
          `A salary is the visible part of a package. The rest of it only becomes obvious when you no longer have it:`
        ],
        list: [
          `<strong>Half your payroll tax</strong> — employers pay roughly 7.65% on top of wages. Self-employment tax makes you responsible for both halves, currently 15.3% on net earnings.`,
          `<strong>Health coverage</strong> — group-rate premiums subsidised by an employer, replaced by individual-market pricing.`,
          `<strong>Retirement matching</strong> — free money that stops when you leave.`,
          `<strong>Paid leave</strong> — holiday, sick days, and public holidays are salary for hours not worked.`,
          `<strong>Income stability</strong> — a bad month is still a paid month. Freelance income is not smoothed.`,
          `<strong>Unemployment and disability protection</strong> — largely unavailable to the self-employed.`
        ]
      },
      {
        h2: 'What freelancing gives back',
        body: [
          `The trade is real in both directions, and the advantages are not only lifestyle:`
        ],
        list: [
          `<strong>Deductible business expenses</strong> — equipment, software, home office, and professional development come out before tax rather than after.`,
          `<strong>Rate control</strong> — you can raise your price. An employee negotiates once a year at best.`,
          `<strong>Client diversification</strong> — five clients is a more robust income base than one employer, once you have five.`,
          `<strong>Upside</strong> — productivity gains accrue to you rather than to a salary band.`,
          `<strong>Retirement vehicles</strong> — a solo 401(k) or SEP-IRA allows substantially higher contributions than a typical employee plan.`
        ]
      },
      {
        h2: 'The break-even multiplier',
        body: [
          `To match a salaried package, freelance billings generally need to land between 1.5× and 2× the salary figure. The lower end applies when your expenses are small and your billable ratio is high; the upper end when you are buying your own health coverage and carrying heavy non-billable overhead.`
        ],
        formula: `break-even billings ≈ salary
                     + employer payroll tax  (≈ 7.65%)
                     + benefits you now buy   (health, retirement)
                     + paid leave equivalent  (holiday + sick days)
                     + business expenses
                     ÷ your billable ratio`,
        after: [
          `Run both sides properly before deciding. The comparator above does the arithmetic; the <a href="/calculator">project calculator</a> shows what a specific engagement actually returns, and the <a href="/rates">rate benchmarks by profession</a> show whether the billings you would need are realistic in your field.`
        ]
      }
    ],
    faqs: [
      { q: 'How much more do I need to earn freelancing to match a salary?', a: 'Typically 1.5× to 2× the salary in gross billings. The multiplier covers the employer half of payroll tax, health insurance, retirement contributions, paid leave, business expenses, and the hours you work but cannot bill. Below about 1.4× you are usually taking a real-terms pay cut.' },
      { q: 'Is freelancing worth it financially?', a: 'It depends almost entirely on your billable ratio and your rate. Freelancers who bill 70%+ of their hours at a genuine market rate generally come out ahead, because deductions and rate control compound. Those billing 40–50% at salary-equivalent rates usually do not.' },
      { q: 'What benefits do freelancers lose?', a: 'Employer-subsidised health insurance, retirement matching, paid holiday and sick leave, the employer half of payroll taxes, unemployment insurance, and income stability. Some can be replaced — a solo 401(k) allows larger contributions than most employee plans — but they must be priced into your rate.' },
      { q: 'Do freelancers pay more tax than employees?', a: 'On the payroll side, yes: self-employment tax covers both the employee and employer halves, currently 15.3% on net earnings, though half of it is deductible against income tax. Against that, freelancers deduct legitimate business expenses that employees cannot. Net outcomes vary — this is a question for an accountant, not a calculator.' }
    ]
  },

  'quarterly-tax-estimator.html': {
    slug: 'quarterly-tax-estimator',
    sections: [
      {
        h2: 'How US quarterly estimated taxes work',
        body: [
          `Employees have tax withheld from every paycheque. Nobody withholds anything from a client payment, so the US system asks the self-employed to pay as they go, in four instalments across the year. Miss them and you can owe an underpayment penalty even if you settle the full bill at filing.`,
          `Generally you are expected to make estimated payments if you expect to owe $1,000 or more for the year after any withholding and credits.`
        ]
      },
      {
        h2: 'Self-employment tax, specifically',
        body: [
          `This is the part that surprises people leaving employment. Self-employment tax is 15.3% — 12.4% for Social Security plus 2.9% for Medicare — and it is separate from income tax. As an employee you only ever saw half of it; your employer paid the rest. Now you pay both halves.`
        ],
        list: [
          `It applies to <strong>92.35% of your net self-employment earnings</strong>, not your gross revenue.`,
          `The Social Security portion applies only up to an annual wage base that changes each year — check the current IRS figure.`,
          `The Medicare portion has no cap, and an additional Medicare tax applies above certain income thresholds.`,
          `You can <strong>deduct half of your self-employment tax</strong> when calculating income tax, which softens the effective rate.`
        ],
        after: [
          `Between self-employment tax and federal and state income tax, many US freelancers land somewhere around 25–30% effective — but the spread is wide, and your situation may sit well outside it.`
        ]
      },
      {
        h2: 'Safe harbour: how to avoid a penalty',
        body: [
          `You do not have to predict your income perfectly. The safe harbour rules mean you avoid an underpayment penalty if you pay at least one of the following across your four instalments:`
        ],
        list: [
          `<strong>90% of the tax you owe for the current year</strong>, or`,
          `<strong>100% of the total tax shown on your prior year return</strong> — rising to <strong>110%</strong> if your prior-year adjusted gross income was above $150,000.`
        ],
        after: [
          `The prior-year figure is the easier target because it is a known number. In a year when income is climbing sharply, paying to the prior-year safe harbour and reserving the difference is a common approach — you stay penalty-free and settle the balance at filing.`
        ]
      },
      {
        h2: 'When payments are due',
        body: [
          `US estimated payments are due four times a year, in mid-April, mid-June, mid-September, and mid-January of the following year. The exact dates shift when they fall on a weekend or holiday, and the quarters are not equal lengths — the second "quarter" covers only two months.`,
          `Set the money aside as it arrives rather than at the deadline. A separate account that receives your reserve percentage from every client payment is the single most effective habit here, because the money is never available to spend in the first place.`
        ]
      },
      {
        h2: 'Reserving from every payment',
        body: [
          `The practical version of all this is a percentage, applied on receipt:`
        ],
        formula: `every client payment  →  move (reserve %) to a separate account
                      →  spend only what remains

reserve % ≈ self-employment tax
            + federal income tax bracket
            + state income tax (if applicable)
            − deductions you are confident of`,
        after: [
          `Estimate the percentage with the calculator above, then check it against reality once a quarter. For where the tax reserve fits into overall project profitability, see the <a href="/calculator">full rate calculator</a>, or read the walkthrough in <a href="/blog/freelance-taxes-how-much-to-set-aside">how much to set aside for freelance taxes</a>.`
        ]
      }
    ],
    faqs: [
      { q: 'How much should I set aside for freelance taxes?', a: 'Many US freelancers reserve 25–30% of net income, covering self-employment tax plus federal and state income tax. The right figure depends on your bracket, state, deductions, and entity structure, so treat any percentage as a starting estimate and confirm it with an accountant.' },
      { q: 'What happens if I miss a quarterly payment?', a: 'The IRS can charge an underpayment penalty, calculated as interest on the amount that was due and unpaid from the due date. It applies even if you pay the full balance at filing. Meeting a safe harbour threshold across your instalments is what prevents it.' },
      { q: 'What is the self-employment tax rate?', a: '15.3% — 12.4% for Social Security and 2.9% for Medicare — applied to 92.35% of net self-employment earnings. The Social Security portion stops at an annual wage base that changes yearly; Medicare has no cap. Half of the self-employment tax is deductible against income tax.' },
      { q: 'Do I have to pay estimated taxes in my first year freelancing?', a: 'Generally yes, if you expect to owe $1,000 or more. The prior-year safe harbour is less helpful in a first year with little or no prior self-employment income, so first-year freelancers usually work from the 90%-of-current-year test and reserve conservatively.' }
    ],
    disclaimer: true
  },

  'day-rate-calculator.html': {
    slug: 'day-rate-calculator',
    sections: [
      {
        h2: 'When a day rate beats an hourly rate',
        body: [
          `Day rates suit work where a client books your attention rather than your output: on-site consulting, workshops, production days, embedded contract work. They simplify invoicing, they stop clients auditing individual hours, and they signal a different kind of engagement — you are not staffing, you are showing up to solve something.`,
          `They are a poor fit for open-ended work delivered asynchronously, and a bad fit for anything where "a day" is likely to be interpreted generously by the person paying for it.`
        ]
      },
      {
        h2: 'Define what a day actually means',
        body: [
          `This is where day-rate pricing goes wrong. Without a written definition, "a day" expands. The version that holds up in practice specifies:`
        ],
        list: [
          `<strong>How many hours a day is</strong> — commonly 7 or 8, stated explicitly.`,
          `<strong>What happens past that</strong> — overtime billed pro-rata, or the day ends.`,
          `<strong>Whether travel counts</strong> — travel days are commonly billed at 50%, and travel time within a working day counts as working time.`,
          `<strong>Half-day policy</strong> — a half day is usually 60–70% of a full day, not 50%, because a half day still consumes the surrounding logistics.`,
          `<strong>Minimum booking</strong> — a one-day minimum prevents a full day being fragmented into unbillable pieces.`,
          `<strong>Cancellation terms</strong> — a booked day that is cancelled at short notice cannot be resold, and should be charged.`
        ]
      },
      {
        h2: 'Converting properly between hourly and daily',
        body: [
          `Multiplying your hourly rate by eight is the obvious conversion and usually the wrong one. A day rate carries commitments an hourly arrangement does not — you have blocked a whole day, turned down other work for it, and cannot easily backfill if the client's plans move.`
        ],
        formula: `naive:       day rate = hourly × hours per day

better:      day rate = hourly × hours per day × commitment factor

             commitment factor ≈ 1.0   flexible, remote, easily rescheduled
                                 1.1   fixed date, remote
                                 1.25  on-site, fixed date, travel involved`,
        after: [
          `Working the other way — a client offers a day rate and you want to know what it is worth — divide by the hours you realistically expect to spend, not the hours in the contract. A $700 day that runs to ten hours is $70/hour, not $87.50.`
        ]
      },
      {
        h2: 'Sanity-check the annual picture',
        body: [
          `Day rates look generous in isolation and depend entirely on how many days you actually sell. A $900 day rate sounds excellent until it turns out to be 90 billable days a year.`
        ],
        formula: `annual billings = day rate × billable days per year

             250  working days in a year (approx)
             −30  holiday, sick, public holidays
             −60  sales, admin, proposals, unbilled work
             ────
             160  realistically billable days`,
        after: [
          `Most independent consultants sell between 120 and 180 days a year. Model your rate against that rather than against 250, and compare the result with the <a href="/rates">benchmarks for your profession</a>. For a fuller picture including tax and overhead, use the <a href="/calculator">full rate calculator</a>, or read <a href="/blog/how-to-set-your-freelance-day-rate">how to set your freelance day rate</a>.`
        ]
      }
    ],
    faqs: [
      { q: 'How do I calculate my day rate from my hourly rate?', a: 'Multiply your hourly rate by the number of billable hours in a day — commonly 7 or 8 — then add a premium of 10–25% where the booking is on a fixed date, on-site, or involves travel, because you have blocked the whole day and turned down alternatives for it.' },
      { q: 'How many hours is a freelance day rate?', a: 'Usually 7 or 8 hours, but it must be stated in writing. An undefined "day" reliably stretches. Specify the hours, what happens beyond them, and whether travel time counts, before the first booking rather than during the third.' },
      { q: 'Should I charge half days?', a: 'Only with a defined rate, typically 60–70% of a full day rather than 50%. A half day still consumes preparation, travel, and context-switching, and it often blocks the rest of the day from being sold to anyone else.' },
      { q: 'How many billable days can a freelancer expect per year?', a: 'Most independent consultants bill 120–180 days a year out of roughly 250 working days. The gap goes to holiday, sick days, business development, admin, and gaps between contracts. Modelling a day rate against 250 days is the most common way consultants overestimate their annual income.' }
    ]
  }
};

/* ------------------------------------------------------------------ build --- */

function renderSections(sections) {
  return sections.map(s => {
    const parts = [`            <h2>${s.h2}</h2>`];
    for (const p of s.body || []) parts.push(`            <p>${p}</p>`);
    if (s.list) {
      parts.push('            <ul>');
      for (const li of s.list) parts.push(`                <li>${li}</li>`);
      parts.push('            </ul>');
    }
    if (s.formula) parts.push(`            <pre class="lr-formula">${esc(s.formula)}</pre>`);
    for (const p of s.after || []) parts.push(`            <p>${p}</p>`);
    return parts.join('\n');
  }).join('\n\n');
}

function renderFaqs(faqs) {
  return faqs.map(f => `                <div class="lr-faq-item">
                    <h3>${esc(f.q)}</h3>
                    <p>${esc(f.a)}</p>
                </div>`).join('\n');
}

/* Scoped styles — these pages have no shared stylesheet for this content. */
const CSS = `
        .lr-deep { margin: 3rem 0 2rem; }
        .lr-deep h2 { font-family: 'Fraunces', serif; font-size: 1.35rem; font-weight: 600; color: var(--text); margin: 2.25rem 0 0.8rem; line-height: 1.25; }
        .lr-deep h3 { font-size: 1rem; font-weight: 700; color: var(--text); margin: 0 0 0.4rem; }
        .lr-deep p { color: var(--text-dim); font-size: 0.96rem; line-height: 1.7; margin-bottom: 0.9rem; }
        .lr-deep ul { color: var(--text-dim); font-size: 0.96rem; line-height: 1.7; margin: 0 0 1rem 1.15rem; }
        .lr-deep li { margin-bottom: 0.5rem; }
        .lr-deep a { color: var(--accent); font-weight: 600; text-decoration: none; border-bottom: 1px dashed var(--accent); }
        .lr-formula { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.82rem; line-height: 1.85; background: var(--input-bg, rgba(0,0,0,0.04)); border: 1px solid var(--border); border-left: 3px solid var(--gold); border-radius: 8px; padding: 1rem 1.15rem; margin: 1rem 0 1.25rem; color: var(--text); overflow-x: auto; white-space: pre; }
        .lr-faq { background: var(--card); border: 1px solid var(--card-border); border-radius: 14px; padding: 1.75rem 1.9rem; box-shadow: var(--shadow); }
        .lr-faq-item { border-bottom: 1px solid var(--border); padding: 1.1rem 0; }
        .lr-faq-item:first-child { padding-top: 0; }
        .lr-faq-item:last-child { border-bottom: none; padding-bottom: 0; }
        .lr-faq-item p { margin: 0; font-size: 0.94rem; }
        .lr-disclaimer { font-size: 0.82rem; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 1rem; margin-top: 1.75rem; }
        @media (max-width: 640px) { .lr-faq { padding: 1.3rem 1.15rem; } .lr-formula { font-size: 0.74rem; } }`;

let changed = 0;

for (const [file, cfg] of Object.entries(PAGES)) {
  const path = join(ROOT, file);
  let html = readFileSync(path, 'utf8');

  if (html.includes(MARKER)) { console.log(`skip ${file} (already present)`); continue; }

  const disclaimer = cfg.disclaimer
    ? `\n            <p class="lr-disclaimer"><strong>Not tax advice.</strong> Loomrate performs arithmetic on figures you supply. US tax rules change, and your liability depends on your state, entity structure, deductions, and circumstances. Verify current rates and deadlines with the IRS and confirm your position with a qualified accountant.</p>`
    : '';

  const block = `
        <section class="lr-deep" ${MARKER}>
${renderSections(cfg.sections)}

            <h2>Frequently asked questions</h2>
            <div class="lr-faq">
${renderFaqs(cfg.faqs)}
            </div>${disclaimer}
        </section>
`;

  // Content goes before the closing CTA where there is one, else before the footer.
  const ctaAnchor = '        <div style="text-align: center; margin-bottom: 5rem;">';
  const footerAnchor = '        <footer class="app-footer">';
  const anchor = html.includes(ctaAnchor) ? ctaAnchor : footerAnchor;
  if (!html.includes(anchor)) { console.warn(`skip ${file} (no insertion point)`); continue; }
  html = html.replace(anchor, block + '\n' + anchor);

  // Scoped CSS into the page's existing inline <style>.
  html = html.replace('    </style>', CSS + '\n    </style>');

  // FAQPage markup as an additional JSON-LD block.
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE}/${cfg.slug}#faq`,
    mainEntity: cfg.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
  html = html.replace('</head>', `    <script type="application/ld+json">
${JSON.stringify(faqLd, null, 2).split('\n').map(l => '    ' + l).join('\n')}
    </script>
</head>`);

  writeFileSync(path, html, 'utf8');
  console.log(`patched ${file}`);
  changed++;
}

console.log(changed ? `\n${changed} tool pages expanded.` : 'No changes.');
