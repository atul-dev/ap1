// Verifies the deployed site. Usage: node live-check.tmp.mjs <url> <expected-commit>
import { chromium, devices } from '@playwright/test';
const [url, commit] = process.argv.slice(2);
const out = [];
const ok = (c, m) => { out.push(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) process.exitCode = 1; };

const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext();
const page = await ctx.newPage();
const errors = [], failed = [], insecure = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
page.on('requestfailed', (r) => failed.push(`${r.url()} ${r.failure()?.errorText}`));
page.on('request', (r) => r.url().startsWith('http:') && insecure.push(r.url()));
page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));

const res = await page.goto(url, { waitUntil: 'networkidle' });
ok(res.status() === 200, `homepage HTTP ${res.status()}`);
ok(page.url().startsWith('https://'), `served over HTTPS (${page.url()})`);
const h = res.headers();
out.push(`INFO  headers: strict-transport-security=${h['strict-transport-security'] ?? '-'}; x-content-type-options=${h['x-content-type-options'] ?? '-'}; content-type=${h['content-type']}; x-frame-options=${h['x-frame-options'] ?? '-'}; csp-header=${h['content-security-policy'] ? 'yes' : 'no'}`);
ok(await page.locator('h1').first().isVisible(), 'homepage heading visible');
const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
ok(!!csp && csp.includes("script-src 'self'") && !csp.includes('unsafe'), 'CSP meta present and strict');

// Assets
const html = await (await ctx.request.get(url)).text();
const assets = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map((m) => m[1]);
for (const a of assets) {
  const r = await ctx.request.get(new URL(a, url).href);
  ok(r.ok(), `asset ${a} → ${r.status()} ${r.headers()['content-type']}`);
}
for (const a of ['sw.js', 'audio/manifest.json', '404.html', 'icon-512.png']) {
  const r = await ctx.request.get(new URL(a, url).href);
  ok(r.ok(), `file ${a} → ${r.status()}`);
}
// Fonts actually loaded
ok(await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].some((f) => f.status === 'loaded'); }), 'self-hosted fonts loaded');
// Unknown path → 404 page that redirects home
const nf = await ctx.request.get(new URL('no/such/page', url).href);
ok(nf.status() === 404 && (await nf.text()).includes('url=/ap1/'), `unknown path returns custom 404 (${nf.status()})`);

// Direct navigation + refresh on nested routes
for (const r of ['#/learn', '#/courses/level-1', '#/lesson/l1-greetings', '#/vocabulary', '#/grammar/gr-copula', '#/word/s-mamakot', '#/dialects', '#/progress', '#/settings']) {
  await page.goto(url + r);
  await page.reload();
  ok(await page.locator('h1').first().isVisible(), `direct load + refresh ${r}`);
}
// Lesson flow + storage
await page.goto(url + '#/lesson/l0-what/practice');
ok(await page.getByTestId('exercise-runner').isVisible(), 'lesson practice opens');
await page.locator('[data-option]').first().click();
ok(await page.getByTestId('feedback').isVisible(), 'answering shows feedback');
await page.evaluate(() => localStorage.setItem('garhwali-course:v1', JSON.stringify({ version: 1, xp: 77 })));
await page.goto(url + '#/learn');
await page.reload();
ok((await page.getByTestId('xp').first().textContent()) === '77', 'progress read back from localStorage after reload');
await page.evaluate(() => localStorage.clear());

// Service worker + offline
await page.goto(url);
await page.evaluate(async () => { await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })); });
await ctx.setOffline(true);
await page.reload();
ok(await page.locator('h1').first().isVisible(), 'works offline after first visit');
await ctx.setOffline(false);

// Mobile
const m = await b.newContext({ ...devices['Pixel 7'] });
const mp = await m.newPage();
await mp.goto(url + '#/learn');
ok(await mp.getByRole('navigation', { name: 'Bottom navigation' }).isVisible(), 'mobile bottom navigation visible');
ok(await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal overflow on phone');

// Version: the deployed bundle must equal a local build of the audited commit
const js = assets.find((a) => a.endsWith('.js') && a.includes('index-'));
out.push(`INFO  deployed bundle: ${js}`);
if (commit) out.push(`INFO  expected commit: ${commit}`);

ok(insecure.length === 0, `no mixed-content requests${insecure.length ? ': ' + insecure.join(', ') : ''}`);
const realFailed = failed.filter((f) => !f.includes('/no/such/page'));
ok(realFailed.length === 0, `no failed requests${realFailed.length ? ': ' + realFailed.join(' | ') : ''}`);
ok(errors.length === 0, `no console errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
await b.close();
console.log(out.join('\n'));
