import { expect, type Page } from '@playwright/test';
import { generateLessonExercises } from '../src/services/exercises';
import { lessonById } from '../src/data/curriculum';
import type { Exercise } from '../src/types/content';
import { hashString, mulberry32, shuffle } from '../src/utils/random';

/** Collects console errors and uncaught exceptions for a page. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

/** Answers one exercise. `correct` false picks a wrong option where possible. */
export async function answer(page: Page, ex: Exercise, correct = true) {
  const runner = page.getByTestId('exercise-runner');
  switch (ex.type) {
    case 'choice':
    case 'fill':
    case 'listen':
    case 'dialogue': {
      const i = ex.options.indexOf(ex.answer);
      const pick = correct ? i : (i + 1) % ex.options.length;
      await runner.locator('[data-option]').nth(pick).click();
      break;
    }
    case 'order': {
      // Recreate the deterministic word-bank order used by OrderView.
      const rand = mulberry32(hashString(ex.id));
      let bank = shuffle(ex.tiles.map((t, i) => ({ t, i })), rand);
      if (bank.every((x, k) => x.i === k)) bank = [...bank.slice(1), bank[0]];
      const order = ex.tiles.map((_, i) => bank.findIndex((b) => b.i === i));
      if (!correct) order.reverse();
      for (const pos of order) await runner.locator('[data-tile]').nth(pos).click();
      await runner.getByRole('button', { name: 'Check' }).click();
      break;
    }
    case 'match': {
      const rights = shuffle(ex.pairs.map((p) => p.right), mulberry32(hashString(ex.id)));
      const lefts = shuffle(ex.pairs.map((p) => p.left), mulberry32(hashString(ex.id) + 1));
      const cols = runner.locator('.grid-cols-2 > div');
      for (const p of ex.pairs) {
        await cols.nth(0).locator('button').nth(lefts.indexOf(p.left)).click();
        await cols.nth(1).locator('button').nth(rights.indexOf(p.right)).click();
      }
      break;
    }
  }
  await expect(page.getByTestId('feedback')).toBeVisible();
  await page.getByTestId('continue').click();
}

export function exercisesFor(lessonId: string, attempt = 0) {
  return generateLessonExercises(lessonById[lessonId], { attempt, audioIds: new Set() });
}

/** Runs a lesson's practice from the lesson page. `wrong` lists indexes to answer wrongly. */
export async function completeLesson(page: Page, lessonId: string, opts: { attempt?: number; wrong?: number[] } = {}) {
  const exercises = exercisesFor(lessonId, opts.attempt ?? 0);
  await page.goto(`#/lesson/${lessonId}/practice`);
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
  const wrong = new Set(opts.wrong ?? []);
  for (let i = 0; i < exercises.length; i++) await answer(page, exercises[i], !wrong.has(i));
  // Missed questions return once at the end.
  for (const i of [...wrong].sort((a, b) => a - b)) await answer(page, exercises[i], true);
  await expect(page.getByTestId('result-screen')).toBeVisible();
  return exercises;
}
