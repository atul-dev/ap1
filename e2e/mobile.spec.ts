import { expect, test } from '@playwright/test';
import { completeLesson, trackErrors } from './helpers';

const routes = ['/', '/learn', '/courses', '/courses/level-1', '/lesson/l1-greetings', '/vocabulary', '/grammar', '/grammar/gr-copula',
  '/practice', '/listening', '/conversations', '/conversations/cv-meeting', '/dialects', '/progress', '/settings', '/more', '/about', '/sources',
  // Nepali course pages (opening them switches the course).
  '/songs', '/lesson/ne-l1-greetings', '/word/ne-g-namaste', '/grammar/ne-gr-to-be', '/conversations/ne-cv-meeting', '/dialects', '/listening', '/courses/ne-level-2', '/songs'];

test('pages fit a phone screen without horizontal scrolling', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('./');
  const overflow: string[] = [];
  for (const r of routes) {
    await page.goto(`#${r}`);
    await expect(page.locator('h1').first()).toBeVisible();
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (wide > 1) overflow.push(`${r} (+${wide}px)`);
  }
  expect(overflow).toEqual([]);
  expect(errors).toEqual([]);
});

test('bottom navigation works on a phone', async ({ page }) => {
  await page.goto('#/learn');
  const nav = page.getByRole('navigation', { name: /mobile|bottom|main/i }).last();
  await nav.getByRole('link', { name: 'Words' }).click();
  await expect(page).toHaveURL(/#\/vocabulary/);
  await nav.getByRole('link', { name: 'More' }).click();
  await expect(page).toHaveURL(/#\/more/);
});

test('a lesson can be completed on a phone', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await completeLesson(page, 'l0-what');
  await expect(page.getByTestId('result-heading')).toHaveText('Well done!');
});
