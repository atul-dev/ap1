import { describe, expect, it } from 'vitest';
import { levels } from '../data/curriculum';
import {
  addXp,
  effectiveStreak,
  hydrate,
  initialState,
  isAssessmentAvailable,
  isLessonUnlocked,
  isLevelUnlocked,
  nextStep,
  recordAssessmentResult,
  recordLessonResult,
  recordReviewResult,
} from '../services/progress';
import { dueCards, newCard, review } from '../services/srs';

const DAY = 86400000;
const T0 = new Date(2026, 0, 10, 12).getTime();

describe('lesson mastery and unlocking', () => {
  it('starts with only the first lesson of level 0 open', () => {
    const s = initialState();
    const [first, second] = levels[0].lessonIds;
    expect(isLessonUnlocked(s, first)).toBe(true);
    expect(isLessonUnlocked(s, second)).toBe(false);
    expect(isLevelUnlocked(s, 'level-1')).toBe(false);
    expect(nextStep(s)).toEqual({ kind: 'lesson', lessonId: first });
  });

  it('requires 80% to complete a lesson', () => {
    const s = initialState();
    const id = levels[0].lessonIds[0];
    const fail = recordLessonResult(s, id, 0.7, [], T0);
    expect(fail.passed).toBe(false);
    expect(fail.state.lessons[id].completed).toBe(false);
    expect(isLessonUnlocked(fail.state, levels[0].lessonIds[1])).toBe(false);

    const pass = recordLessonResult(fail.state, id, 0.8, [], T0);
    expect(pass.passed).toBe(true);
    expect(pass.state.lessons[id].completed).toBe(true);
    expect(pass.state.lessons[id].attempts).toBe(2);
    expect(isLessonUnlocked(pass.state, levels[0].lessonIds[1])).toBe(true);
  });

  it('keeps a lesson completed even if a later retry fails', () => {
    const id = levels[0].lessonIds[0];
    const a = recordLessonResult(initialState(), id, 1, [], T0).state;
    const b = recordLessonResult(a, id, 0.2, [], T0).state;
    expect(b.lessons[id].completed).toBe(true);
    expect(b.lessons[id].bestScore).toBe(1);
  });

  it('opens the level test only after all lessons, and the next level only after passing it', () => {
    let s = initialState();
    for (const id of levels[0].lessonIds) {
      expect(isAssessmentAvailable(s, 'level-0')).toBe(false);
      s = recordLessonResult(s, id, 1, [], T0).state;
    }
    expect(isAssessmentAvailable(s, 'level-0')).toBe(true);
    expect(nextStep(s)).toEqual({ kind: 'assessment', levelId: 'level-0' });
    s = recordAssessmentResult(s, 'level-0', 0.6, [], T0).state;
    expect(isLevelUnlocked(s, 'level-1')).toBe(false);
    const passed = recordAssessmentResult(s, 'level-0', 0.9, [], T0);
    expect(passed.passed).toBe(true);
    expect(isLevelUnlocked(passed.state, 'level-1')).toBe(true);
    expect(passed.newBadges).toContain('level-0');
    expect(nextStep(passed.state)).toEqual({ kind: 'lesson', lessonId: levels[1].lessonIds[0] });
  });

  it('unlockAll opens everything (for learners who already know some Garhwali)', () => {
    const s = initialState();
    s.settings.unlockAll = true;
    expect(isLevelUnlocked(s, 'level-9')).toBe(true);
    expect(isLessonUnlocked(s, levels[9].lessonIds[1])).toBe(true);
  });

  it('adds new lesson items to spaced repetition only when the lesson is passed', () => {
    const lessonId = levels[1].lessonIds[0];
    const failed = recordLessonResult(initialState(), lessonId, 0.5, [], T0).state;
    expect(Object.keys(failed.cards)).toHaveLength(0);
    const passed = recordLessonResult(initialState(), lessonId, 0.9, [], T0).state;
    expect(Object.keys(passed.cards).length).toBeGreaterThan(0);
  });
});

describe('spaced repetition', () => {
  it('moves cards up on success and resets on failure', () => {
    const c = newCard('x', T0);
    expect(c.due).toBe(T0 + DAY);
    const up = review(c, true, T0 + DAY);
    expect(up.box).toBe(2);
    const up2 = review(up, true, T0 + DAY);
    expect(up2.box).toBe(3);
    expect(up2.due).toBe(T0 + DAY + 3 * DAY);
    const down = review(up2, false, T0 + 2 * DAY);
    expect(down.box).toBe(1);
    expect(down.lapses).toBe(1);
  });

  it('lists due cards', () => {
    const cards = { a: newCard('a', T0), b: { ...newCard('b', T0), due: T0 - 1 } };
    expect(dueCards(cards, T0).map((c) => c.id)).toEqual(['b']);
  });

  it('updates cards from review answers and counts XP', () => {
    let s = initialState();
    s = { ...s, cards: { a: { ...newCard('a', T0), due: T0 } } };
    const r = recordReviewResult(s, [{ exerciseId: 'q', correct: true, expressionIds: ['a'] }], T0);
    expect(r.state.cards.a.box).toBe(2);
    expect(r.xpGained).toBe(1);
    expect(r.state.reviewsDone).toBe(1);
  });
});

describe('streaks and persistence', () => {
  it('counts consecutive days and resets after a gap', () => {
    let s = addXp(initialState(), 5, T0);
    expect(s.streak.current).toBe(1);
    s = addXp(s, 5, T0 + 1000);
    expect(s.streak.current).toBe(1);
    s = addXp(s, 5, T0 + DAY);
    expect(s.streak.current).toBe(2);
    expect(effectiveStreak(s, T0 + DAY * 2)).toBe(2);
    expect(effectiveStreak(s, T0 + DAY * 3)).toBe(0);
    s = addXp(s, 5, T0 + DAY * 4);
    expect(s.streak.current).toBe(1);
    expect(s.streak.longest).toBe(2);
  });

  it('hydrates safely from garbage or partial data', () => {
    expect(hydrate(null)).toEqual(initialState());
    expect(hydrate({ version: 99 })).toEqual(initialState());
    const partial = hydrate({ version: 1, xp: 42, settings: { romanization: 'simple' } });
    expect(partial.xp).toBe(42);
    expect(partial.settings.romanization).toBe('simple');
    expect(partial.settings.showDevanagari).toBe(true);
  });
});
