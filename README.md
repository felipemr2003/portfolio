# Felipe Malta Rueda — Professional Portfolio Hub

Bilingual (**PT-BR** / **EN-US**) developer portfolio and recruiter hub hosted on **GitHub Pages**.

- **Live URL:** https://felipemr2003.github.io/portfolio/
- **Stack:** Semantic HTML5, Modular CSS3 (`Obsidian & Telemetry Cyan`), Vanilla ES Modules, inline SVGs, zero external icon/JS runtime dependencies.
- **Security & Quality:** Strict Content Security Policy (CSP), zero raw HTML injection, WCAG 2.1 AA contrast & keyboard navigation, automated verification script (`scripts/verify.mjs`).

## Project Structure

```text
.
├── assets/                   # SVG favicon, avatar fallback, and OpenGraph social card
├── js/
│   ├── i18n.js               # Frozen PT-BR / EN-US translation dictionaries
│   └── app.js                # Safe textContent i18n binder, copy-email UX, avatar fallback
├── styles/main.css           # Design tokens, responsive layout, reduced-motion support
├── scripts/verify.mjs        # Zero-dependency Node.js integrity, syntax & security gate
├── index.html                # Semantic HTML5 + SEO/OpenGraph/JSON-LD
├── robots.txt
├── sitemap.xml
└── .nojekyll                 # Native zero-build GitHub Pages serving from main (/)
```

## Hosting (GitHub Pages)

Configured for native zero-build deployment from `main` (`/`) with `.nojekyll` and HTTPS enforced at `https://felipemr2003.github.io/portfolio/`. All local asset paths are strictly relative (`./`) so the site resolves identically locally, on `/portfolio/`, or on a custom domain.

## Local Preview & Verification

```bash
# Run automated asset, JS syntax, JSON-LD, i18n parity, and security checks
node scripts/verify.mjs

# Serve locally (any static server works)
npx --yes serve .
```
