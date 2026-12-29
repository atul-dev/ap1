import { expect, test, type Page } from '@playwright/test';
import { levelById } from '../src/data/curriculum';
import { completeLesson, trackErrors } from './helpers';

/**
 * Replaces the browser's speech engine with a recorder, so tests can check
 * which text and which voice the app asks for without real audio.
 */
async function stubSpeech(page: Page, langs: string[]) {
  await page.addInitScript((voiceLangs: string[]) => {
    const voices = voiceLangs.map((lang) => ({ lang, name: `Test ${lang}`, voiceURI: `test-${lang}`, localService: true, default: false }));
    const spoken: { text: string; lang: string; voice: string | undefined; rate: number }[] = [];
    (window as unknown as { __spoken: typeof spoken }).__spoken = spoken;
    // A plain constructor: class fields would be transpiled into helpers that
    // do not exist inside the page.
    type U = { text: string; lang: string; rate: number; voice: { name: string } | null; onend: null | (() => void); onerror: null | (() => void); onstart: null | (() => void) };
    function Utterance(this: U, text: string) {
      this.text = text; this.lang = ''; this.rate = 1; this.voice = null;
      this.onend = null; this.onerror = null; this.onstart = null;
    }
    const synth = {
      speaking: false, pending: false, paused: false,
      getVoices: () => voices,
      speak(u: U) {
        spoken.push({ text: u.text, lang: u.lang, voice: u.voice ? u.voice.name : undefined, rate: u.rate });
        setTimeout(() => { if (u.onstart) u.onstart(); }, 5);
        setTimeout(() => { if (u.onend) u.onend(); }, 30);
      },
      cancel() {}, pause() {}, resume() {},
      addEventListener() {}, removeEventListener() {},
      onvoiceschanged: null,
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: Utterance, configurable: true });
  }, langs);
  // Hash navigations do not reload the page, so load it afresh with the stub.
  await page.reload();
}

const spoken = (page: Page) => page.evaluate(() => (window as unknown as { __spoken: { text: string; lang: string; voice?: string }[] }).__spoken);

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
});

test('the course switcher changes course and remembers the choice', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('#/courses');
  await expect(page.getByTestId('course-garhwali')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('course-nepali').click();
  await expect(page.getByTestId('course-nepali')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('main')).toContainText('Nepali');
  await page.reload();
  await expect(page.getByTestId('course-nepali')).toHaveAttribute('aria-pressed', 'true');
  await page.goto('#/vocabulary');
  await expect(page.locator('main')).toContainText('नमस्ते');
  await page.getByTestId('course-garhwali').click();
  await expect(page.locator('main')).not.toContainText('नमस्ते');
  expect(errors).toEqual([]);
});

test('opening a Nepali lesson switches to the Nepali course', async ({ page }) => {
  await page.goto('#/lesson/ne-l0-what');
  await expect(page.getByTestId('course-nepali')).toHaveAttribute('aria-pressed', 'true');
});

test('a Nepali lesson can be completed and unlocks the next one, separately from Garhwali', async ({ page }) => {
  const errors = trackErrors(page);
  const [first, second] = levelById['ne-level-0'].lessonIds;
  await completeLesson(page, first);
  await expect(page.getByTestId('result-heading')).toHaveText('Well done!');
  await page.goto(`#/lesson/${second}/practice`);
  await expect(page.getByTestId('exercise-runner')).toBeVisible();
  // Garhwali progress is untouched.
  await page.goto(`#/lesson/${levelById['level-0'].lessonIds[1]}/practice`);
  await expect(page.getByText('This lesson is locked')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the voice button speaks a Nepali word with a Nepali voice', async ({ page }) => {
  await stubSpeech(page, ['hi-IN', 'ne-NP']);
  await page.goto('#/word/ne-g-namaste');
  const button = page.getByTestId('speak-button').first();
  await expect(button).toHaveAttribute('data-exact', 'true');
  await expect(button).toHaveAccessibleName(/computer voice \(Nepali\)/);
  await button.click();
  await expect.poll(async () => (await spoken(page)).length).toBe(1);
  const [u] = await spoken(page);
  expect(u.text).toBe('नमस्ते');
  expect(u.voice).toBe('Test ne-NP');
});

test('without a Nepali voice the button falls back to Hindi and says it is approximate', async ({ page }) => {
  await stubSpeech(page, ['en-US', 'hi-IN']);
  await page.goto('#/word/ne-g-namaste');
  const button = page.getByTestId('speak-button').first();
  await expect(button).toHaveAttribute('data-exact', 'false');
  await expect(button).toHaveAccessibleName(/approximate computer voice \(Hindi\)/);
  await page.goto('#/lesson/ne-l0-what');
  await page.goto('#/listening');
  await expect(page.getByTestId('speech-notice')).toHaveAttribute('data-state', 'approximate');
});

test('Garhwali is always labelled approximate, even with a Nepali voice available', async ({ page }) => {
  await stubSpeech(page, ['ne-NP', 'hi-IN']);
  await page.goto('#/word/g-namaskar');
  const button = page.getByTestId('speak-button').first();
  await expect(button).toHaveAttribute('data-exact', 'false');
  await button.click();
  await expect.poll(async () => (await spoken(page)).map((u) => u.voice)).toEqual(['Test hi-IN']);
});

test('with no voice at all, no voice button is shown', async ({ page }) => {
  await stubSpeech(page, ['en-US']);
  await page.goto('#/word/ne-g-namaste');
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.getByTestId('speak-button')).toHaveCount(0);
});

test('the voice can be turned off in Settings', async ({ page }) => {
  await stubSpeech(page, ['ne-NP']);
  await page.goto('#/settings');
  await expect(page.getByTestId('voice-status')).toContainText('Nepali');
  await page.getByRole('switch', { name: 'Show the computer voice button' }).click();
  await page.goto('#/word/ne-g-namaste');
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.getByTestId('speak-button')).toHaveCount(0);
});

test('listen and repeat reads the words of a topic', async ({ page }) => {
  await stubSpeech(page, ['ne-NP']);
  await page.goto('#/listening');
  await page.getByTestId('course-nepali').click();
  await page.getByTestId('listen-repeat-start').click();
  await expect.poll(async () => (await spoken(page)).length, { timeout: 10_000 }).toBeGreaterThan(1);
});

test('the songs page shows each course’s songs and explains phrases', async ({ page }) => {
  const errors = trackErrors(page);
  await stubSpeech(page, ['ne-NP', 'hi-IN']);
  await page.goto('#/more');
  await page.getByRole('link', { name: /Songs/ }).click();
  await expect(page).toHaveURL(/#\/songs$/);
  // Garhwali: the Kumaoni song is labelled as Kumaoni.
  await expect(page.locator('[data-song="so-bedu-pako"]').getByTestId('song-language')).toContainText('Kumaoni');
  await expect(page.locator('[data-song="ne-so-anthem"]')).toHaveCount(0);

  await page.getByTestId('course-nepali').click();
  const anthem = page.locator('[data-song="ne-so-anthem"]');
  await expect(anthem).toContainText('Hundreds of Flowers');
  await expect(page.locator('[data-song="so-bedu-pako"]')).toHaveCount(0);
  await anthem.getByTestId('speak-button').first().click();
  await expect.poll(async () => (await spoken(page)).map((u) => u.text)).toEqual(['सयौं थुँगा फूलका हामी, एउटै माला नेपाली']);
  // A word taught in the course links to its page.
  await anthem.getByRole('link', { name: 'in the course' }).first().click();
  await expect(page).toHaveURL(/#\/word\/ne-/);
  expect(errors).toEqual([]);
});
