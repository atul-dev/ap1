import { lessonById, levels } from '../data/curriculum';
import type { RomanMode } from '../utils/romanization';
import { newCard, review, type Card } from './srs';

/**
 * Pure progression logic. The React context wraps these functions and
 * persists the result to localStorage.
 */

export const LESSON_PASS_MARK = 0.8;
export const STORAGE_KEY = 'garhwali-course:v1';

export interface LessonProgress {
  bestScore: number;
  completed: boolean;
  attempts: number;
  completedAt?: number;
}

export interface LevelProgress {
  bestScore: number;
  passed: boolean;
  attempts: number;
}

export interface Settings {
  romanization: RomanMode;
  showDevanagari: boolean;
  /** Teaching language. Only English content exists today; 'hi' is reserved. */
  explanationLanguage: 'en' | 'hi';
  /** For learners who already know some Garhwali: open every level. */
  unlockAll: boolean;
  dailyGoalXp: number;
  reduceMotion: boolean;
}

export interface ProgressState {
  version: 1;
  xp: number;
  lessons: Record<string, LessonProgress>;
  levels: Record<string, LevelProgress>;
  cards: Record<string, Card>;
  /** XP earned per local date (YYYY-MM-DD). */
  activity: Record<string, number>;
  streak: { current: number; longest: number; lastDate?: string };
  badges: string[];
  reviewsDone: number;
  settings: Settings;
}

export const defaultSettings: Settings = {
  romanization: 'diacritics',
  showDevanagari: true,
  explanationLanguage: 'en',
  unlockAll: false,
  dailyGoalXp: 30,
  reduceMotion: false,
};

export function initialState(): ProgressState {
  return {
    version: 1,
    xp: 0,
    lessons: {},
    levels: {},
    cards: {},
    activity: {},
    streak: { current: 0, longest: 0 },
    badges: [],
    reviewsDone: 0,
    settings: { ...defaultSettings },
  };
}

/** Merge stored data defensively so old or partial saves never crash the app. */
export function hydrate(raw: unknown): ProgressState {
  const base = initialState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<ProgressState>;
  if (r.version !== 1) return base;
  return {
    ...base,
    ...r,
    streak: { ...base.streak, ...(r.streak ?? {}) },
    settings: { ...base.settings, ...(r.settings ?? {}) },
    lessons: r.lessons ?? {},
    levels: r.levels ?? {},
    cards: r.cards ?? {},
    activity: r.activity ?? {},
    badges: r.badges ?? [],
  };
}

export function localDate(now: number): string {
  const d = new Date(now);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function daysBetween(a: string, b: string): number {
  const [ya, ma, da] = a.split('-').map(Number);
  const [yb, mb, db] = b.split('-').map(Number);
  return Math.round((Date.UTC(yb, mb - 1, db) - Date.UTC(ya, ma - 1, da)) / 86400000);
}

/** Record XP for today and update the daily streak. */
export function addXp(state: ProgressState, amount: number, now: number): ProgressState {
  if (amount <= 0) return state;
  const today = localDate(now);
  const { lastDate, current, longest } = state.streak;
  let nextCurrent = current;
  if (lastDate !== today) {
    nextCurrent = lastDate && daysBetween(lastDate, today) === 1 ? current + 1 : 1;
  }
  return {
    ...state,
    xp: state.xp + amount,
    activity: { ...state.activity, [today]: (state.activity[today] ?? 0) + amount },
    streak: { current: nextCurrent, longest: Math.max(longest, nextCurrent), lastDate: today },
  };
}

/** Streak shown to the user: broken if the last activity was before yesterday. */
export function effectiveStreak(state: ProgressState, now: number): number {
  const { lastDate, current } = state.streak;
  if (!lastDate) return 0;
  return daysBetween(lastDate, localDate(now)) <= 1 ? current : 0;
}

/* ------------------------------------------------------------------ */
/* Unlocking                                                           */
/* ------------------------------------------------------------------ */

export function isLevelUnlocked(state: ProgressState, levelId: string): boolean {
  if (state.settings.unlockAll) return true;
  const idx = levels.findIndex((l) => l.id === levelId);
  if (idx <= 0) return true;
  return !!state.levels[levels[idx - 1].id]?.passed;
}

export function isLessonCompleted(state: ProgressState, lessonId: string): boolean {
  return !!state.lessons[lessonId]?.completed;
}

export function isLessonUnlocked(state: ProgressState, lessonId: string): boolean {
  const lesson = lessonById[lessonId];
  if (!lesson) return false;
  if (state.settings.unlockAll) return true;
  if (!isLevelUnlocked(state, lesson.levelId)) return false;
  const level = levels.find((l) => l.id === lesson.levelId)!;
  const idx = level.lessonIds.indexOf(lessonId);
  return idx === 0 || isLessonCompleted(state, level.lessonIds[idx - 1]);
}

export function isAssessmentAvailable(state: ProgressState, levelId: string): boolean {
  const level = levels.find((l) => l.id === levelId);
  if (!level) return false;
  if (state.settings.unlockAll) return true;
  return isLevelUnlocked(state, levelId) && level.lessonIds.every((id) => isLessonCompleted(state, id));
}

/** The next thing the learner should do. */
export function nextStep(
  state: ProgressState,
): { kind: 'lesson'; lessonId: string } | { kind: 'assessment'; levelId: string } | { kind: 'done' } {
  for (const level of levels) {
    for (const id of level.lessonIds) {
      if (!isLessonCompleted(state, id)) {
        if (isLessonUnlocked(state, id)) return { kind: 'lesson', lessonId: id };
        break;
      }
    }
    if (!state.levels[level.id]?.passed) {
      if (isAssessmentAvailable(state, level.id)) return { kind: 'assessment', levelId: level.id };
      if (!state.settings.unlockAll) return { kind: 'done' };
    }
  }
  return { kind: 'done' };
}

export function levelCompletion(state: ProgressState, levelId: string): number {
  const level = levels.find((l) => l.id === levelId)!;
  const done = level.lessonIds.filter((id) => isLessonCompleted(state, id)).length;
  return level.lessonIds.length ? done / level.lessonIds.length : 0;
}

/* ------------------------------------------------------------------ */
/* Recording results                                                   */
/* ------------------------------------------------------------------ */

export interface AnswerRecord {
  exerciseId: string;
  correct: boolean;
  expressionIds: string[];
}

function applyAnswersToCards(cards: Record<string, Card>, answers: AnswerRecord[], now: number) {
  const next = { ...cards };
  for (const a of answers) {
    for (const id of a.expressionIds) {
      if (next[id]) next[id] = review(next[id], a.correct, now);
    }
  }
  return next;
}

export function recordLessonResult(
  state: ProgressState,
  lessonId: string,
  score: number,
  answers: AnswerRecord[],
  now: number,
): { state: ProgressState; passed: boolean; xpGained: number; newBadges: string[] } {
  const lesson = lessonById[lessonId];
  const prev = state.lessons[lessonId];
  const passed = score >= LESSON_PASS_MARK;
  const firstCompletion = passed && !prev?.completed;
  const correctCount = answers.filter((a) => a.correct).length;
  const xpGained = correctCount + (firstCompletion ? 10 : passed ? 3 : 0) + (score === 1 ? 5 : 0);

  let cards = applyAnswersToCards(state.cards, answers, now);
  if (passed) {
    for (const id of lesson.newItems) if (!cards[id]) cards = { ...cards, [id]: newCard(id, now) };
  }

  let next: ProgressState = {
    ...state,
    cards,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        bestScore: Math.max(prev?.bestScore ?? 0, score),
        completed: !!prev?.completed || passed,
        attempts: (prev?.attempts ?? 0) + 1,
        completedAt: prev?.completedAt ?? (passed ? now : undefined),
      },
    },
  };
  next = addXp(next, xpGained, now);
  const { state: withBadges, newBadges } = awardBadges(next, { perfect: score === 1, now });
  return { state: withBadges, passed, xpGained, newBadges };
}

export function recordAssessmentResult(
  state: ProgressState,
  levelId: string,
  score: number,
  answers: AnswerRecord[],
  now: number,
): { state: ProgressState; passed: boolean; xpGained: number; newBadges: string[] } {
  const level = levels.find((l) => l.id === levelId)!;
  const prev = state.levels[levelId];
  const passed = score >= level.assessmentPassMark;
  const xpGained = answers.filter((a) => a.correct).length + (passed && !prev?.passed ? 25 : 0);
  let next: ProgressState = {
    ...state,
    cards: applyAnswersToCards(state.cards, answers, now),
    levels: {
      ...state.levels,
      [levelId]: {
        bestScore: Math.max(prev?.bestScore ?? 0, score),
        passed: !!prev?.passed || passed,
        attempts: (prev?.attempts ?? 0) + 1,
      },
    },
  };
  next = addXp(next, xpGained, now);
  const { state: withBadges, newBadges } = awardBadges(next, { now });
  return { state: withBadges, passed, xpGained, newBadges };
}

export function recordReviewResult(
  state: ProgressState,
  answers: AnswerRecord[],
  now: number,
): { state: ProgressState; xpGained: number; newBadges: string[] } {
  const xpGained = answers.filter((a) => a.correct).length;
  let next: ProgressState = {
    ...state,
    cards: applyAnswersToCards(state.cards, answers, now),
    reviewsDone: state.reviewsDone + answers.length,
  };
  next = addXp(next, xpGained, now);
  const { state: withBadges, newBadges } = awardBadges(next, { now });
  return { state: withBadges, xpGained, newBadges };
}

/* ------------------------------------------------------------------ */
/* Badges                                                              */
/* ------------------------------------------------------------------ */

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const badgeDefs: BadgeDef[] = [
  { id: 'first-step', title: 'First step', description: 'Complete your first lesson.', icon: '🌱' },
  { id: 'perfect', title: 'Flawless', description: 'Score 100% in a lesson.', icon: '✨' },
  { id: 'streak-3', title: 'Three days', description: 'Learn three days in a row.', icon: '🔥' },
  { id: 'streak-7', title: 'A full week', description: 'Learn seven days in a row.', icon: '🏔️' },
  { id: 'xp-250', title: 'Climber', description: 'Earn 250 XP.', icon: '🥾' },
  { id: 'xp-1000', title: 'Summit seeker', description: 'Earn 1,000 XP.', icon: '⛰️' },
  { id: 'reviewer', title: 'Keeper of words', description: 'Answer 50 review questions.', icon: '📚' },
  ...levels.map((l) => ({
    id: `level-${l.number}`,
    title: `Level ${l.number} complete`,
    description: `Pass the ${l.title} level test.`,
    icon: l.number === levels.length - 1 ? '🏆' : '🏅',
  })),
];

export function awardBadges(
  state: ProgressState,
  ctx: { perfect?: boolean; now: number },
): { state: ProgressState; newBadges: string[] } {
  const has = new Set(state.badges);
  const earned: string[] = [];
  const give = (id: string, cond: boolean) => {
    if (cond && !has.has(id)) {
      has.add(id);
      earned.push(id);
    }
  };
  give('first-step', Object.values(state.lessons).some((l) => l.completed));
  give('perfect', !!ctx.perfect);
  give('streak-3', state.streak.current >= 3);
  give('streak-7', state.streak.current >= 7);
  give('xp-250', state.xp >= 250);
  give('xp-1000', state.xp >= 1000);
  give('reviewer', state.reviewsDone >= 50);
  for (const l of levels) give(`level-${l.number}`, !!state.levels[l.id]?.passed);
  return { state: earned.length ? { ...state, badges: [...state.badges, ...earned] } : state, newBadges: earned };
}
