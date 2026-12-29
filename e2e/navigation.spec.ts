import { expect, test } from '@playwright/test';
import { lessons, levels } from '../src/data/curriculum';
import { conversations } from '../src/data/conversations';
import { grammarTopics } from '../src/data/grammar';
import { expressions } from '../src/data/vocabulary';
import { trackErrors } from './helpers';

const staticRoutes = [
  '/', '/about', '/sources', '/learn', '/courses', '/vocabulary', '/grammar', '/practice', '/listening',
  '/conversations', '/dialects', '/progress', '/settings', '/more',
];
const NOT_FOUND = 'This path doesn’t lead anywhere';

test('every page renders without console errors', async ({ page }) => {
  const errors = trackErrors(page);
  const routes = [
    ...staticRoutes,
    ...levels.map((l) => `/courses/${l.id}`),
    ...lessons.map((l) => `/lesson/${l.id}`),
    ...grammarTopics.map((g) => `/grammar/${g.id}`),
    ...conversations.map((c) => `/conversations/${c.id}`),
    ...expressions.map((e) => `/word/${e.id}`),
  ];
  await page.goto('./');
  for (const r of routes) {
    await page.goto(`#${r}`);
    await expect(page.locator('h1').first(), r).toBeVisible();
    await expect(page.getByText(NOT_FOUND), r).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('unknown routes show the not-found page', async ({ page }) => {
  await page.goto('#/no/such/page');
  await expect(page.getByText(NOT_FOUND)).toBeVisible();
});

test('no internal link is broken', async ({ page }) => {
  test.setTimeout(180_000);
  const seen = new Set<string>();
  const queue = [...staticRoutes, ...levels.map((l) => `/courses/${l.id}`), ...lessons.map((l) => `/lesson/${l.id}`)];
  const broken: string[] = [];
  await page.goto('./');
  // Visit the main pages, collect every hash link and check each target once.
  const targets = new Map<string, string>();
  for (const r of queue) {
    await page.goto(`#${r}`);
    await expect(page.locator('h1').first()).toBeVisible();
    const hrefs = await page.locator('a[href^="#/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const h of hrefs) if (!targets.has(h)) targets.set(h, r);
  }
  for (const [href, from] of targets) {
    const path = href;
    if (seen.has(path)) continue;
    seen.add(path);
    await page.goto(path);
    await expect(page.getByRole('heading').first()).toBeVisible();
    if (await page.getByText(NOT_FOUND).count()) broken.push(`${href} (linked from ${from})`);
  }
  expect(broken).toEqual([]);
  expect(seen.size).toBeGreaterThan(50);
});

test('vocabulary search filters the list', async ({ page }) => {
  await page.goto('#/vocabulary');
  const count = page.getByTestId('vocab-count');
  const before = await count.textContent();
  await page.getByRole('searchbox').fill('water');
  await expect(count).not.toHaveText(before!);
  await expect(page.getByTestId('expression-card').first()).toContainText(/water/i);
});

test('the production build enforces a Content Security Policy with no violations', async ({ page }) => {
  const violations: string[] = [];
  await page.exposeFunction('reportCsp', (v: string) => violations.push(v));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) =>
      (window as unknown as { reportCsp: (v: string) => void }).reportCsp(`${e.violatedDirective} ${e.blockedURI}`),
    );
  });
  await page.goto('./');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("script-src 'self'");
  expect(csp).not.toContain('unsafe-inline');
  expect(csp).not.toContain('unsafe-eval');
  for (const r of ['/learn', '/lesson/l1-greetings', '/lesson/l0-what/practice', '/vocabulary', '/settings', '/word/s-mamakot']) {
    await page.goto(`#${r}`);
    await expect(page.locator('h1, [data-testid="exercise-runner"]').first()).toBeVisible();
  }
  // Inline script injection is blocked.
  const ran = await page.evaluate(() => {
    try {
      const s = document.createElement('script');
      s.textContent = 'window.__injected = true'; // Trusted Types throws here
      document.body.appendChild(s); // and CSP would block it here
    } catch {
      /* blocked */
    }
    try {
      document.body.insertAdjacentHTML('beforeend', '<img src=x onerror="window.__injected=true">');
    } catch {
      /* blocked by Trusted Types */
    }
    return (window as unknown as { __injected?: boolean }).__injected === true;
  });
  expect(ran).toBe(false);
  expect(violations.filter((v) => !v.startsWith('script-src') && !v.startsWith('require-trusted-types'))).toEqual([]);
});

test('a malformed progress backup is rejected without breaking the app', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('#/settings');
  page.on('dialog', (d) => d.accept());
  await page.locator('input[type="file"]').setInputFiles({
    name: 'evil.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"version":1,"xp":"<img src=x onerror=alert(1)>","lessons":[],"__proto__":{"x":1},"settings":{"dailyGoalXp":-1}}'),
  });
  await expect(page.getByRole('status')).toHaveText('Progress imported.');
  await expect(page.getByTestId('xp').first()).toHaveText('0');
  await page.locator('input[type="file"]').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('not json') });
  await expect(page.getByRole('status')).toHaveText('That file is not a valid progress backup.');
  // Corrupt storage written by something else must not break the next load.
  await page.evaluate(() => localStorage.setItem('garhwali-course:v1', '{"version":1,"lessons":"oops","cards":{"g-namaskar":null}}'));
  await page.reload();
  await page.goto('#/progress');
  await expect(page.locator('h1')).toBeVisible();
  await page.evaluate(() => localStorage.setItem('garhwali-course:v1', '}{'));
  await page.reload();
  await expect(page.locator('h1').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('the app refuses to run inside a frame', async ({ page }) => {
  // A host page on the same server that frames the app.
  await page.route('**/__frame-test.html', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<iframe src="./" width="800" height="400"></iframe>' }),
  );
  await page.goto('./__frame-test.html');
  const frame = page.frameLocator('iframe');
  await expect(frame.getByRole('link', { name: /open the garhwali and nepali courses/i })).toBeVisible();
  await expect(frame.locator('h1')).toHaveCount(0);
});

test('unknown paths on the host redirect back into the app', async ({ page }) => {
  const res = await page.request.get('404.html');
  expect(await res.text()).toContain('url=/ap1/');
  await page.goto('404.html');
  await expect(page).toHaveURL(/\/ap1\/(#\/)?$/);
  await expect(page.locator('h1').first()).toBeVisible();
});

test('deep links and refreshes work on nested routes', async ({ page }) => {
  await page.goto('#/grammar/gr-copula');
  await expect(page.locator('h1')).toBeVisible();
  await page.reload();
  await expect(page.locator('h1')).toHaveText(/./);
  await expect(page).toHaveURL(/\/ap1\/#\/grammar\/gr-copula$/);
});
