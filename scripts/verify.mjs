import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const errors = [];

function fail(message) {
  errors.push(message);
}

// 1. Verify required files exist
const requiredFiles = [
  'index.html',
  'styles/main.css',
  'js/i18n.js',
  'js/app.js',
  'assets/favicon.svg',
  'assets/avatar-fallback.svg',
  'assets/og-card.png',
  '.nojekyll',
  'robots.txt',
  'sitemap.xml'
];

for (const relPath of requiredFiles) {
  const fullPath = resolve(rootDir, relPath);
  if (!existsSync(fullPath)) {
    fail(`Missing required file: ${relPath}`);
  }
}

// 2. Verify JS syntax via node --check
for (const jsFile of ['js/app.js', 'js/i18n.js']) {
  const jsPath = resolve(rootDir, jsFile);
  if (!existsSync(jsPath)) continue;
  try {
    execFileSync(process.execPath, ['--check', jsPath], { stdio: 'pipe' });
  } catch (err) {
    fail(`Syntax error in ${jsFile}: ${err.stderr?.toString() || err.message}`);
  }
}

const htmlPath = resolve(rootDir, 'index.html');
const html = existsSync(htmlPath) ? readFileSync(htmlPath, 'utf8') : '';

// 3. Verify all local relative links resolve & no root-absolute asset paths leak in
const localRefPattern = /(?:href|src)="(\.\/[^"]+)"/g;
for (const match of html.matchAll(localRefPattern)) {
  const target = match[1].split('?')[0].split('#')[0];
  const resolved = resolve(rootDir, target);
  if (!existsSync(resolved)) {
    fail(`Broken local asset reference in index.html: ${match[1]}`);
  }
}

const rootAbsoluteAssetPattern = /(?:href|src)="(\/(?:styles|js|assets|img)\/[^"]+)"/g;
for (const match of html.matchAll(rootAbsoluteAssetPattern)) {
  fail(`Root-absolute asset path breaks /portfolio/ subpath: ${match[1]}`);
}

// 4. Security checks on HTML and JS
const unsafeHtmlPatterns = [
  { name: 'inline event handler', regex: /\son[a-z]+\s*=/i },
  { name: 'inline style attribute', regex: /\sstyle\s*=/i }
];

for (const { name, regex } of unsafeHtmlPatterns) {
  if (regex.test(html)) {
    fail(`Unsafe HTML construct detected (${name}) in index.html`);
  }
}

for (const jsFile of ['js/app.js', 'js/i18n.js']) {
  const jsPath = resolve(rootDir, jsFile);
  if (!existsSync(jsPath)) continue;
  const code = readFileSync(jsPath, 'utf8');
  for (const forbidden of ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'document.write']) {
    if (code.includes(forbidden)) {
      fail(`Forbidden DOM sink "${forbidden}" found in ${jsFile}`);
    }
  }
}

// 5. Verify external links have rel="noopener noreferrer"
const blankAnchorPattern = /<a\b[^>]*target="_blank"[^>]*>/gi;
for (const match of html.matchAll(blankAnchorPattern)) {
  const tag = match[0];
  const relMatch = tag.match(/\brel="([^"]+)"/i);
  const relTokens = relMatch ? relMatch[1].toLowerCase().split(/\s+/) : [];
  if (!relTokens.includes('noopener') || !relTokens.includes('noreferrer')) {
    fail(`Anchor with target="_blank" missing noopener/noreferrer: ${tag}`);
  }
}

// 6. Validate JSON-LD structured data and critical contact URLs
const jsonLdMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
if (!jsonLdMatch) {
  fail('Missing JSON-LD structured data block in index.html');
} else {
  try {
    const parsed = JSON.parse(jsonLdMatch[1]);
    if (parsed['@type'] !== 'Person' || parsed.name !== 'Felipe Malta Rueda') {
      fail('JSON-LD Person metadata does not match Felipe Malta Rueda');
    }
  } catch (err) {
    fail(`Invalid JSON-LD in index.html: ${err.message}`);
  }
}

for (const requiredHref of [
  'mailto:felipemr2003@gmail.com',
  'https://www.linkedin.com/in/felipe-malta-rueda-0714b321b',
  'https://github.com/felipemr2003',
  'https://github.com/felipemr2003/evaldiff'
]) {
  if (!html.includes(`href="${requiredHref}"`)) {
    fail(`Missing required recruiter contact/project link in index.html: ${requiredHref}`);
  }
}

// 7. Verify i18n dictionary parity and HTML key coverage
const i18nUrl = pathToFileURL(resolve(rootDir, 'js/i18n.js')).href;
const { TRANSLATIONS, SUPPORTED_LANGS } = await import(i18nUrl);

const ptKeys = new Set(Object.keys(TRANSLATIONS['pt-BR'] ?? {}));
const enKeys = new Set(Object.keys(TRANSLATIONS['en-US'] ?? {}));

for (const key of ptKeys) {
  if (!enKeys.has(key)) fail(`Missing key in en-US translations: "${key}"`);
}
for (const key of enKeys) {
  if (!ptKeys.has(key)) fail(`Missing key in pt-BR translations: "${key}"`);
}

for (const lang of SUPPORTED_LANGS) {
  const dict = TRANSLATIONS[lang];
  for (const [k, v] of Object.entries(dict)) {
    if (typeof v !== 'string' || v.trim().length === 0) {
      fail(`Empty translation value for "${k}" in ${lang}`);
    }
  }
}

for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) {
  const key = match[1];
  if (!ptKeys.has(key) || !enKeys.has(key)) {
    fail(`HTML data-i18n key not found in both locales: "${key}"`);
  }
}

for (const match of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
  for (const pair of match[1].split(',')) {
    const [, key] = pair.split(':').map((part) => part.trim());
    if (!key || !ptKeys.has(key) || !enKeys.has(key)) {
      fail(`HTML data-i18n-attr key not found in both locales: "${pair}"`);
    }
  }
}

// 8. Verify strict exclusions (no X/Twitter profile, no TikTok, no tech events)
const combinedContent = `${html}\n${JSON.stringify(TRANSLATIONS)}`.toLowerCase();
for (const forbiddenTerm of [
  'tiktok',
  'x.com/',
  'twitter.com/',
  'twitter:site',
  'twitter:creator',
  'eventos de tecnologia',
  'evento de tecnologia',
  'tech events',
  'meetup',
  'palestra'
]) {
  if (combinedContent.includes(forbiddenTerm)) {
    fail(`Forbidden content detected: "${forbiddenTerm}"`);
  }
}

if (errors.length > 0) {
  console.error('Portfolio verification FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `Portfolio verification PASSED (${requiredFiles.length} files, ${ptKeys.size} i18n keys in ${SUPPORTED_LANGS.join(', ')}, JSON-LD & JS syntax valid, 0 security/link issues).`
);
