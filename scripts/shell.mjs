/**
 * Shared page shell for generated static pages (/rates/*, /about, /methodology).
 *
 * Mirrors the conventions of the hand-written pages: pre-paint theme script
 * in <head>, /assets/loomrate-enhance.* linked last so the shared palette
 * wins, theme on <html> and never on <body>.
 */

export const SITE = 'https://www.loomrate.com';

export const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const money = n => '$' + Number(n).toLocaleString('en-US');

export const longDate = iso => new Date(iso + 'T00:00:00Z')
  .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const HEAD_COMMON = `    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#07080B">`;

export const FONTS_ICONS = `    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    <link rel="shortcut icon" href="/favicon.ico?v=2" type="image/x-icon">
    <link rel="icon" href="/favicon.ico?v=2" type="image/x-icon" sizes="any">
    <link rel="icon" type="image/svg+xml" href="/favicons/favicon.svg?v=2">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon-32x32.png?v=2">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicons/favicon-16x16.png?v=2">
    <link rel="apple-touch-icon" sizes="180x180" href="/favicons/apple-touch-icon.png?v=2">
    <link rel="manifest" href="/site.webmanifest">`;

export const PREPAINT = `    <script>
        /* Apply the saved theme to <html> before first paint to prevent a
           flash of the wrong theme on load. Site default is dark. */
        (function () {
            try {
                document.documentElement.setAttribute('data-theme',
                    localStorage.getItem('fpa_theme') === 'light' ? 'light' : 'dark');
            } catch (e) {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
        })();
    </script>
    <link rel="stylesheet" href="/assets/loomrate-enhance.css">
    <script src="/assets/loomrate-enhance.js" defer></script>`;

export function social(url, title, desc, type = 'article') {
  return `    <meta property="og:type" content="${type}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:image" content="${SITE}/og-image.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:type" content="image/png">

    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="${url}">
    <meta property="twitter:title" content="${esc(title)}">
    <meta property="twitter:description" content="${esc(desc)}">
    <meta property="twitter:image" content="${SITE}/og-image.png">`;
}

/** Entity nodes every generated page repeats so each URL self-describes. */
export function siteNodes() {
  return [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Loomrate',
      description: 'Freelance rate, quote and profitability calculators.',
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/rates?q={search_term_string}` },
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Loomrate',
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', url: `${SITE}/favicons/apple-touch-icon.png`, width: 180, height: 180 },
      description: 'Independent maker of free freelance pricing and profitability calculators.'
    }
  ];
}

export const STYLE = `    <style>
        :root {
            --bg: #f3ede2; --card: #fefcf7; --card-raised: #ffffff; --card-border: rgba(146, 64, 14, 0.09);
            --card-border-hover: rgba(146, 64, 14, 0.22); --accent: #92400e; --accent-hover: #78350f;
            --accent-dim: rgba(146, 64, 14, 0.08); --accent-glow: rgba(146, 64, 14, 0.16); --gold: #ca8a04;
            --gold-dim: rgba(202, 138, 4, 0.08); --text: #451a03; --text-dim: #78350f; --text-muted: #836558;
            --border: rgba(120, 53, 15, 0.08); --shadow: 0 1px 3px rgba(69, 26, 3, 0.04), 0 4px 16px rgba(69, 26, 3, 0.05);
            --shadow-md: 0 4px 12px rgba(69, 26, 3, 0.06), 0 12px 40px rgba(69, 26, 3, 0.08);
            --gradient-line: linear-gradient(90deg, var(--accent), var(--gold), transparent);
            --bg-glow1: rgba(146, 64, 14, 0.04); --bg-glow2: rgba(202, 138, 4, 0.035); --bg-glow3: rgba(22, 101, 52, 0.015);
            --toggle-bg: rgba(120, 53, 15, 0.06); --toggle-hover: rgba(120, 53, 15, 0.12);
            --sun-display: none; --moon-display: inline; --grain-opacity: 0.03;
            --input-bg: #faf5eb; --input-border: rgba(120, 53, 15, 0.12);
        }
        [data-theme="dark"] {
            --bg: #0a0d1a; --card: #12162a; --card-raised: #181d35; --card-border: rgba(249, 115, 22, 0.08);
            --card-border-hover: rgba(249, 115, 22, 0.20); --accent: #f97316; --accent-hover: #ea580c;
            --accent-dim: rgba(249, 115, 22, 0.12); --accent-glow: rgba(249, 115, 22, 0.22); --gold: #eab308;
            --gold-dim: rgba(234, 179, 8, 0.10); --text: #fef3c7; --text-dim: #a8a0b8; --text-muted: #7b7894;
            --border: rgba(255, 255, 255, 0.05); --shadow: 0 2px 8px rgba(0, 0, 0, 0.3), 0 8px 32px rgba(0, 0, 0, 0.4);
            --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.4), 0 16px 48px rgba(0, 0, 0, 0.5);
            --gradient-line: linear-gradient(90deg, #f97316, #eab308, transparent);
            --bg-glow1: rgba(249, 115, 22, 0.05); --bg-glow2: rgba(234, 179, 8, 0.04); --bg-glow3: rgba(52, 211, 153, 0.02);
            --toggle-bg: rgba(255, 255, 255, 0.05); --toggle-hover: rgba(255, 255, 255, 0.10);
            --sun-display: inline; --moon-display: none; --grain-opacity: 0.015;
            --input-bg: rgba(8, 10, 22, 0.65); --input-border: rgba(255, 255, 255, 0.07);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Manrope', system-ui, sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; -webkit-font-smoothing: antialiased; padding: 3.5rem 1.5rem; min-height: 100vh; position: relative; }
        body::before { content: ''; position: fixed; inset: 0; background: radial-gradient(ellipse 55% 45% at 12% 8%, var(--bg-glow1) 0%, transparent 65%), radial-gradient(ellipse 45% 35% at 88% 15%, var(--bg-glow2) 0%, transparent 55%); pointer-events: none; z-index: 0; }

        .container { max-width: 820px; margin: 0 auto; position: relative; z-index: 1; }

        .breadcrumb-nav { display: flex; align-items: center; justify-content: flex-start; gap: 0.4rem; font-size: 0.78rem; color: var(--text-muted); margin-bottom: 1rem; flex-wrap: wrap; }
        .breadcrumb-nav a { color: var(--text-muted); text-decoration: none; }
        .breadcrumb-nav a:hover { color: var(--accent); }
        .breadcrumb-nav [aria-current="page"] { color: var(--text-dim); font-weight: 600; }

        /* Left-aligned masthead. These pages are reference documents, and a
           centred header is marketing furniture: it breaks the left edge
           every other element on the page aligns to. */
        header { margin-bottom: 2.75rem; padding-top: 3.25rem; padding-bottom: 1.75rem; text-align: left; position: relative; border-bottom: 1px solid var(--border); }
        header h1 { font-family: 'Manrope', system-ui, sans-serif; font-weight: 800; font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.035em; line-height: 1.04; margin-bottom: 0.85rem; }
        header h1 span { color: var(--accent); }
        header .standfirst { font-size: 1.05rem; color: var(--text-dim); font-weight: 450; max-width: 62ch; margin: 0; }
        .updated { font-size: 0.78rem; color: var(--text-muted); margin-top: 1rem; letter-spacing: 0; }

        .header-actions { position: absolute; top: 0.25rem; right: 0; z-index: 1000; display: flex; align-items: center; gap: 0.75rem; }
        .theme-toggle { position: relative; width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--border); background: var(--toggle-bg); color: var(--text-dim); cursor: pointer; display: flex; align-items: center; justify-content: center; }
        .theme-toggle:hover { background: var(--toggle-hover); color: var(--text); }
        .theme-toggle .icon-sun { display: var(--sun-display); }
        .theme-toggle .icon-moon { display: var(--moon-display); }

        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; font-family: inherit; font-size: 0.85rem; font-weight: 600; padding: 0.8rem 1.3rem; border-radius: 8px; cursor: pointer; border: 1px solid transparent; transition: all 0.15s ease; white-space: nowrap; text-decoration: none; }
        .btn-primary { background: linear-gradient(135deg, var(--accent), var(--accent-hover)); color: #fff; box-shadow: 0 4px 18px var(--accent-dim); }
        .btn-primary:hover { filter: brightness(1.08); }
        .btn-secondary { background: var(--toggle-bg); border-color: var(--border); color: var(--text); }
        .btn-secondary:hover { background: var(--toggle-hover); }
        .btn-sm { padding: 0.5rem 1rem; font-size: 0.8rem; }

        /* A card is for the interactive calculator, where elevation means
           "this is an instrument you operate". */
        .card { background: var(--card); border-radius: 14px; border: 1px solid var(--card-border); padding: 1.9rem 2rem; box-shadow: none; margin-bottom: 1.75rem; }
        .card > h2:first-child, .card > h3:first-child { margin-top: 0; }

        /* Everything else is reference material and gets a rule, not a box.
           Boxing every block flattens the hierarchy and makes the page read
           as a pile of widgets rather than a document. */
        .panel { margin-bottom: 2.5rem; padding-top: 0.25rem; }
        .panel > *:last-child { margin-bottom: 0; }

        h2 { font-family: 'Manrope', system-ui, sans-serif; font-size: 1.45rem; font-weight: 600; letter-spacing: -0.01em; margin: 2.75rem 0 0.9rem; line-height: 1.25; }
        h3 { font-size: 1.02rem; font-weight: 700; margin: 1.5rem 0 0.4rem; }
        p { margin-bottom: 0.95rem; color: var(--text-dim); font-size: 0.97rem; }
        a { color: var(--accent); font-weight: 600; text-decoration: none; }
        a:hover { text-decoration: underline; }
        ul, ol { margin: 0 0 1rem 1.15rem; color: var(--text-dim); font-size: 0.97rem; }
        li { margin-bottom: 0.5rem; }
        code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.88em; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: 5px; padding: 0.1em 0.4em; color: var(--text); }
        .formula { display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.86rem; line-height: 1.9; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: 8px; padding: 1rem 1.15rem; margin: 1rem 0 1.25rem; color: var(--text); overflow-x: auto; }

        .table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; margin-bottom: 0.5rem; }
        table { width: 100%; border-collapse: collapse; font-size: 0.9rem; min-width: 460px; }
        th { text-align: left; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text-muted); font-weight: 700; padding: 0 0.9rem 0.6rem; border-bottom: 1px solid var(--border); }
        td { padding: 0.85rem 0.9rem; border-bottom: 1px solid var(--border); color: var(--text-dim); vertical-align: top; }
        tr:last-child td { border-bottom: none; }
        td.tier { color: var(--text); font-weight: 700; white-space: nowrap; }
        td.band { color: var(--accent); font-weight: 700; white-space: nowrap; }
        td.note { font-size: 0.84rem; color: var(--text-muted); }

        .calc-grid { display: grid; grid-template-columns: 1fr; gap: 1rem 1.25rem; }
        @media (min-width: 620px) { .calc-grid { grid-template-columns: 1fr 1fr; } }
        .input-group label { display: block; font-size: 0.72rem; font-weight: 700; color: var(--text-dim); margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .input-control { width: 100%; padding: 0.7rem 0.9rem; font-size: 0.95rem; font-family: inherit; font-weight: 600; color: var(--text); background: var(--input-bg); border: 1px solid var(--input-border); border-bottom: 2px solid var(--input-border); border-radius: 8px; }
        .input-control:focus { outline: none; border-color: var(--accent); }

        /* The answer. Everything else on the page exists to qualify this
           number, so it gets the largest type and the only accent fill. */
        .result { margin-top: 1.75rem; padding: 1.5rem 1.6rem; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-sunk); }
        .result-label { font-size: 0.8rem; font-weight: 600; letter-spacing: 0; color: var(--text-muted); margin-bottom: 0.35rem; }
        .result-value { font-size: 2.75rem; font-weight: 800; color: var(--accent); letter-spacing: -0.03em; line-height: 1.05; }
        .result-sub { font-size: 0.86rem; color: var(--text-muted); margin-top: 0.55rem; }

        .gauge { margin-top: 1.5rem; }
        .gauge-head { display: flex; justify-content: space-between; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); font-weight: 700; margin-bottom: 0.5rem; }
        .gauge-track { position: relative; height: 10px; border-radius: 6px; background: linear-gradient(90deg, #dc2626 0%, #f59e0b 32%, #10b981 62%, #0ea5e9 100%); opacity: 0.85; }
        .gauge-marker { position: absolute; top: -6px; width: 3px; height: 22px; border-radius: 2px; background: var(--text); box-shadow: 0 0 0 2px var(--card); transition: left 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
        .gauge-scale { display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); margin-top: 0.5rem; font-weight: 600; }
        .gauge-verdict { margin-top: 0.9rem; font-size: 0.9rem; color: var(--text-dim); font-weight: 500; }

        .driver { padding-left: 1.1rem; margin-bottom: 1.35rem; }
        .driver h3 { margin-top: 0; color: var(--text); }
        .driver p { margin-bottom: 0; font-size: 0.94rem; }

        ul.mistakes { list-style: none; margin-left: 0; }
        ul.mistakes li { position: relative; padding-left: 1.6rem; margin-bottom: 0.7rem; color: var(--text-dim); font-size: 0.95rem; }
        ul.mistakes li::before { content: '\\2715'; position: absolute; left: 0; top: -1px; color: #dc2626; font-weight: 700; font-size: 0.85rem; }

        .faq-item { border-bottom: 1px solid var(--border); padding: 1.15rem 0; }
        .faq-item:last-child { border-bottom: none; padding-bottom: 0; }
        .faq-item h3 { margin: 0 0 0.45rem; font-size: 1rem; color: var(--text); }
        .faq-item p { margin: 0; font-size: 0.94rem; }

        .related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 0.75rem; }
        .related-card { display: block; padding: 0.95rem 1.1rem; border-radius: 10px; border: 1px solid var(--card-border); background: var(--card-raised); color: var(--text); font-weight: 700; font-size: 0.92rem; text-decoration: none; transition: all 0.2s ease; }
        .related-card:hover { border-color: var(--card-border-hover); transform: translateY(-2px); text-decoration: none; }
        .related-card span { display: block; font-size: 0.78rem; color: var(--text-muted); font-weight: 500; margin-top: 0.15rem; }

        .cta-band { text-align: center; padding: 2.25rem 1.5rem; border-radius: 14px; border: 1px solid var(--card-border); background: var(--card); margin: 2.5rem 0; }
        .cta-band h2 { margin: 0 0 0.5rem; font-size: 1.3rem; }
        .cta-band p { max-width: 480px; margin: 0 auto 1.25rem; font-size: 0.94rem; }

        .method-note { font-size: 0.82rem; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 1.1rem; margin-top: 2.5rem; }

        .app-footer { margin-top: 4rem; padding-top: 1.5rem; border-top: 1px solid var(--border); text-align: center; font-size: 0.8rem; color: var(--text-muted); }
        .footer-content { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
        @media (min-width: 600px) { .footer-content { flex-direction: row; justify-content: space-between; } }
        .footer-links { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; justify-content: center; }
        .footer-links a { color: var(--text-muted); text-decoration: none; font-weight: 500; }
        .footer-links a:hover { color: var(--accent); }
        .footer-links .separator { color: var(--border); user-select: none; }

        @media (max-width: 640px) {
            body { padding: 2rem 1.1rem; }
            .header-actions { position: static; justify-content: flex-end; margin-bottom: 1.25rem; }
            header { padding-top: 0; }
            .card { padding: 1.4rem 1.25rem; }
        }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
    </style>`;

export const HEADER_ACTIONS = `        <div class="header-actions">
            <a href="/rates" class="btn btn-secondary btn-sm">All rates</a>
            <a href="/calculator" class="btn btn-secondary btn-sm">Calculator</a>
            <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode" title="Toggle dark mode">
                <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
            </button>
        </div>`;

export const FOOTER = `        <footer class="app-footer">
            <div class="footer-content">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <img src="/favicons/logo.svg" alt="Loomrate Logo" width="20" height="20" style="opacity: 0.6;">
                    <p style="margin: 0;">&copy; 2026 Loomrate. All rights reserved.</p>
                </div>
                <div class="footer-links">
                    <a href="/">Home</a><span class="separator">&middot;</span>
                    <a href="/calculator">Calculator</a><span class="separator">&middot;</span>
                    <a href="/rates">Rates</a><span class="separator">&middot;</span>
                    <a href="/tools">Tools</a><span class="separator">&middot;</span>
                    <a href="/blog">Blog</a><span class="separator">&middot;</span>
                    <a href="/faq">FAQ</a><span class="separator">&middot;</span>
                    <a href="/glossary">Glossary</a><span class="separator">&middot;</span>
                    <a href="/methodology">Methodology</a><span class="separator">&middot;</span>
                    <a href="/about">About</a>
                </div>
            </div>
        </footer>`;

export const THEME_JS = `        function toggleTheme() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
            localStorage.setItem('fpa_theme', isDark ? 'light' : 'dark');
        }
        function loadTheme() {
            const saved = localStorage.getItem('fpa_theme');
            if (saved === 'light') document.documentElement.setAttribute('data-theme', 'light');
        }`;

/** Renders a complete document from the shared shell. */
export function page({ url, title, desc, ogType = 'article', jsonld, header, bodyHtml, script = '' }) {
  return `<!DOCTYPE html>
<html lang="en">

<head>
${HEAD_COMMON}
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
    <link rel="canonical" href="${url}">

${social(url, title, desc, ogType)}

${FONTS_ICONS}

    <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2).split('\n').map(l => '    ' + l).join('\n')}
    </script>

${STYLE}
${PREPAINT}
</head>

<body>
    <main class="container">

${HEADER_ACTIONS}

${header}

${bodyHtml}

${FOOTER}
    </main>

    <script>
${THEME_JS}
${script}
        window.addEventListener('DOMContentLoaded', function () { loadTheme(); ${script ? 'init();' : ''} });
    </script>
</body>

</html>
`;
}
