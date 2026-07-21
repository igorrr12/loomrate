# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Loomrate is a **static, client-side-only** freelance rate/quote calculator and marketing site (see README.md for product description). No build step, no backend server, no framework — every page is a self-contained `.html` file with inline `<style>` and `<script>` blocks. Deployed to Vercel as static files (`vercel.json`: clean URLs, no trailing slash; `loomrate.com` redirects permanently to `www.loomrate.com`).

There is no `package.json`, bundler, linter, or test suite for the site itself. "Testing" means opening the HTML files in a browser or running a local static server and exercising the UI manually:

```bash
python3 -m http.server 8000   # or: npx serve .
```
fetch()/auth flows behave better over `http://localhost` than `file://`.

## Site structure

- `index.html` — landing/marketing page with an interactive preview slider and auth modal.
- `calculator.html` — the actual calculator/quote planner app: charts, CSV/PDF export, premium gating, saved projects.
- `salary-to-hourly.html`, `freelance-vs-employee.html`, `quarterly-tax-estimator.html`, `day-rate-calculator.html` — single-purpose SEO calculator tools, lighter than `calculator.html`.
- `tools.html` — hub/index page linking the single-purpose tools above.
- `faq.html`, `glossary.html` — SEO content pages (FAQ accordion, term glossary).
- `blog/` — static blog posts + `blog/index.html` listing page.
- `rates/` — **generated**, do not hand-edit. 20 profession rate pages (`rates/<slug>-hourly-rate.html`) plus the `rates/index.html` hub. Source of truth is `scripts/rates-data.mjs`; see "Generated pages" below.
- `about.html`, `methodology.html` — **generated** trust/E-E-A-T pages (who publishes this, how the rate bands and formulas are derived). Every `rates/*` page links to both.
- `config.js` — runtime config (Supabase URL/anon key, Lemon Squeezy checkout URL, `DEV_MODE_PREMIUM` flag).
- `sitemap.xml` — **generated** by `scripts/build-sitemap.mjs`; never edit by hand. `robots.txt` is hand-maintained.
- `assets/loomrate-enhance.css` + `assets/loomrate-enhance.js` — **shared visual layer**, linked (via `/assets/...`) on every HTML page right before `</head>`. Loads *after* each page's inline `<style>`, so it overrides the design tokens site-wide. **This file is the source of truth for the colour palette** ("Verdant Capital" — premium near-black + vivid emerald/lime accent + gold secondary; the per-page inline `:root`/`[data-theme="dark"]` amber/navy values are legacy and overridden here). It also adds button sheen, card depth/hover, gradient headings, focus rings, scrollbar, scroll-reveal. For any site-wide *visual or palette* change, edit this file, not every page. Note the `--on-accent` token: text colour for fills on the now-vivid accent (white on light, near-black on dark) — applied to `.btn-primary`/`.calc-tab.active` etc. The JS reveal is defensive (classes are JS-added, never in static HTML) and ignores `calculator.html`. New pages must add the same `<link>`/`<script>` before `</head>`.
- `assets/loomrate-home.css` + `assets/loomrate-home.js` — **flagship homepage only** (linked just on `index.html`; activated by `<body class="hx-home">`). The dramatic landing experience: sticky glass nav, oversized hero, aurora background, glass "live preview" dashboard, bento features, count-up stats, parallax. All classes are `hx-`-prefixed and scoped under `body.hx-home` so they never leak to other pages. The interactive-preview widget keeps its original `preview_*` IDs (driven by `updatePreview()` in index.html's inline script); `#landing_page` must stay (its fade-out is triggered by `launchApp()`).

## Generated pages (`scripts/`)

The deployed site is still plain static HTML with no build step — but some pages are now **authored via generator scripts and their output is committed**. Node 18+ (`node scripts/<name>.mjs`), no dependencies, nothing to install.

| Script | What it does |
|---|---|
| `build-rate-pages.mjs` | Writes all of `rates/` from `rates-data.mjs`. |
| `build-content-pages.mjs` | Writes `about.html` + `methodology.html`. |
| `build-sitemap.mjs` | Rewrites `sitemap.xml` by discovering `.html` on disk; `lastmod` comes from each file's last git commit date. |
| `shell.mjs` | Shared `<head>`, design tokens, header/footer, theme JS for all generated pages. Not run directly. |
| `rates-data.mjs` | The rate bands and per-profession copy. **Edit this, not the HTML.** |
| `audit.mjs` | Site-wide SEO/integrity check. Exits non-zero on errors. |
| `audit-design.mjs` | Design-tell check: em/en dashes, banned display serifs, gradient text, scroll cues, 3-equal-column grids. |
| `deslop.mjs` | Mechanical de-slop over HTML **and** the generator sources: dashes, font stack, gradient headings, side-stripe borders. Idempotent. |
| `version-assets.mjs` | Stamps `?v=<content-hash>` on the shared `/assets/*` links. **Run last.** |
| `patch-footers.mjs`, `patch-blog-related.mjs`, `patch-tool-content.mjs` | One-shot, **idempotent** patchers that inject shared blocks into the hand-written pages (footer link set, blog related-links, tool-page explainer + FAQ). Safe to re-run; they no-op when the block is already present. |

**Editing rules:** never hand-edit anything under `rates/`, or `about.html` / `methodology.html` / `sitemap.xml` — regenerate instead. To change site-wide styling of generated pages, edit `shell.mjs` then re-run both builders.

After any content change, run:

```bash
node scripts/build-rate-pages.mjs && node scripts/build-content-pages.mjs
node scripts/build-sitemap.mjs
node scripts/version-assets.mjs   # must run after the generators
node scripts/audit.mjs            # must print "No errors."
node scripts/audit-design.mjs
```

Order matters: the generators rewrite HTML, so `version-assets.mjs` has to re-stamp afterwards or the pages ship pointing at unversioned asset URLs.

## Design conventions

The visual language is **"ledger"**: this product answers money questions, so it is set like a financial document rather than a SaaS advertisement. `assets/loomrate-enhance.css` is the whole system and is the file to edit for anything site-wide.

- **Rules, not boxes.** Hairline rules and whitespace do the grouping. A `.card` is reserved for genuinely interactive surfaces (the calculators), where elevation means "this is an instrument you operate". Reference content uses `.panel`, which has no border at all. Boxing every block flattens hierarchy into a pile of widgets.
- **Numbers are the hierarchy.** Every figure gets `tabular-nums` so columns align. The answer in each calculator is the largest type on the page and the only accent fill.
- **One accent, functional only.** Emerald means action, active, or positive. It is never ambient. Gold is a legacy token; do not reintroduce it as decoration.
- **No ambient decoration.** No drifting gradient blobs, no grain overlay, no backdrop-blur outside modals, no light-sweep on buttons, no hover levitation, no glow. These were removed deliberately; `body::before`/`::after` animation is neutralised centrally.
- **Left-aligned mastheads.** Generated pages align every block to one left edge. A centred header breaks the edge everything else aligns to.
- **No uppercase tracked micro-labels.** Field labels, table headers, and tab labels are sentence case. The tracked all-caps kicker is the single most saturated AI-design tell.
- Body copy sits at 72ch; display headings clamp at 3.6rem with tracking no tighter than -0.035em.

These are the rules the audits enforce.

- **One typeface.** Manrope, weights 400-800, for both display and body. Two geometric sans-serifs side by side give no contrast axis, so hierarchy comes from weight and size instead. A single family is also one font request rather than two.
- **No em or en dashes** anywhere in visible copy. Use a spaced hyphen. This is the most recognisable machine-writing signature and `audit-design.mjs` counts them.
- **No gradient-filled text.** Accent spans use solid `var(--accent)`.
- **No side-stripe borders.** A thick coloured `border-left` as an accent is banned; use a full hairline border plus a background tint.
- `--text-muted` is pinned to a value that clears WCAG AA (4.5:1) against `--bg`, `--card` **and** `--card-raised`. Re-check the contrast maths before darkening it.
- Assets under `/assets/` are served `immutable` for a year, which is only safe because `version-assets.mjs` content-hashes the URLs.

`audit.mjs` is the guardrail worth keeping green — it catches broken internal links, canonical/`<title>` mismatches, duplicate titles or descriptions, invalid JSON-LD, missing pre-paint theme scripts, `data-theme` wrongly placed on `<body>`, brand suffix leaking into an `<h1>`, and any page missing from (or stale in) `sitemap.xml`.

## Duplicated logic across pages — update consistently

All ~13 HTML pages each implement their **own copy** of `toggleTheme()`/`loadTheme()` (shared `localStorage` key `fpa_theme`, keeps theme in sync across pages) and the `showModal()`/`closeModal()` pattern — none of this is a shared module/include. `index.html` and `calculator.html` additionally each implement their own auth modal + Supabase sign-in/up/reset flow.

**Theme lives on `<html>`, not `<body>`** (the site defaults to dark). To avoid a flash of the wrong theme on load, every page has a small **blocking inline `<script>` in `<head>`** (just before the `loomrate-enhance.css` link) that reads `fpa_theme` and sets `data-theme` on `document.documentElement` *before first paint*. `toggleTheme()`/`loadTheme()` therefore read/write `document.documentElement` (not `document.body`), and `<body>` carries no `data-theme` attribute (it inherits the theme tokens). `loomrate-enhance.css` paints the root canvas with `html { background-color: var(--bg); }` so there's no white flash before `<body>` renders. New pages must include the same pre-paint `<head>` script and must **not** hard-code `data-theme` on `<body>`.

When changing shared behavior (theme, modals, auth UX), grep across **all** HTML files and update each copy — fixing it in one page silently leaves the others stale.

## calculator.html internals (the core app)

- **Calc pipeline**: `getInputsState()` → `computeProjectResults()` → `renderResults()` (~line 2250-2600) — pure input parsing → business math → DOM writeback.
- **Local persistence**: `localStorage` keys `fpa_projects` (saved projects array) and `fpa_theme`. `loadProjects()` / `saveProjectsToStorage()`.
- **Cloud sync**: `mergeLocalProjectsToCloud()` merges localStorage projects into Supabase on sign-in, then clears the local copy. Any new save/load path must check `supabaseClient`/session state before deciding whether to read/write `localStorage.fpa_projects` vs. the Supabase table — otherwise local data gets orphaned.
- **Auth flow**: `handleAuthClick()`, `openAuthModal()`, `handleSignIn/SignUp/ResetPassword/UpdatePassword()` (~line 3760-4040), Supabase-backed.
- **Premium gating is two separate halves** — both need updating for any new premium feature:
  - Data/behavior: global `isPremium` (set by `checkPremiumStatus()`, ~line 4043; checks `CONFIG.DEV_MODE_PREMIUM` first, else Supabase user metadata/subscription).
  - Visual: `updatePremiumUI()` (~line 4078) toggles blur/overlay on gated features (non-billable hour breakdown, client analytics chart, CSV import/export, PDF export, >3 saved projects) — independently of the data check, plus usually a `showPremiumUpgradeModal()` call on the blocked action.
- **Chart**: `renderProfitabilityChart()` / `setChartFilter()` (~line 2950-3190), Chart.js canvas.
- **CSV import/export**: `exportToCSV()`, `importFromCSV()` (~3189-3387) — premium-gated.
- **PDF export**: `exportToPDF()` + nested `drawCardTable()` (~3387-3760) — premium-gated.

## External dependencies (all via CDN, no npm)

- **Supabase JS v2** — auth + cloud sync. Client created in `initSupabase()` (calculator.html ~3761) using `CONFIG.SUPABASE_URL`/`CONFIG.SUPABASE_ANON_KEY`.
- **Chart.js 4.4.0** — profitability chart.
- **jsPDF 2.5.1** — client-side PDF rate-sheet export.
- **Lemon Squeezy** — checkout URL only (`CONFIG.LEMON_SQUEEZY_CHECKOUT_URL`); premium status is checked via Supabase, not a Lemon Squeezy SDK.

## config.js

`SUPABASE_ANON_KEY` is a public anon key — safe to expose client-side by design (Supabase RLS policies are the real security boundary, not key secrecy). Never commit `DEV_MODE_PREMIUM: true` (it's a local-only override to unlock premium without paying) or add service-role keys/other secrets here — this file ships to every browser.

## SEO conventions (titles/descriptions)

Every page's `<title>` must stay in sync with its `og:title` and `twitter:title`. Structure:
- Homepage (`index.html`): brand-first — `Loomrate: <what it does>` — since it's the one page that should read as the main/brand entry point.
- Every other page: `<Page topic> | Loomrate` — descriptive topic first, brand as a suffix, single separator (no double pipes/mixed separators).
- Keep titles roughly 35-65 characters and meta descriptions roughly 140-160 characters so they don't get truncated in Google search results.
- When adding a new page, also add it to `sitemap.xml`.
