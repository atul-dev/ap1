import { expect, test } from '@playwright/test';
import { generateLevelAssessment } from '../src/services/exercises';
import { levelById } from '../src/data/curriculum';
import { answer, completeLesson, exercisesFor, trackErrors } from './helpers';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
});

test('a new learner starts at Level 0 and later lessons are locked', async ({ page }) => {
  await page.goto('#/learn');
  await expect(page.getByTestId('next-step-title')).toBeVisible();
  await page.goto('#/lesson/l1-greetings/practice');
  await expect(page.getByText('This lesson is locked')).toBeVisible();
  await page.goto('#/assessment/level-0');
  await expect(page.getByTestId('exercise-runner')).toHaveCount(0);
});

test('completing a lesson awards XP, unlocks the next one and survives a reload', async ({ page }) => {
  const errors = trackErrors(page);
  const exercises = await completeLesson(page, 'l0-what');
  await expect(page.getByTestId('result-heading')).toHaveText('Well done!');
  await expect(page.getByTestId('result-score')).toHaveText('100%');
  // correct answers (+1 each) + first completion (+10) + perfect (+5)
  const expectedXp = exercises.length + 15;
  await expect(page.getByText(`+${expectedXp} XP`)).toBeVisible();
  await page.getByRole('link', { name: 'Next lesson' }).click();
  await expect(page).toHaveURL(/#\/lesson\/l0-where$/);
  await expect(page.getByTestId('xp').first()).toHaveText(String(expectedXp));

  await page.reload();
  await expect(page.getByTestId('xp').first()).toHaveText(String(expectedXp));
  await expect(page.getByTestId('streak').first()).toHaveText('1');
  await page.goto('#/courses/level-0');
  await expect(page.getByTestId('lesson-link-l0-what')).toContainText(/complete|✓/i);
  await page.goto('#/lesson/l0-where/practice');
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
  expect(errors).toEqual([]);
});

test('scoring below 80% does not complete the lesson; missed questions are retried', async ({ page }) => {
  const n = exercisesFor('l0-what').length;
  const wrong = Array.from({ length: Math.ceil(n * 0.25) }, (_, i) => i);
  await completeLesson(page, 'l0-what', { wrong });
  await expect(page.getByTestId('result-heading')).toHaveText('Almost there');
  await page.goto('#/lesson/l0-where/practice');
  await expect(page.getByText('This lesson is locked')).toBeVisible();
});

test('passing every Level 0 lesson and the level test unlocks Level 1', async ({ page }) => {
  test.setTimeout(120_000);
  for (const id of levelById['level-0'].lessonIds) await completeLesson(page, id);
  const assessment = generateLevelAssessment('level-0', { attempt: 0, audioIds: new Set() });
  await page.goto('#/assessment/level-0');
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
  for (const ex of assessment) await answer(page, ex);
  await expect(page.getByTestId('result-heading')).toHaveText('Well done!');
  await page.goto('#/lesson/l1-greetings/practice');
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
});

test('"Open all levels" lets partial speakers skip ahead', async ({ page }) => {
  await page.goto('#/settings');
  await page.getByRole('switch', { name: 'Open all levels' }).click();
  await page.goto('#/lesson/l5-copula/practice');
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
});

test('reviewing learned words works after a lesson', async ({ page }) => {
  await page.goto('#/settings');
  await page.getByRole('switch', { name: 'Open all levels' }).click();
  await completeLesson(page, 'l1-greetings');
  await page.goto('#/practice');
  await expect(page.locator('h1')).toBeVisible();
  await page.goto('#/practice/session?mode=category&category=greetings');
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
  await page.locator('[data-option], [data-tile]').first().click();
});

test('progress can be exported and reset', async ({ page }) => {
  await completeLesson(page, 'l0-what');
  await page.goto('#/settings');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /export/i }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/\.json$/);
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /reset/i }).click();
  await expect(page.getByTestId('xp').first()).toHaveText('0');
});
