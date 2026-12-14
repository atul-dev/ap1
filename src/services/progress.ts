import { lessonById, levelById, levels, levelsFor } from '../data/curriculum';
import { courseOfId, courses, isCourseId, type CourseId } from '../data/courses';
import type { RomanMode } from '../utils/romanization';
import { expressionById } from '../data/vocabulary';
import { MAX_BOX, newCard, review, type Card } from './srs';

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
  /** The language the learner is studying right now. */
  course: CourseId;
  romanization: RomanMode;
  showDevanagari: boolean;
  /** Teaching language. Only English content exists today; 'hi' is reserved. */
  explanationLanguage: 'en' | 'hi';
  /** For learners who already know some Garhwali: open every level. */
  unlockAll: boolean;
  dailyGoalXp: number;
  reduceMotion: boolean;
  /** Show the computer-voice (text-to-speech) buttons. */
  speech: boolean;
  /** Computer-voice speed, 0.5–1.2 (1 = normal). */
  speechRate: number;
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
  course: 'garhwali',
  romanization: 'diacritics',
  showDevanagari: true,
  explanationLanguage: 'en',
  unlockAll: false,
  dailyGoalXp: 30,
  reduceMotion: false,
  speech: true,
  speechRate: 0.85,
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
/** Largest progress file accepted on import (bytes). A full course is ~100 KB. */
export const MAX_IMPORT_BYTES = 1_000_000;
const MAX_ACTIVITY_DAYS = 3660;
const MAX_TIME = 8.64e15; // largest valid Date

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, min: number, max: number, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
const int = (v: unknown, min: number, max: number, fallback: number) => Math.round(num(v, min, max, fallback));
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback);
const optTime = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= MAX_TIME ? v : undefined);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const own = (o: Record<string, unknown>, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** Keep only entries whose key is a known id, validating each value. */
function pick<T>(raw: unknown, isKnown: (id: string) => boolean, clean: (v: Record<string, unknown>, id: string) => T): Record<string, T> {
  const out: Record<string, T> = {};
  if (!isObj(raw)) return out;
  for (const id of Object.keys(raw)) {
    const v = raw[id];
    if (isKnown(id) && isObj(v)) out[id] = clean(v, id);
  }
  return out;
}

/**
 * Turns anything read from localStorage or an imported file into a valid
 * ProgressState. Stored data is untrusted: every field is type-checked and
 * clamped, unknown keys are dropped, and only ids that exist in the course are
 * kept, so malformed or hostile data cannot crash the app, smuggle in extra
 * properties or grow without bound.
 */
export function hydrate(raw: unknown): ProgressState {
  const base = initialState();
  if (!isObj(raw) || raw.version !== 1) return base;
  const levelIds = new Set(levels.map((l) => l.id));
  const badgeIds = new Set(badgeDefs.map((b) => b.id));

  const lessons = pick(raw.lessons, (id) => own(lessonById, id), (v): LessonProgress => ({
    bestScore: num(v.bestScore, 0, 1, 0),
    completed: bool(v.completed, false),
    attempts: int(v.attempts, 0, 1e6, 0),
    completedAt: optTime(v.completedAt),
  }));
  const levelsProgress = pick(raw.levels, (id) => levelIds.has(id), (v): LevelProgress => ({
    bestScore: num(v.bestScore, 0, 1, 0),
    passed: bool(v.passed, false),
    attempts: int(v.attempts, 0, 1e6, 0),
  }));
  const cards = pick(raw.cards, (id) => own(expressionById, id), (v, id): Card => ({
    id,
    box: int(v.box, 1, MAX_BOX, 1),
    due: optTime(v.due) ?? 0,
    lapses: int(v.lapses, 0, 1e6, 0),
    reviews: int(v.reviews, 0, 1e6, 0),
    lastReviewed: optTime(v.lastReviewed),
  }));

  const activity: Record<string, number> = {};
  if (isObj(raw.activity)) {
    const days = Object.keys(raw.activity).filter((d) => DATE_RE.test(d)).sort().slice(-MAX_ACTIVITY_DAYS);
    for (const d of days) activity[d] = int(raw.activity[d], 0, 1e6, 0);
  }

  const st = isObj(raw.streak) ? raw.streak : {};
  const se = isObj(raw.settings) ? raw.settings : {};
  const d = base.settings;
  return {
    version: 1,
    xp: int(raw.xp, 0, 1e9, 0),
    lessons,
    levels: levelsProgress,
    cards,
    activity,
    streak: {
      current: int(st.current, 0, 1e5, 0),
      longest: int(st.longest, 0, 1e5, 0),
      lastDate: typeof st.lastDate === 'string' && DATE_RE.test(st.lastDate) ? st.lastDate : undefined,
    },
    badges: Array.isArray(raw.badges) ? [...new Set(raw.badges.filter((b): b is string => typeof b === 'string' && badgeIds.has(b)))] : [],
    reviewsDone: int(raw.reviewsDone, 0, 1e9, 0),
    settings: {
      course: isCourseId(se.course) ? se.course : d.course,
      romanization: se.romanization === 'simple' || se.romanization === 'diacritics' ? se.romanization : d.romanization,
      showDevanagari: bool(se.showDevanagari, d.showDevanagari),
      explanationLanguage: se.explanationLanguage === 'hi' || se.explanationLanguage === 'en' ? se.explanationLanguage : d.explanationLanguage,
      unlockAll: bool(se.unlockAll, d.unlockAll),
      dailyGoalXp: int(se.dailyGoalXp, 5, 500, d.dailyGoalXp),
      reduceMotion: bool(se.reduceMotion, d.reduceMotion),
      speech: bool(se.speech, d.speech),
      speechRate: Math.round(num(se.speechRate, 0.5, 1.2, d.speechRate) * 100) / 100,
    },
  };
}

/** Parses a progress backup. Returns null for anything that is not one. */
export function parseBackup(text: string): ProgressState | null {
  if (text.length > MAX_IMPORT_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(text);
    return isObj(parsed) && parsed.version === 1 ? hydrate(parsed) : null;
  } catch {
    return null;
  }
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
  const level = levelById[levelId];
  if (!level) return false;
  const list = levelsFor(courseOfId(levelId));
  const idx = list.indexOf(level);
  if (idx <= 0) return true;
  return !!state.levels[list[idx - 1].id]?.passed;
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
  course: CourseId = state.settings.course,
): { kind: 'lesson'; lessonId: string } | { kind: 'assessment'; levelId: string } | { kind: 'done' } {
  for (const level of levelsFor(course)) {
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
  /** Set on level badges; general badges count across both courses. */
  course?: CourseId;
}

export const badgeDefs: BadgeDef[] = [
  { id: 'first-step', title: 'First step', description: 'Complete your first lesson.', icon: '🌱' },
  { id: 'perfect', title: 'Flawless', description: 'Score 100% in a lesson.', icon: '✨' },
  { id: 'streak-3', title: 'Three days', description: 'Learn three days in a row.', icon: '🔥' },
  { id: 'streak-7', title: 'A full week', description: 'Learn seven days in a row.', icon: '🏔️' },
  { id: 'xp-250', title: 'Climber', description: 'Earn 250 XP.', icon: '🥾' },
  { id: 'xp-1000', title: 'Summit seeker', description: 'Earn 1,000 XP.', icon: '⛰️' },
  { id: 'reviewer', title: 'Keeper of words', description: 'Answer 50 review questions.', icon: '📚' },
  ...levels.map((l) => {
    const course = courses[courseOfId(l.id)];
    const last = levelsFor(course.id).length - 1;
    return {
      id: levelBadgeId(l.id),
      title: course.id === 'garhwali' ? `Level ${l.number} complete` : `${course.name} level ${l.number} complete`,
      description: `Pass the ${course.name} ${l.title} level test.`,
      icon: l.number === last ? '🏆' : '🏅',
      course: course.id,
    };
  }),
];

/** Garhwali level badges keep their original ids so earlier saves stay valid. */
export function levelBadgeId(levelId: string): string {
  const level = levelById[levelId];
  return courseOfId(levelId) === 'garhwali' ? `level-${level.number}` : `${levelId}-badge`;
}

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
  for (const l of levels) give(levelBadgeId(l.id), !!state.levels[l.id]?.passed);
  return { state: earned.length ? { ...state, badges: [...state.badges, ...earned] } : state, newBadges: earned };
}
