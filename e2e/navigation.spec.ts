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
