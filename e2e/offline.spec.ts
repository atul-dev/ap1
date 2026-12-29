import { expect, test } from '@playwright/test';

test('the app works offline once it has been visited', async ({ page, context }) => {
  await page.goto('./');
  // Wait until the service worker controls the page and has precached the app.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
    }
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('h1').first()).toBeVisible();
  for (const r of ['/learn', '/lesson/l1-greetings', '/vocabulary', '/dialects']) {
    await page.goto(`#${r}`);
    await expect(page.locator('h1').first()).toBeVisible();
  }
  // Devanagari font is served from the cache.
  await page.goto('#/word/s-mamakot');
  await expect(page.locator('[lang="gbm-Deva"]').first()).toBeVisible();
  await context.setOffline(false);
});

test('the service worker answers only the app root, so unknown paths reach the host’s 404 redirect', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
    }
  });
  const root = await page.goto('./');
  expect(root?.fromServiceWorker()).toBe(true);
  const deep = await page.goto('deep/missing');
  expect(deep?.fromServiceWorker()).toBe(false);
});
