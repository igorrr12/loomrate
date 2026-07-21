/**
 * Benchmark data + editorial copy for the /rates/* profession pages.
 *
 * Rate bands are US-market estimates synthesised from public salary
 * aggregators (PayScale, ZipRecruiter, Glassdoor), marketplace rate
 * cards, and published industry pricing surveys. They describe what
 * independent freelancers *bill clients*, not W-2 salary equivalents - 
 * see /methodology for how the bands are put together.
 *
 * Every field here is rendered by scripts/build-rate-pages.mjs. Keep the
 * prose specific to the profession: these pages only earn rankings
 * because they say something a generic rate calculator cannot.
 */

export const UPDATED = '2026-07-21';

export const PROFESSIONS = [
  {
    slug: 'graphic-designer',
    name: 'Graphic Designer',
    lower: 'graphic designer',
    plural: 'graphic designers',
    median: 65,
    nonBillablePct: 32,
    intro:
      'Graphic design has the widest rate spread of any creative discipline, because the job title covers everything from resizing banner ads to owning a company’s visual identity. Production work and strategic brand work sit in genuinely different markets, and the single biggest rate jump in a design career comes from moving between them.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 25, high: 45, typical: 35, note: 'Production, template work, marketing collateral' },
      { label: 'Mid - 3-6 years', low: 50, high: 85, typical: 65, note: 'Full campaigns, art direction, client-facing' },
      { label: 'Senior - 7+ years', low: 85, high: 150, typical: 105, note: 'Owns creative direction end-to-end' },
      { label: 'Brand specialist', low: 125, high: 250, typical: 165, note: 'Identity systems, strategy, naming' }
    ],
    projects: [
      { name: 'Logo + basic brand mark', range: '$800 - $4,500' },
      { name: 'Full brand identity system', range: '$4,000 - $25,000' },
      { name: 'Pitch deck (15-20 slides)', range: '$1,200 - $5,000' },
      { name: 'Monthly design retainer', range: '$2,000 - $8,000/mo' }
    ],
    drivers: [
      { title: 'Deliverable vs. system', text: 'Selling "a logo" caps you at a commodity price. Selling an identity system - logo, type scale, colour tokens, usage rules, asset library - is a different purchase with a different budget line, and it is the same week of work.' },
      { title: 'Who signs off', text: 'Rates track the seniority of your approver. Work approved by a marketing coordinator prices near the bottom of the band; work approved by a founder or CMO prices near the top, because the decision carries more risk for them.' },
      { title: 'Revision structure', text: 'Unlimited revisions is the most expensive thing designers give away free. Two named rounds, then hourly, is the single change that most reliably raises effective rate without raising quoted price.' },
      { title: 'Source files and licensing', text: 'Broadcast, packaging, and out-of-home usage are priced separately from digital in most of the industry. Bundling all rights into a flat fee quietly hands over the most valuable part of the deal.' }
    ],
    mistakes: [
      'Quoting per deliverable when the client keeps adding deliverables inside "the same project."',
      'Pricing a rebrand off the hours it takes you rather than what the identity is worth to the business.',
      'Absorbing stakeholder-alignment meetings as unpaid overhead - on brand work this can be 20-30% of total effort.'
    ],
    faqs: [
      { q: 'What is a good hourly rate for a freelance graphic designer?', a: 'For a US-based designer with a real portfolio and 3-6 years of experience, $50-$85/hour is the defensible mid-market band, with $65 as a common midpoint. Below roughly $35/hour you are competing with marketplace production work; above $125/hour you are generally selling brand strategy rather than execution.' },
      { q: 'Should I charge hourly or per project as a designer?', a: 'Per project, in almost every case. Design gets faster as you get better, so hourly billing penalises your own expertise. Use an hourly rate privately as a floor - to sanity-check whether a fixed fee actually clears your minimum - and quote the client a fixed price with a named revision limit.' },
      { q: 'How much should I charge for a logo as a freelancer?', a: 'A standalone logo from an experienced independent designer typically runs $800-$4,500, and a full identity system $4,000-$25,000. The gap is not drawing time - it is research, stakeholder alignment, variant production, and the usage rules that make the mark survive contact with a real marketing team.' },
      { q: 'Do graphic designers charge extra for source files?', a: 'Commonly, yes. Many designers price the delivered assets as standard and treat editable source files and extended usage rights as a separate line item, because handing over source files ends the ongoing relationship and transfers the ability to modify the work.' }
    ],
    related: ['web-designer', 'illustrator', 'ux-designer', 'copywriter']
  },

  {
    slug: 'web-developer',
    name: 'Web Developer',
    lower: 'web developer',
    plural: 'web developers',
    median: 85,
    nonBillablePct: 28,
    intro:
      'Web development rates are set almost entirely by what breaks if you get it wrong. A marketing site rebuild and a payments integration take comparable hours and price three times apart, because one costs a client a bad week and the other costs them revenue and a compliance problem.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 30, high: 60, typical: 45, note: 'Template builds, WordPress, small fixes' },
      { label: 'Mid - 3-6 years', low: 65, high: 110, typical: 85, note: 'Custom front-end + API integration' },
      { label: 'Senior - 7+ years', low: 110, high: 175, typical: 135, note: 'Architecture, performance, team lead' },
      { label: 'Niche specialist', low: 150, high: 300, typical: 200, note: 'Payments, infra, security, migrations' }
    ],
    projects: [
      { name: 'Marketing site (5-10 pages, custom)', range: '$4,000 - $20,000' },
      { name: 'Headless e-commerce build', range: '$15,000 - $80,000' },
      { name: 'Third-party API integration', range: '$2,500 - $15,000' },
      { name: 'Ongoing maintenance retainer', range: '$1,000 - $6,000/mo' }
    ],
    drivers: [
      { title: 'Blast radius', text: 'Price the consequence, not the commit. Touching checkout, auth, or data migration justifies a materially higher rate than touching a landing page, and clients who understand the risk expect to pay it.' },
      { title: 'Stack scarcity', text: 'Generalist React work is priced by a deep global supply pool. Legacy migrations, Rails-to-anything ports, payment-processor work, and anything with a compliance surface have a much thinner bench and hold rates well above the generalist band.' },
      { title: 'Who owns the spec', text: 'If the client hands you a written spec you are a builder. If you produce the spec you are a consultant, and the discovery phase is billable work that also lets you scope the build accurately instead of guessing.' },
      { title: 'Support expectations', text: 'A build with an implicit "just ping me when something breaks" tail is a retainer nobody is paying for. Naming a support window and pricing anything past it is worth several points of effective rate.' }
    ],
    mistakes: [
      'Fixed-bidding a project before discovery, then absorbing every ambiguity as unpaid scope.',
      'Letting "quick fixes" from past clients fill the calendar at no charge and crowd out billable work.',
      'Ignoring the unpaid hours in estimating, proposals, and code review - for most developers this is 25-35% of the working week.'
    ],
    faqs: [
      { q: 'What should a freelance web developer charge per hour?', a: 'In the US market, $65-$110/hour is the standard mid-level band, with senior developers at $110-$175 and specialists in payments, infrastructure, or security regularly clearing $200. Rates below $40/hour generally mean competing directly with offshore marketplace supply.' },
      { q: 'How do I quote a website project instead of billing hourly?', a: 'Estimate the build in hours, add a contingency for the parts of the spec that are still vague, then multiply by your target rate and present a fixed price with an explicit scope boundary. The contingency is not padding - it is the price of carrying the risk the client would otherwise carry.' },
      { q: 'Is it worth raising my rate or working more hours?', a: 'Raising the rate, nearly always. Hours are capped and non-billable overhead grows with volume, so a 20% rate increase adds more take-home than a 20% hours increase while leaving capacity for higher-value work. Model both against your real billable hours before deciding.' },
      { q: 'How much should I charge for website maintenance?', a: 'Monthly maintenance retainers commonly run $1,000-$6,000 depending on traffic, stack complexity, and response-time commitments. Price the availability, not just the expected work - a guaranteed 24-hour response has a real cost even in months when nothing breaks.' }
    ],
    related: ['mobile-app-developer', 'web-designer', 'ux-designer', 'data-analyst']
  },

  {
    slug: 'copywriter',
    name: 'Copywriter',
    lower: 'copywriter',
    plural: 'copywriters',
    median: 85,
    nonBillablePct: 35,
    intro:
      'Copywriting is the clearest example of a field where hourly billing actively destroys income. A sales page that took four hours and tripled a client’s conversion rate is worth far more than four hours of anyone’s time, and the writers earning the most stopped selling time years ago.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 30, high: 55, typical: 40, note: 'Blog posts, product descriptions' },
      { label: 'Mid - 3-6 years', low: 60, high: 110, typical: 85, note: 'Landing pages, email sequences' },
      { label: 'Senior - 7+ years', low: 110, high: 180, typical: 140, note: 'Full funnels, brand voice, launches' },
      { label: 'Direct response', low: 150, high: 400, typical: 225, note: 'Often fee + royalty on revenue' }
    ],
    projects: [
      { name: 'Long-form sales page', range: '$2,500 - $15,000' },
      { name: 'Email welcome sequence (5-7)', range: '$1,500 - $7,000' },
      { name: 'Website copy (5-7 pages)', range: '$2,000 - $12,000' },
      { name: 'Monthly content retainer', range: '$1,500 - $8,000/mo' }
    ],
    drivers: [
      { title: 'Proximity to revenue', text: 'Copy that sits directly on a purchase decision - sales pages, checkout flows, launch emails - prices several times higher than top-of-funnel content, because the client can attribute money to it.' },
      { title: 'Measurable results', text: 'A writer who can point at a documented conversion lift is no longer selling words. Case studies with numbers are the single highest-leverage asset for moving from the $60 band to the $140 band.' },
      { title: 'Research depth', text: 'Customer interviews, review mining, and competitor teardowns are what separate copy that converts from copy that reads well. They are also billable, and quoting them explicitly justifies a higher total fee.' },
      { title: 'Royalty structures', text: 'In direct response, a reduced flat fee plus a small percentage of attributable revenue can out-earn any hourly rate by an order of magnitude - and signals genuine confidence to the client.' }
    ],
    mistakes: [
      'Charging per word, which prices your best editing - cutting - at zero.',
      'Giving away positioning and messaging strategy inside a "writing" fee.',
      'Underestimating revision cycles with committee approval; on brand work this can double total hours.'
    ],
    faqs: [
      { q: 'How much should a freelance copywriter charge per hour?', a: 'Experienced US copywriters bill $60-$110/hour at mid-level and $110-$180 at senior level, with direct-response specialists well above that. Most successful copywriters use the hourly figure only internally as a floor and quote clients a project or retainer price.' },
      { q: 'Should copywriters charge per word or per project?', a: 'Per project. Per-word pricing rewards padding and penalises the editing that makes copy effective, and it caps your income at your typing speed. Price the outcome - a sales page, a sequence, a launch - and let your speed be your margin.' },
      { q: 'What is a normal rate for a copywriting retainer?', a: 'Monthly retainers commonly run $1,500-$8,000 depending on volume and strategic involvement. Define the retainer as a fixed scope of deliverables rather than an hours bucket, otherwise it drifts into unpaid availability.' },
      { q: 'How do I raise my copywriting rates?', a: 'Raise on new clients first, with a documented result attached to the increase. Existing clients are best handled with notice and a clear reason at a natural boundary - contract renewal or the new year - rather than mid-project.' }
    ],
    related: ['content-writer', 'seo-consultant', 'marketing-consultant', 'editor-proofreader']
  },

  {
    slug: 'content-writer',
    name: 'Content Writer',
    lower: 'content writer',
    plural: 'content writers',
    median: 60,
    nonBillablePct: 33,
    intro:
      'Content writing has been squeezed harder than any other freelance discipline by generative AI - at the commodity end. The floor has collapsed and the ceiling has risen, because the work clients now pay well for is the work a model cannot do: original reporting, subject-matter expertise, and interviews with real people.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 20, high: 40, typical: 30, note: 'General blog content, listicles' },
      { label: 'Mid - 3-6 years', low: 45, high: 80, typical: 60, note: 'Researched long-form, SEO briefs' },
      { label: 'Senior - 7+ years', low: 80, high: 140, typical: 100, note: 'Content strategy + production' },
      { label: 'Technical / SME', low: 100, high: 220, typical: 145, note: 'Fintech, health, dev-tools, legal' }
    ],
    projects: [
      { name: 'SEO blog post (1,500 words)', range: '$300 - $1,500' },
      { name: 'Researched long-form (3,000+)', range: '$1,000 - $5,000' },
      { name: 'Case study with interviews', range: '$1,200 - $4,500' },
      { name: 'White paper / report', range: '$3,000 - $15,000' }
    ],
    drivers: [
      { title: 'Subject-matter depth', text: 'Writers who genuinely understand a regulated or technical domain - fintech, healthcare, developer tooling, law - command two to three times generalist rates, because the client cannot hand the brief to anyone else.' },
      { title: 'Original inputs', text: 'Interviews, proprietary data, and first-hand testing produce content that cannot be synthesised. This is now the main defensible line between commodity and premium content work.' },
      { title: 'Strategy attachment', text: 'Owning the content calendar, keyword mapping, and performance review moves you from a per-post vendor to a retained partner, and roughly doubles typical engagement value.' },
      { title: 'Byline and authority', text: 'Ghostwriting for executives prices above bylined work, because you are lending process and craft while the client keeps the credit.' }
    ],
    mistakes: [
      'Competing on per-word price against automated output - an unwinnable market to be in.',
      'Not charging for the research phase, which on technical pieces is most of the work.',
      'Accepting "we need a small tweak" cycles indefinitely after delivery instead of capping revisions.'
    ],
    faqs: [
      { q: 'What do freelance content writers charge in 2026?', a: 'Mid-level US content writers bill $45-$80/hour or roughly $300-$1,500 per researched 1,500-word article. Specialists in technical or regulated niches regularly reach $100-$220/hour equivalent, while general-purpose blog content has compressed sharply at the low end.' },
      { q: 'Has AI reduced freelance writing rates?', a: 'It has hollowed out the middle. Generic, research-light content has largely collapsed in price, while work requiring interviews, domain expertise, original data, or accountability for accuracy has held or increased. The practical response is to move up-market rather than compete on volume.' },
      { q: 'How do I price a long-form article?', a: 'Estimate total hours including research, interviews, and two revision rounds, multiply by your target hourly rate, and quote that as a flat project fee. Quoting per word hides the research time, which is usually 40-60% of a serious piece.' },
      { q: 'Content writer or copywriter - which pays more?', a: 'Copywriting generally pays more per hour because it sits closer to a purchase decision and its results are directly measurable. Content writing scales better into retainers and long-term strategy roles, so total annual income can be comparable.' }
    ],
    related: ['copywriter', 'seo-consultant', 'editor-proofreader', 'translator']
  },

  {
    slug: 'photographer',
    name: 'Photographer',
    lower: 'photographer',
    plural: 'photographers',
    median: 150,
    nonBillablePct: 45,
    intro:
      'Photography has the most misleading hourly rate in freelancing. The number sounds high until you count the scouting, travel, culling, editing, and delivery around each shoot - for most photographers, every billable hour on location carries two to three unbilled hours around it.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 50, high: 100, typical: 75, note: 'Portraits, small events, second shooter' },
      { label: 'Mid - 3-6 years', low: 100, high: 200, typical: 150, note: 'Weddings, commercial, editorial' },
      { label: 'Senior - 7+ years', low: 200, high: 400, typical: 275, note: 'Brand campaigns, licensed usage' },
      { label: 'Commercial / advertising', low: 350, high: 1000, typical: 550, note: 'Day rate + usage licensing' }
    ],
    projects: [
      { name: 'Wedding (full day)', range: '$2,500 - $9,000' },
      { name: 'Commercial day rate', range: '$1,200 - $5,000/day' },
      { name: 'Brand / product shoot', range: '$800 - $6,000' },
      { name: 'Headshot session', range: '$250 - $1,200' }
    ],
    drivers: [
      { title: 'Usage licensing', text: 'In commercial photography the shoot fee and the licence are separate products. National advertising usage can be worth more than the day rate itself, and bundling it into one flat number is the most common way photographers underprice.' },
      { title: 'Post-production load', text: 'A 6-hour shoot can carry 12 hours of culling and retouching. Rates that look generous per shoot hour often fall below minimum wage once the edit is counted - which is exactly what a true-rate calculation exposes.' },
      { title: 'Gear and insurance', text: 'Body and lens depreciation, backup equipment, liability insurance, and storage are real per-shoot costs. Treating them as overhead rather than as a business cost line is why many photographers never build a replacement fund.' },
      { title: 'Turnaround guarantees', text: 'Rush delivery is a genuine premium product. A 48-hour turnaround displaces other work and should carry a surcharge of 25-50%, not be offered as a courtesy.' }
    ],
    mistakes: [
      'Quoting a "day rate" that silently includes unlimited editing.',
      'Handing over full commercial rights on a portrait-session price.',
      'Not charging for travel time and scouting on location work.'
    ],
    faqs: [
      { q: 'What is a typical freelance photographer hourly rate?', a: 'US photographers commonly bill $100-$200/hour at mid-level and $200-$400 at senior level, with commercial day rates of $1,200-$5,000 plus separate usage licensing. The headline rate is misleading unless post-production is factored in - editing often doubles total hours per shoot.' },
      { q: 'How do I price photography with editing included?', a: 'Estimate shoot hours plus realistic post-production hours, then divide your target income by the combined total. A common rule is to assume 1.5-2 editing hours per shoot hour, and to cap the number of finished, retouched images included in the base price.' },
      { q: 'Should I charge separately for image licensing?', a: 'For any commercial use, yes. Standard industry practice separates the creative fee from the usage licence, priced by medium, territory, and duration. A one-year regional web licence and a three-year national campaign licence are very different products from the same shoot.' },
      { q: 'How much should a wedding photographer charge?', a: 'Full-day wedding coverage typically runs $2,500-$9,000 in the US depending on market, experience, hours, and whether a second shooter and album are included. Weddings carry unusually high non-billable load - consultations, timeline planning, and 20-40 hours of editing per event.' }
    ],
    related: ['video-editor', 'illustrator', 'graphic-designer', 'voice-actor']
  },

  {
    slug: 'video-editor',
    name: 'Video Editor',
    lower: 'video editor',
    plural: 'video editors',
    median: 75,
    nonBillablePct: 30,
    intro:
      'Video editing rates hinge on one question clients rarely ask up front: how many rounds of notes. Editing is uniquely vulnerable to revision creep because feedback is cheap to give and expensive to implement - "can we try it without that section" can mean a full re-cut.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 25, high: 50, typical: 38, note: 'Social cuts, simple assembly' },
      { label: 'Mid - 3-6 years', low: 55, high: 95, typical: 75, note: 'Branded content, YouTube, docs' },
      { label: 'Senior - 7+ years', low: 95, high: 175, typical: 125, note: 'Commercial, narrative, colour' },
      { label: 'Motion / VFX', low: 100, high: 250, typical: 150, note: 'Animation, compositing, 3D' }
    ],
    projects: [
      { name: 'Short-form social cut (per video)', range: '$150 - $800' },
      { name: 'YouTube long-form (10-20 min)', range: '$400 - $2,500' },
      { name: 'Brand commercial (60s)', range: '$2,500 - $20,000' },
      { name: 'Monthly editing retainer', range: '$2,000 - $10,000/mo' }
    ],
    drivers: [
      { title: 'Revision rounds', text: 'This is the whole game. Two rounds included, additional rounds billed hourly, is the standard that keeps effective rate stable. Without it, a profitable edit becomes a loss on round four.' },
      { title: 'Footage discipline', text: 'Unorganised, unlabelled, or over-shot footage adds hours before editing starts. Charging a media-management fee - or requiring a footage spec - recovers time that otherwise disappears.' },
      { title: 'Motion graphics', text: 'Animation and compositing price above straight assembly. Editors who can do both should quote them as distinct line items rather than folding motion work into an editing rate.' },
      { title: 'Volume retainers', text: 'Predictable monthly output is worth a discount on unit price and a premium on your calendar stability. Retainers also amortise the setup time that makes one-off short-form work marginal.' }
    ],
    mistakes: [
      'Offering unlimited revisions to win the first job, then setting that expectation permanently.',
      'Pricing per finished minute without a cap on source footage hours.',
      'Not billing for render, export, and delivery time on large-format projects.'
    ],
    faqs: [
      { q: 'What do freelance video editors charge per hour?', a: 'Mid-level US editors bill $55-$95/hour, senior editors $95-$175, and motion graphics or VFX specialists $100-$250. Many editors quote per finished video instead, with the hourly figure used privately to check the fee clears their floor.' },
      { q: 'How many revisions should a video edit include?', a: 'Two rounds is the widely used standard: one structural pass and one polish pass. Additional rounds are billed hourly. Writing this into the quote is the most effective protection against the scope creep that defines this field.' },
      { q: 'Should I charge per video or per hour?', a: 'Per video, once you can estimate reliably for a given format and client. Per-hour billing is safer for unfamiliar formats or clients with a history of vague direction. Either way, tie the price to a stated maximum of source footage.' },
      { q: 'How much is a YouTube editing retainer?', a: 'Monthly retainers commonly run $2,000-$10,000 depending on output volume, format length, and motion-graphics involvement. Price on deliverables per month rather than hours, and define what happens when the creator uploads more than the agreed cadence.' }
    ],
    related: ['photographer', 'illustrator', 'voice-actor', 'social-media-manager']
  },

  {
    slug: 'ux-designer',
    name: 'UX Designer',
    lower: 'UX designer',
    plural: 'UX designers',
    median: 100,
    nonBillablePct: 30,
    intro:
      'UX sits at the top of the design rate ladder because it is the discipline clients most often hire to reduce risk. A research phase that kills a bad feature before engineering builds it saves a multiple of its own cost, and that is a straightforward argument to make in a proposal.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 40, high: 70, typical: 55, note: 'Wireframes, UI production' },
      { label: 'Mid - 3-6 years', low: 75, high: 125, typical: 100, note: 'End-to-end flows, design systems' },
      { label: 'Senior - 7+ years', low: 125, high: 200, typical: 155, note: 'Research, strategy, stakeholders' },
      { label: 'Product / fractional lead', low: 175, high: 350, typical: 240, note: 'Owns product direction' }
    ],
    projects: [
      { name: 'UX audit + recommendations', range: '$2,500 - $12,000' },
      { name: 'End-to-end product flow', range: '$8,000 - $50,000' },
      { name: 'Design system build', range: '$10,000 - $60,000' },
      { name: 'Fractional design lead', range: '$6,000 - $20,000/mo' }
    ],
    drivers: [
      { title: 'Research inclusion', text: 'Designers who run user interviews and usability testing price well above those who only produce screens, because they are selling evidence rather than opinion.' },
      { title: 'Engineering fluency', text: 'Designers who can reason about feasibility, hand off cleanly, and work in the same tokens as the front-end team eliminate a whole category of rework, and that is worth a premium.' },
      { title: 'Business metrics', text: 'Framing work in activation, retention, or conversion terms moves the conversation from a design budget to a growth budget - a much larger pool.' },
      { title: 'Fractional arrangements', text: 'Two or three days a week as an embedded design lead pays materially better than project work and gives revenue predictability, at the cost of some independence.' }
    ],
    mistakes: [
      'Quoting a flat fee for discovery when the problem space is still undefined.',
      'Delivering screens without a research trail, then being unable to defend decisions in stakeholder review.',
      'Absorbing endless alignment meetings - on enterprise work these can exceed design time.'
    ],
    faqs: [
      { q: 'What is a freelance UX designer hourly rate?', a: 'Mid-level US UX designers bill $75-$125/hour, senior designers $125-$200, and fractional product design leads $175-$350. Research-capable designers sit consistently in the upper half of each band.' },
      { q: 'How do I price a UX audit?', a: 'UX audits typically run $2,500-$12,000 depending on product surface area and depth of testing. Scope it by number of flows reviewed and whether it includes moderated usability sessions, and deliver prioritised recommendations rather than a list of observations.' },
      { q: 'Is fractional UX work better paid than project work?', a: 'Usually yes on an annual basis. Fractional retainers of $6,000-$20,000/month provide predictable revenue and reduce the unpaid sales overhead that project-based designers carry, though they concentrate client risk.' },
      { q: 'Should UX designers charge for discovery?', a: 'Always. Discovery is where the highest-value decisions are made, and unpaid discovery both devalues the work and forces you to scope the build without information. Sell it as a small, separately priced first engagement.' }
    ],
    related: ['web-designer', 'graphic-designer', 'web-developer', 'data-analyst']
  },

  {
    slug: 'web-designer',
    name: 'Web Designer',
    lower: 'web designer',
    plural: 'web designers',
    median: 75,
    nonBillablePct: 32,
    intro:
      'Web design rates split sharply on one axis: whether you also build. Designers who hand off a Figma file compete on aesthetics; designers who ship a working, fast, editable site are selling a finished business asset and price accordingly.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 30, high: 55, typical: 42, note: 'Template customisation' },
      { label: 'Mid - 3-6 years', low: 60, high: 100, typical: 75, note: 'Custom design + build' },
      { label: 'Senior - 7+ years', low: 100, high: 165, typical: 125, note: 'Conversion-focused, multi-page' },
      { label: 'Conversion specialist', low: 130, high: 275, typical: 180, note: 'CRO, testing, revenue-linked' }
    ],
    projects: [
      { name: 'Landing page (design + build)', range: '$1,500 - $8,000' },
      { name: 'Small business site (5-8 pages)', range: '$3,500 - $18,000' },
      { name: 'Webflow / CMS build', range: '$5,000 - $30,000' },
      { name: 'Redesign + migration', range: '$8,000 - $50,000' }
    ],
    drivers: [
      { title: 'Design plus build', text: 'Bundling design and implementation removes the client’s biggest risk - the handoff gap - and typically supports a 40-60% higher total fee than design alone.' },
      { title: 'Conversion evidence', text: 'A designer who can show a before-and-after conversion number is selling revenue, not layout. This is the fastest route out of the commodity band.' },
      { title: 'CMS and handover quality', text: 'Sites the client’s marketing team can actually update without breaking are worth more, and generate fewer unpaid support requests later.' },
      { title: 'Performance and accessibility', text: 'Core Web Vitals and WCAG compliance are now procurement requirements for many buyers, and designers who deliver them by default avoid competing on price alone.' }
    ],
    mistakes: [
      'Quoting "a website" without fixing the page count and content-supply responsibility.',
      'Waiting on client copy indefinitely with no schedule clause - the single biggest cause of margin loss.',
      'Providing indefinite free tweaks after launch instead of a paid care plan.'
    ],
    faqs: [
      { q: 'How much does a freelance web designer charge?', a: 'Mid-level US web designers bill $60-$100/hour, with small business sites commonly quoted at $3,500-$18,000. Designers who also build and can demonstrate conversion improvements price at the top of the range or above it.' },
      { q: 'Why do website quotes vary so much?', a: 'Because "a website" describes anything from a styled template to a custom CMS build with content strategy, migration, and performance work. The controllable variables are page count, custom versus template, who writes the copy, and how many revision rounds are included.' },
      { q: 'Should I charge for a website care plan?', a: 'Yes. Monthly care plans of $100-$800 covering updates, backups, monitoring, and a small change allowance convert unpaid support requests into recurring revenue, and they are the main way independent designers build predictable income.' },
      { q: 'What if the client never sends the copy?', a: 'Put a content deadline in the contract with a stated consequence - the project pauses and re-enters the schedule at the next opening, or a hold fee applies. Stalled content is the most common reason a profitable web project turns unprofitable.' }
    ],
    related: ['ux-designer', 'graphic-designer', 'web-developer', 'seo-consultant']
  },

  {
    slug: 'social-media-manager',
    name: 'Social Media Manager',
    lower: 'social media manager',
    plural: 'social media managers',
    median: 50,
    nonBillablePct: 38,
    intro:
      'Social media management is the freelance role most often sold as a monthly retainer and most often underpriced, because the work is continuous rather than project-shaped. The always-on expectation - comments, DMs, a crisis at 9pm - is real labour that rarely appears in the quote.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 18, high: 35, typical: 25, note: 'Scheduling, community replies' },
      { label: 'Mid - 3-6 years', low: 40, high: 70, typical: 50, note: 'Content creation + strategy' },
      { label: 'Senior - 7+ years', low: 70, high: 125, typical: 90, note: 'Multi-channel, paid + organic' },
      { label: 'Strategy / paid specialist', low: 100, high: 200, typical: 135, note: 'Ad spend management, growth' }
    ],
    projects: [
      { name: 'Monthly management retainer', range: '$1,000 - $6,000/mo' },
      { name: 'Content strategy + calendar', range: '$1,500 - $7,000' },
      { name: 'Paid social management', range: '$1,500 - $8,000/mo' },
      { name: 'Launch campaign', range: '$3,000 - $20,000' }
    ],
    drivers: [
      { title: 'Content production', text: 'Managing channels is one job; shooting, designing, and editing the content is another. Bundling both at a management price is the most common underpricing in this field.' },
      { title: 'Paid media', text: 'Managing ad spend justifies a materially higher retainer, often quoted as a percentage of spend or a flat fee tied to budget tiers, because the client can attribute return directly.' },
      { title: 'Response-time commitments', text: 'Community management with a same-day reply guarantee is an availability product. Price it explicitly or it will quietly consume evenings and weekends.' },
      { title: 'Number of channels', text: 'Each additional platform adds format-specific production, not just reposting. Price per channel rather than offering "all your socials" as one number.' }
    ],
    mistakes: [
      'Quoting a retainer in hours, then being expected to be reachable outside them anyway.',
      'Including unlimited content creation inside a management fee.',
      'Not defining who owns crisis response and out-of-hours escalation.'
    ],
    faqs: [
      { q: 'What should a social media manager charge monthly?', a: 'Monthly retainers commonly run $1,000-$6,000 for organic management, and $1,500-$8,000 when paid media is included. Price by deliverables and channels rather than hours, since the work is continuous and hour-based retainers systematically undercount it.' },
      { q: 'How do I charge for content creation on top of management?', a: 'As a separate line item with a defined monthly quantity - for example 12 static posts and 8 short videos. Content production is typically the largest time cost, and folding it into a management fee is why many social retainers become unprofitable by month three.' },
      { q: 'Should I charge a percentage of ad spend?', a: 'A percentage (commonly 10-20%) works above a meaningful spend threshold, but for smaller budgets a flat fee tied to spend tiers is fairer to both sides, since a $2,000 budget requires nearly the same management effort as a $10,000 one.' },
      { q: 'How do I stop a social retainer becoming 24/7?', a: 'Define working hours, response-time targets, and an escalation path in the contract, and price out-of-hours coverage separately. Availability is the product clients undervalue most and freelancers give away most often.' }
    ],
    related: ['marketing-consultant', 'content-writer', 'video-editor', 'seo-consultant']
  },

  {
    slug: 'virtual-assistant',
    name: 'Virtual Assistant',
    lower: 'virtual assistant',
    plural: 'virtual assistants',
    median: 32,
    nonBillablePct: 22,
    intro:
      'Virtual assistance is the freelance field with the widest gap between what the market pays and what people charge. General admin is priced globally and compresses hard; specialised operational support - someone who owns a system rather than completes tasks - is a different market that most VAs never move into.',
    tiers: [
      { label: 'Entry - general admin', low: 12, high: 25, typical: 18, note: 'Inbox, scheduling, data entry' },
      { label: 'Mid - experienced', low: 25, high: 45, typical: 32, note: 'Project coordination, CRM' },
      { label: 'Senior - executive assistant', low: 45, high: 80, typical: 58, note: 'Owns calendar, travel, comms' },
      { label: 'Specialist / OBM', low: 60, high: 125, typical: 85, note: 'Operations, systems, hiring' }
    ],
    projects: [
      { name: 'Monthly part-time retainer (20h)', range: '$500 - $1,600/mo' },
      { name: 'Monthly retainer (40h)', range: '$1,000 - $3,000/mo' },
      { name: 'Systems setup project', range: '$800 - $5,000' },
      { name: 'Online business manager', range: '$2,500 - $9,000/mo' }
    ],
    drivers: [
      { title: 'Tool ownership', text: 'A VA who administers HubSpot, Notion, or a fulfilment stack - rather than working inside them - prices two to three times higher, because replacing them is disruptive.' },
      { title: 'Decision authority', text: 'Executing a checklist and owning an outcome are different products. The move from "task doer" to "runs this function" is the single largest rate jump available in this field.' },
      { title: 'Retainer packaging', text: 'Prepaid monthly blocks with a use-it-or-lose-it clause protect income and stop the calendar filling with unpredictable small requests.' },
      { title: 'Niche specialism', text: 'VAs who know one industry deeply - real estate transaction coordination, podcast production, e-commerce ops - escape the general-admin price floor entirely.' }
    ],
    mistakes: [
      'Competing on hourly price against a global general-admin market.',
      'Billing only "task time" while absorbing context-switching and client communication.',
      'Allowing scope to drift from the agreed function into everything the client dislikes doing.'
    ],
    faqs: [
      { q: 'What is a typical virtual assistant hourly rate?', a: 'US-based general VAs commonly bill $25-$45/hour, experienced executive assistants $45-$80, and online business managers $60-$125. General admin priced against a global market sits far lower, which is why specialisation matters more here than in most fields.' },
      { q: 'How do I raise my VA rate?', a: 'Move from tasks to ownership. Take responsibility for a defined function - inbox zero, CRM hygiene, launch coordination - with an agreed outcome, then price the function rather than the hours. Rate increases follow the change in what you are selling.' },
      { q: 'Should a VA charge hourly or by retainer?', a: 'Retainer, in most cases. Monthly prepaid blocks smooth income, reduce admin, and reflect the reality that availability itself has value. Hourly billing is reasonable for new clients until the workload pattern is clear.' },
      { q: 'What is an OBM and why does it pay more?', a: 'An online business manager runs operations - systems, contractors, processes, metrics - rather than executing tasks. It pays $2,500-$9,000/month because it removes management load from the owner rather than adding a task-taker.' }
    ],
    related: ['bookkeeper', 'social-media-manager', 'marketing-consultant', 'editor-proofreader']
  },

  {
    slug: 'translator',
    name: 'Translator',
    lower: 'translator',
    plural: 'translators',
    median: 45,
    nonBillablePct: 25,
    intro:
      'Translation is priced per word almost everywhere, which makes it one of the few fields where converting to a true hourly rate is genuinely revealing. Two projects at the same per-word rate can differ threefold in effective hourly pay depending on subject matter and source-text quality.',
    tiers: [
      { label: 'Entry - general', low: 18, high: 35, typical: 25, note: '$0.06-$0.10 per word' },
      { label: 'Mid - experienced', low: 35, high: 60, typical: 45, note: '$0.10-$0.16 per word' },
      { label: 'Senior - specialised', low: 60, high: 100, typical: 75, note: '$0.16-$0.28 per word' },
      { label: 'Certified / legal / medical', low: 80, high: 175, typical: 110, note: 'Sworn, regulated, liability-bearing' }
    ],
    projects: [
      { name: 'General document (per word)', range: '$0.08 - $0.16' },
      { name: 'Technical / medical (per word)', range: '$0.16 - $0.30' },
      { name: 'Certified document (per page)', range: '$25 - $75' },
      { name: 'Transcreation / marketing (hourly)', range: '$60 - $150/hr' }
    ],
    drivers: [
      { title: 'Language pair scarcity', text: 'Rates are set by supply. Common pairs into English compress hard; low-resource pairs and into-language work by native speakers in small markets hold much higher rates.' },
      { title: 'Liability and certification', text: 'Legal, medical, and sworn translation carry professional risk, and the price reflects the accountability rather than the difficulty.' },
      { title: 'Machine-translation post-editing', text: 'MTPE is now a separate, lower-priced product. Accepting MTPE rates for full translation work - or vice versa - is the most common pricing error in the field.' },
      { title: 'Transcreation', text: 'Marketing copy that must work culturally, not literally, is a creative service and should be billed hourly or by project, never per source word.' }
    ],
    mistakes: [
      'Quoting per source word on a badly written source text that needs restructuring.',
      'Accepting fuzzy-match discounts that do not reflect actual review time.',
      'Not charging a minimum fee for very short jobs, where setup dominates.'
    ],
    faqs: [
      { q: 'What is a good per-word translation rate?', a: 'General translation commonly runs $0.08-$0.16 per word, technical and medical work $0.16-$0.30, with certified documents often priced per page at $25-$75. Convert whichever you are offered into an hourly figure before accepting - dense source text can halve your effective rate.' },
      { q: 'How do I convert a per-word rate to an hourly rate?', a: 'Divide your realistic output in words per hour into the total fee. If you translate 500 words an hour at $0.12 per word, that is $60/hour before any unpaid research, formatting, or revision time - which is exactly the gap a true-rate calculation exposes.' },
      { q: 'Should I accept machine translation post-editing work?', a: 'Only at a rate that reflects the actual effort. Poor machine output can take longer to fix than translating from scratch. Review a sample before agreeing a per-word MTPE rate, and price full retranslation separately when the output warrants it.' },
      { q: 'Do translators charge a minimum fee?', a: 'Most experienced translators do - commonly the equivalent of 250-500 words. Short jobs carry the same file handling, terminology checking, and invoicing overhead as long ones, and without a minimum they are reliably unprofitable.' }
    ],
    related: ['content-writer', 'editor-proofreader', 'copywriter', 'voice-actor']
  },

  {
    slug: 'illustrator',
    name: 'Illustrator',
    lower: 'illustrator',
    plural: 'illustrators',
    median: 70,
    nonBillablePct: 35,
    intro:
      'Illustration is licensed, not sold, and that distinction is worth more than any hourly rate discussion. The same drawing earns a few hundred dollars as a blog header and several thousand as packaging artwork - the difference is entirely in the usage terms.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 25, high: 45, typical: 35, note: 'Spot illustration, simple assets' },
      { label: 'Mid - 3-6 years', low: 50, high: 90, typical: 70, note: 'Editorial, campaign, character' },
      { label: 'Senior - 7+ years', low: 90, high: 160, typical: 115, note: 'Distinct style, art direction' },
      { label: 'Advertising / publishing', low: 125, high: 300, typical: 180, note: 'Fee + broad usage licence' }
    ],
    projects: [
      { name: 'Spot illustration', range: '$150 - $900' },
      { name: 'Editorial full-page', range: '$500 - $3,500' },
      { name: 'Book cover', range: '$1,000 - $8,000' },
      { name: 'Packaging / campaign artwork', range: '$3,000 - $25,000' }
    ],
    drivers: [
      { title: 'Usage scope', text: 'Medium, territory, and duration set the price far more than drawing time. A regional one-year web licence and a worldwide perpetual packaging licence are different products from an identical illustration.' },
      { title: 'Exclusivity', text: 'Exclusive rights remove your ability to license the work again and should carry a substantial premium - commonly 50-100% over a standard licence.' },
      { title: 'Style distinctiveness', text: 'Illustrators hired for a recognisable style have no direct substitute, which is the strongest pricing position in any creative field.' },
      { title: 'Sketch rounds', text: 'Concept exploration is real work. Two sketch concepts included, additional concepts billed, keeps exploratory clients from consuming the margin.' }
    ],
    mistakes: [
      'Transferring full copyright when a limited licence was all the client needed.',
      'Quoting off drawing hours instead of usage value.',
      'Offering unlimited sketch concepts to win the commission.'
    ],
    faqs: [
      { q: 'How much should a freelance illustrator charge?', a: 'Mid-level US illustrators bill $50-$90/hour equivalent, with editorial full-page work at $500-$3,500 and packaging or campaign artwork at $3,000-$25,000. Illustration is priced by usage far more than by time, so hourly figures are best used as an internal floor.' },
      { q: 'Should I sell copyright or license my illustration?', a: 'Licence wherever possible. A licence limited by medium, territory, and duration preserves the ability to earn from the work again. Full copyright transfer should cost a large multiple of a standard licence, because it is a permanent sale of an asset.' },
      { q: 'How do I price illustration usage rights?', a: 'Price on three axes: where it appears (web, print, packaging, out-of-home), where in the world, and for how long. Broader on any axis means a higher fee, and the fee should be quoted separately from the creative work.' },
      { q: 'How many sketch concepts should I include?', a: 'Two is standard, with further concepts billed at an agreed rate. Concept work is where exploratory clients consume the most time, and an explicit limit is what keeps a fairly priced commission profitable.' }
    ],
    related: ['graphic-designer', 'photographer', 'video-editor', 'web-designer']
  },

  {
    slug: 'bookkeeper',
    name: 'Bookkeeper',
    lower: 'bookkeeper',
    plural: 'bookkeepers',
    median: 50,
    nonBillablePct: 25,
    intro:
      'Bookkeeping has moved decisively from hourly to fixed monthly pricing, and the freelancers who made that switch earn considerably more. Automation made the work faster, which punishes anyone still billing by the hour for the same result.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 22, high: 40, typical: 30, note: 'Data entry, reconciliation' },
      { label: 'Mid - 3-6 years', low: 40, high: 70, typical: 50, note: 'Full-cycle, payroll, AP/AR' },
      { label: 'Senior - 7+ years', low: 70, high: 120, typical: 90, note: 'Advisory, cleanups, multi-entity' },
      { label: 'Fractional controller / CFO', low: 110, high: 275, typical: 165, note: 'Forecasting, board reporting' }
    ],
    projects: [
      { name: 'Monthly bookkeeping (small biz)', range: '$300 - $1,200/mo' },
      { name: 'Monthly (mid-size, payroll)', range: '$1,000 - $3,500/mo' },
      { name: 'Books cleanup / catch-up', range: '$800 - $8,000' },
      { name: 'Fractional controller', range: '$2,500 - $12,000/mo' }
    ],
    drivers: [
      { title: 'Fixed-fee packaging', text: 'Value pricing by transaction volume and account count - not hours - lets automation improve your margin instead of cutting your invoice.' },
      { title: 'Advisory attachment', text: 'Cash-flow forecasting and monthly review calls turn a compliance service into a decision service, and roughly double typical engagement value.' },
      { title: 'Cleanup work', text: 'Catch-up and remediation engagements are urgent, unpleasant, and command premium pricing. They are also the most reliable route into a long-term monthly client.' },
      { title: 'Industry specialism', text: 'Knowing the quirks of one vertical - restaurants, construction, e-commerce, agencies - shortens onboarding and supports a higher fixed fee.' }
    ],
    mistakes: [
      'Billing hourly while automation steadily reduces the hours you can bill.',
      'Not repricing when a client’s transaction volume grows past the original tier.',
      'Absorbing "quick questions" that are really unpaid advisory work.'
    ],
    faqs: [
      { q: 'What do freelance bookkeepers charge?', a: 'Mid-level US bookkeepers bill $40-$70/hour, though most now price monthly: $300-$1,200 for a small business and $1,000-$3,500 with payroll and higher transaction volume. Fractional controllers charge $2,500-$12,000 per month.' },
      { q: 'Should bookkeepers charge hourly or a monthly fee?', a: 'Monthly fixed fee. Bookkeeping is recurring and increasingly automated, so hourly billing means your income falls as your systems improve. Price on transaction volume, number of accounts, and payroll complexity, and review the tier annually.' },
      { q: 'How do I price a books cleanup project?', a: 'Assess the number of months and transactions first, and quote a fixed remediation fee - commonly $800-$8,000. Never quote a cleanup before reviewing the file; the variance between "a few missed months" and genuine disorder is enormous.' },
      { q: 'When should I raise a bookkeeping client’s fee?', a: 'When transaction volume, entity count, or scope crosses the tier you priced. Build an annual review into the engagement letter so increases are expected and tied to measurable growth rather than negotiated from scratch.' }
    ],
    related: ['virtual-assistant', 'data-analyst', 'marketing-consultant', 'management-consultant']
  },

  {
    slug: 'seo-consultant',
    name: 'SEO Consultant',
    lower: 'SEO consultant',
    plural: 'SEO consultants',
    median: 110,
    nonBillablePct: 35,
    intro:
      'SEO pricing is unusually bimodal. Low-cost providers sell activity - reports, backlinks, a monthly checklist - while the top of the market sells revenue attribution. There is very little in between, and moving from one to the other is a repositioning, not a rate increase.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 35, high: 65, typical: 48, note: 'On-page, audits, reporting' },
      { label: 'Mid - 3-6 years', low: 70, high: 125, typical: 95, note: 'Strategy + technical + content' },
      { label: 'Senior - 7+ years', low: 125, high: 225, typical: 165, note: 'Enterprise, migrations, growth' },
      { label: 'Technical specialist', low: 150, high: 350, typical: 225, note: 'Large-scale, JS SEO, migrations' }
    ],
    projects: [
      { name: 'Technical SEO audit', range: '$1,500 - $15,000' },
      { name: 'Monthly retainer (SMB)', range: '$1,500 - $6,000/mo' },
      { name: 'Monthly retainer (enterprise)', range: '$6,000 - $30,000/mo' },
      { name: 'Site migration oversight', range: '$5,000 - $40,000' }
    ],
    drivers: [
      { title: 'Revenue attribution', text: 'Consultants who report on organic revenue rather than rankings are budgeted against growth targets, not marketing overhead - an entirely different price ceiling.' },
      { title: 'Technical depth', text: 'JavaScript rendering, faceted navigation, log-file analysis, and migration risk are scarce skills with very few credible providers, and they price accordingly.' },
      { title: 'Migration risk', text: 'A botched migration can erase years of organic traffic. Overseeing one is insurance, and it is priced like insurance.' },
      { title: 'Implementation capacity', text: 'Recommending changes pays a fraction of implementing them. Consultants who can ship the fixes themselves capture far more of the engagement value.' }
    ],
    mistakes: [
      'Guaranteeing rankings, which caps your credibility with the buyers who pay the most.',
      'Retainers defined by deliverables (reports, posts) rather than outcomes.',
      'Not charging for the strategy work given away during the sales process.'
    ],
    faqs: [
      { q: 'What do SEO consultants charge per hour?', a: 'Mid-level US SEO consultants bill $70-$125/hour, senior consultants $125-$225, and technical specialists up to $350. Monthly retainers run $1,500-$6,000 for small business work and $6,000-$30,000 at enterprise scale.' },
      { q: 'How much should an SEO audit cost?', a: 'Technical audits range from $1,500 for a small site to $15,000 or more for a large, complex one. Price by crawl size, template count, and whether the deliverable includes prioritised implementation guidance or just findings.' },
      { q: 'Should SEO be a retainer or a project?', a: 'Both have a place: a project for audits and migrations, a retainer for ongoing strategy and implementation. Retainers should be defined by an agreed scope of work and outcome targets, not by an hours bucket, which invites scope creep.' },
      { q: 'Can I charge based on results?', a: 'Performance components work when attribution is clean and you control implementation. A base retainer plus an upside tied to organic revenue is defensible; pure pay-on-ranking arrangements are not, because rankings are neither owned nor stable.' }
    ],
    related: ['marketing-consultant', 'content-writer', 'copywriter', 'web-developer']
  },

  {
    slug: 'marketing-consultant',
    name: 'Marketing Consultant',
    lower: 'marketing consultant',
    plural: 'marketing consultants',
    median: 120,
    nonBillablePct: 40,
    intro:
      'Marketing consulting carries the highest unpaid overhead of any field on this list. Proposals, discovery calls, and pitch decks that never convert routinely consume 30-45% of the working week, which is why headline rates look high and take-home often does not match.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 40, high: 75, typical: 55, note: 'Campaign execution, channels' },
      { label: 'Mid - 3-6 years', low: 80, high: 145, typical: 110, note: 'Strategy + execution ownership' },
      { label: 'Senior - 7+ years', low: 145, high: 275, typical: 190, note: 'Go-to-market, positioning' },
      { label: 'Fractional CMO', low: 200, high: 450, typical: 300, note: 'Exec-level, board-facing' }
    ],
    projects: [
      { name: 'Marketing strategy engagement', range: '$5,000 - $35,000' },
      { name: 'Go-to-market plan', range: '$8,000 - $60,000' },
      { name: 'Monthly advisory retainer', range: '$3,000 - $15,000/mo' },
      { name: 'Fractional CMO', range: '$8,000 - $30,000/mo' }
    ],
    drivers: [
      { title: 'Seniority of the room', text: 'Advising a founder or board prices several times higher than executing for a marketing manager, even when the underlying analysis is similar.' },
      { title: 'Category expertise', text: 'Deep knowledge of one category - B2B SaaS, DTC, marketplaces - shortens the learning curve and removes the price comparison to generalists.' },
      { title: 'Unpaid sales overhead', text: 'Every unconverted proposal is a cost carried by the projects that do close. Tracking this honestly is what separates a real effective rate from a headline rate.' },
      { title: 'Fractional arrangements', text: 'A recurring exec-level retainer removes the constant pitching cycle and is usually the highest-earning structure available in this field.' }
    ],
    mistakes: [
      'Giving away the strategic thinking in the pitch, so the client no longer needs the engagement.',
      'Pricing advisory retainers on hours, when the value is judgement and availability.',
      'Ignoring the true cost of business development when calculating whether a rate is working.'
    ],
    faqs: [
      { q: 'What does a freelance marketing consultant charge?', a: 'Mid-level US marketing consultants bill $80-$145/hour, senior consultants $145-$275, and fractional CMOs $200-$450. Monthly advisory retainers commonly run $3,000-$15,000, with fractional CMO arrangements at $8,000-$30,000.' },
      { q: 'How do I account for unpaid pitching time?', a: 'Treat it as a non-billable share of the week and divide your income target by billable hours only. If 35% of your week goes to business development, your quoted rate needs to be roughly 55% higher than a naive hours calculation suggests.' },
      { q: 'Should I offer a fixed-price strategy engagement?', a: 'Yes, for well-defined deliverables like a go-to-market plan or positioning project. Fixed pricing lets you capture the value of experience rather than being paid for the hours it happens to take, provided the scope boundary is explicit.' },
      { q: 'What is a fractional CMO worth?', a: 'Typically $8,000-$30,000 per month for one to three days a week. The arrangement is priced against the cost of a full-time executive hire, not against an hourly consulting rate - which is precisely why it pays better.' }
    ],
    related: ['seo-consultant', 'management-consultant', 'social-media-manager', 'copywriter']
  },

  {
    slug: 'data-analyst',
    name: 'Data Analyst',
    lower: 'data analyst',
    plural: 'data analysts',
    median: 90,
    nonBillablePct: 27,
    intro:
      'Freelance data work is priced on how far downstream you sit. Cleaning and dashboarding is a well-supplied market; building the model that changes a pricing decision or a forecast is not, and the two rates differ by a factor of three.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 35, high: 60, typical: 45, note: 'Reporting, spreadsheets, dashboards' },
      { label: 'Mid - 3-6 years', low: 65, high: 115, typical: 90, note: 'SQL, pipelines, BI, analysis' },
      { label: 'Senior - 7+ years', low: 115, high: 200, typical: 150, note: 'Modelling, experimentation' },
      { label: 'ML / data engineering', low: 140, high: 300, typical: 200, note: 'Production systems, ML pipelines' }
    ],
    projects: [
      { name: 'Dashboard / BI build', range: '$2,500 - $20,000' },
      { name: 'Data pipeline / warehouse setup', range: '$8,000 - $60,000' },
      { name: 'Analysis engagement', range: '$3,000 - $25,000' },
      { name: 'Ongoing analytics retainer', range: '$2,000 - $12,000/mo' }
    ],
    drivers: [
      { title: 'Decision proximity', text: 'Analysis that feeds a pricing, inventory, or hiring decision is budgeted against the value of that decision, not against a reporting line item.' },
      { title: 'Production responsibility', text: 'Anything that runs unattended - pipelines, scheduled models, alerting - carries operational risk and prices well above ad-hoc analysis.' },
      { title: 'Domain knowledge', text: 'Understanding the business - unit economics, churn definitions, attribution - is scarcer than the technical skill and is what clients actually struggle to hire.' },
      { title: 'Data quality reality', text: 'Most engagements spend far more time on cleaning than anticipated. Scoping a paid discovery phase before the fixed-price build prevents that from eating the margin.' }
    ],
    mistakes: [
      'Fixed-bidding before seeing the actual data, which is almost always worse than described.',
      'Building dashboards nobody uses because the decision question was never defined.',
      'Not charging for maintenance of pipelines that quietly become business-critical.'
    ],
    faqs: [
      { q: 'What is a freelance data analyst hourly rate?', a: 'Mid-level US freelance data analysts bill $65-$115/hour, senior analysts $115-$200, and ML or data engineering specialists $140-$300. Rates track how directly the work feeds a business decision rather than the tooling involved.' },
      { q: 'How do I scope a data project when the data is a mess?', a: 'Sell a short paid discovery phase first - typically a few days - to profile the data and confirm feasibility, then quote the build with real information. Fixed-bidding unseen data is the fastest way to lose money in this field.' },
      { q: 'Should I charge for dashboard maintenance?', a: 'Yes. Anything running on a schedule needs monitoring, and pipelines break when upstream systems change. A maintenance retainer of $500-$3,000/month is standard and prevents unpaid emergency work.' },
      { q: 'Does specialising in one tool raise my rate?', a: 'Somewhat, but domain specialisation raises it more. Being the analyst who understands subscription economics or supply-chain data is more defensible than being the analyst who knows a particular BI tool.' }
    ],
    related: ['web-developer', 'bookkeeper', 'management-consultant', 'ux-designer']
  },

  {
    slug: 'mobile-app-developer',
    name: 'Mobile App Developer',
    lower: 'mobile app developer',
    plural: 'mobile app developers',
    median: 95,
    nonBillablePct: 28,
    intro:
      'Mobile development carries costs desktop web does not: store review cycles, device fragmentation, OS version support, and release management that continues long after "done." Quotes that price only the build reliably miss 20-30% of the real work.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 35, high: 65, typical: 48, note: 'Simple apps, no-code, small features' },
      { label: 'Mid - 3-6 years', low: 70, high: 120, typical: 95, note: 'Native or React Native, APIs' },
      { label: 'Senior - 7+ years', low: 120, high: 190, typical: 150, note: 'Architecture, performance, release' },
      { label: 'Platform specialist', low: 150, high: 300, typical: 210, note: 'Payments, offline sync, hardware' }
    ],
    projects: [
      { name: 'MVP app (single platform)', range: '$15,000 - $60,000' },
      { name: 'Cross-platform production app', range: '$40,000 - $200,000' },
      { name: 'Feature addition to existing app', range: '$5,000 - $30,000' },
      { name: 'Maintenance + release retainer', range: '$2,000 - $12,000/mo' }
    ],
    drivers: [
      { title: 'Store and release overhead', text: 'App review, signing, provisioning, staged rollout, and crash triage are recurring costs. Price them explicitly rather than absorbing them as "part of shipping."' },
      { title: 'OS version support', text: 'Every additional supported OS version or device class multiplies test surface. Naming the support matrix in the quote is what makes it defensible.' },
      { title: 'Backend ownership', text: 'Apps that need auth, sync, push, and an API are two projects, not one. Scoping them together - and pricing them together - avoids the most common quoting mistake here.' },
      { title: 'Post-launch reality', text: 'Mobile apps require ongoing OS-compatibility work whether or not features change. A maintenance retainer is not optional, and clients accept this once it is explained.' }
    ],
    mistakes: [
      'Quoting an app build without the backend it obviously requires.',
      'Treating store submission and rejection cycles as unbillable.',
      'Handing over an app with no maintenance agreement, then doing free OS-update fixes for a year.'
    ],
    faqs: [
      { q: 'What do freelance mobile app developers charge?', a: 'Mid-level US mobile developers bill $70-$120/hour, senior developers $120-$190, and platform specialists up to $300. MVP builds commonly run $15,000-$60,000 on a single platform, with full production apps considerably higher.' },
      { q: 'How much does it cost to build an app?', a: 'A focused MVP typically runs $15,000-$60,000, and a full cross-platform production app $40,000-$200,000. The variance is driven by backend requirements, number of platforms, integrations, and design fidelity rather than screen count.' },
      { q: 'Should I charge for app maintenance?', a: 'Yes - mobile apps degrade without maintenance because operating systems change underneath them. Retainers of $2,000-$12,000/month covering OS compatibility, crash triage, and store releases are standard and protect you from unpaid emergency work.' },
      { q: 'React Native or native - does it change my rate?', a: 'Not much per hour, but it changes total project value. Cross-platform work often carries a lower total fee for two platforms, while genuinely native expertise commands a premium on performance-sensitive or hardware-integrated apps.' }
    ],
    related: ['web-developer', 'ux-designer', 'data-analyst', 'web-designer']
  },

  {
    slug: 'voice-actor',
    name: 'Voice Actor',
    lower: 'voice actor',
    plural: 'voice actors',
    median: 125,
    nonBillablePct: 45,
    intro:
      'Voice work is priced per session and per usage, almost never per hour, and the unpaid load is enormous - auditions consume more time than paid recording for most working voice actors. A true-rate calculation here is genuinely sobering.',
    tiers: [
      { label: 'Entry - 0-2 years', low: 35, high: 80, typical: 55, note: 'Small e-learning, indie projects' },
      { label: 'Mid - 3-6 years', low: 90, high: 175, typical: 125, note: 'Corporate, explainer, audiobook' },
      { label: 'Senior - 7+ years', low: 175, high: 400, typical: 250, note: 'Commercial, character, national' },
      { label: 'Broadcast / national', low: 350, high: 1500, typical: 650, note: 'Session fee + usage residuals' }
    ],
    projects: [
      { name: 'Explainer video (up to 2 min)', range: '$250 - $1,200' },
      { name: 'E-learning module (per finished hour)', range: '$250 - $1,000' },
      { name: 'Audiobook (per finished hour)', range: '$150 - $500' },
      { name: 'National commercial', range: '$2,000 - $15,000+' }
    ],
    drivers: [
      { title: 'Usage and territory', text: 'The session fee is the smaller half of a commercial booking. Broadcast, territory, and licence duration set the real price, and non-union work still follows the same logic.' },
      { title: 'Audition ratio', text: 'Booking one job in twenty means nineteen unpaid recordings. Any honest rate calculation for voice work must divide income by total hours, not session hours.' },
      { title: 'Studio and engineering', text: 'Home studio build, treatment, maintenance, and self-editing are real costs. Rates that ignore them are effectively subsidising the client’s production budget.' },
      { title: 'Pickups policy', text: 'Free retakes for script changes - as opposed to performance issues - is a common and costly giveaway. Separate the two in writing.' }
    ],
    mistakes: [
      'Quoting a flat fee for a commercial without specifying usage term and territory.',
      'Including unlimited pickups regardless of whether the script changed.',
      'Not counting audition time when judging whether the work is actually paying.'
    ],
    faqs: [
      { q: 'How much do freelance voice actors charge?', a: 'Mid-level voice actors bill $90-$175 per session hour equivalent, with explainer videos at $250-$1,200, e-learning at $250-$1,000 per finished hour, and national commercials from $2,000 upward plus usage. Session fee and usage licence are priced separately.' },
      { q: 'How do I price voiceover usage rights?', a: 'By medium, territory, and duration - the same structure as illustration or photography licensing. A one-year regional web usage and a two-year national broadcast usage are very different products from an identical recording.' },
      { q: 'Should I count audition time in my rate?', a: 'Absolutely. Auditions are typically the largest single time cost in voice work. Dividing annual income by total hours worked - including auditions, self-editing, and studio maintenance - gives the only rate figure that reflects reality.' },
      { q: 'Do voice actors charge for pickups?', a: 'For performance-related retakes, usually not. For script changes, yes - that is new work. Separating the two in the agreement is standard practice and avoids an open-ended commitment.' }
    ],
    related: ['video-editor', 'photographer', 'translator', 'editor-proofreader']
  },

  {
    slug: 'editor-proofreader',
    name: 'Editor / Proofreader',
    lower: 'editor',
    plural: 'editors and proofreaders',
    median: 50,
    nonBillablePct: 25,
    intro:
      'Editing rates are almost always quoted per word or per page, which hides the variable that matters most: manuscript quality. The same per-word rate can be excellent on clean copy and well below minimum wage on a rough draft, which is why experienced editors sample before quoting.',
    tiers: [
      { label: 'Entry - proofreading', low: 20, high: 35, typical: 26, note: 'Typos, consistency, formatting' },
      { label: 'Mid - copy editing', low: 35, high: 65, typical: 48, note: 'Grammar, clarity, style guide' },
      { label: 'Senior - line / substantive', low: 60, high: 110, typical: 80, note: 'Structure, voice, rewriting' },
      { label: 'Developmental editing', low: 85, high: 175, typical: 120, note: 'Story, argument, restructuring' }
    ],
    projects: [
      { name: 'Proofreading (per word)', range: '$0.01 - $0.03' },
      { name: 'Copy editing (per word)', range: '$0.02 - $0.05' },
      { name: 'Line editing (per word)', range: '$0.04 - $0.09' },
      { name: 'Developmental edit (book)', range: '$1,500 - $10,000' }
    ],
    drivers: [
      { title: 'Manuscript condition', text: 'Always sample 1,000-2,000 words before quoting. Editing speed varies by a factor of three or more with draft quality, and a per-word rate set blind is a coin flip.' },
      { title: 'Edit level', text: 'Proofreading, copy editing, line editing, and developmental editing are four different products at four price points. Clients routinely request one and expect another.' },
      { title: 'Subject expertise', text: 'Academic, legal, medical, and technical editing price well above general work, because domain fluency is what makes the edit trustworthy.' },
      { title: 'Turnaround pressure', text: 'Rush work displaces scheduled work. A 25-50% rush surcharge is standard and expected in publishing.' }
    ],
    mistakes: [
      'Quoting per word without sampling the manuscript first.',
      'Silently upgrading a proofread into a line edit because the text needed it.',
      'Not setting a query limit on developmental work, where author dialogue can be unbounded.'
    ],
    faqs: [
      { q: 'What do freelance editors charge?', a: 'US editors commonly bill $35-$65/hour for copy editing, $60-$110 for line and substantive editing, and $85-$175 for developmental work. Per-word equivalents run roughly $0.01-$0.03 for proofreading up to $0.04-$0.09 for line editing.' },
      { q: 'How do I quote an editing project fairly?', a: 'Sample 1,000-2,000 words, time yourself, extrapolate to the full length, then multiply by your target hourly rate. Quote that as a flat fee with the edit level stated explicitly, so the scope cannot drift upward during the job.' },
      { q: 'What is the difference between proofreading and copy editing?', a: 'Proofreading catches errors in near-final text - typos, consistency, formatting. Copy editing corrects grammar, usage, and style against a guide. Line editing reworks sentences for clarity and voice, and developmental editing addresses structure and argument.' },
      { q: 'Should I charge a rush fee?', a: 'Yes, commonly 25-50%. Rush work displaces scheduled projects and compresses the quality checks that make editing valuable, and it is standard practice in publishing to price it separately.' }
    ],
    related: ['content-writer', 'copywriter', 'translator', 'virtual-assistant']
  },

  {
    slug: 'management-consultant',
    name: 'Management Consultant',
    lower: 'management consultant',
    plural: 'management consultants',
    median: 175,
    nonBillablePct: 42,
    intro:
      'Independent management consulting has the highest headline rates in freelancing and some of the lowest utilisation. A $250/hour consultant billing 45% of a working year earns less than a $130/hour specialist billing 75% - which is the whole argument for calculating a true rate rather than admiring a headline one.',
    tiers: [
      { label: 'Entry - independent', low: 65, high: 120, typical: 90, note: 'Analysis, research, PMO support' },
      { label: 'Mid - 3-6 years independent', low: 125, high: 225, typical: 175, note: 'Owns workstreams, client-facing' },
      { label: 'Senior - ex-firm partner track', low: 225, high: 450, typical: 310, note: 'Board-level, transformation' },
      { label: 'Niche expert', low: 300, high: 750, typical: 450, note: 'Regulatory, M&A, turnaround' }
    ],
    projects: [
      { name: 'Diagnostic / assessment', range: '$10,000 - $60,000' },
      { name: 'Transformation workstream', range: '$40,000 - $250,000' },
      { name: 'Advisory retainer', range: '$5,000 - $25,000/mo' },
      { name: 'Board / expert advisory day', range: '$2,500 - $10,000/day' }
    ],
    drivers: [
      { title: 'Utilisation, not rate', text: 'The binding constraint is billable days per year, not the day rate. Consultants who solve pipeline consistency out-earn those who only push rates up.' },
      { title: 'Firm-brand substitute', text: 'Independents are priced against what a named firm would charge for the same scope. Anchoring to that comparison rather than to an hourly wage is the core pricing move.' },
      { title: 'Scarcity of the specific problem', text: 'Regulatory response, turnaround, and post-merger integration have urgent buyers and thin supply, which supports the highest rates in the field.' },
      { title: 'Day rates over hourly', text: 'Senior consulting is bought in days and weeks. Hourly billing signals a junior engagement model and invites line-item scrutiny.' }
    ],
    mistakes: [
      'Optimising the rate while ignoring utilisation - the number that actually determines annual income.',
      'Extensive unpaid proposal work on opportunities that were never real.',
      'Accepting scope defined by the client’s internal politics rather than by the problem.'
    ],
    faqs: [
      { q: 'What do independent management consultants charge?', a: 'Independent consultants commonly bill $125-$225/hour at mid-level and $225-$450 at senior level, with niche experts higher. Most senior work is quoted as a day rate of $2,500-$10,000 or as a fixed-scope engagement rather than hourly.' },
      { q: 'Why does my high hourly rate not translate into high income?', a: 'Because utilisation dominates. Consulting carries heavy unpaid business development - often 40% of the week - so a high rate applied to few billable days can lose to a lower rate applied consistently. Model both against realistic billable days.' },
      { q: 'Should I charge a day rate or hourly?', a: 'A day rate for anything senior. Days match how consulting work is actually bought and consumed, avoid line-item scrutiny of individual hours, and signal an engagement model rather than a staffing arrangement.' },
      { q: 'How do I price a fixed-scope consulting engagement?', a: 'Estimate the days required, apply your day rate, add a contingency for stakeholder complexity, and anchor the total against what a consulting firm would charge for the same scope - not against an hourly wage calculation.' }
    ],
    related: ['marketing-consultant', 'data-analyst', 'bookkeeper', 'seo-consultant']
  }
];

export const BY_SLUG = Object.fromEntries(PROFESSIONS.map(p => [p.slug, p]));
