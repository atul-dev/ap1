import { conversationById } from '../data/conversations';
import { lessonById, levelById } from '../data/curriculum';
import { expressionById, expressionsFor } from '../data/vocabulary';
import { courseOfId, type CourseId } from '../data/courses';
import type {
  ChoiceExercise,
  DialogueExercise,
  Exercise,
  Expression,
  FillExercise,
  Lesson,
  MatchExercise,
  OrderExercise,
} from '../types/content';
import { tokenize } from '../utils/romanization';
import { hashString, mulberry32, sample, shuffle } from '../utils/random';

/**
 * Exercise generation. Everything is built from attested expressions in the
 * data files; nothing here composes new Garhwali.
 */

export interface GenerateOptions {
  /** Changes the shuffle between attempts. */
  attempt?: number;
  /** Expression ids that have an audio recording. */
  audioIds?: Set<string>;
  /** Maximum number of exercises. */
  max?: number;
}

const uniq = <T,>(a: T[]) => [...new Set(a)];

/** Overlapping meanings (alternatives, near-synonyms) must not be used as distractors. */
export function sameGroup(a: Expression, b: Expression): boolean {
  return (
    (!!a.group && a.group === b.group) ||
    !!a.alternatives?.includes(b.id) ||
    !!b.alternatives?.includes(a.id)
  );
}

/** Tokens that are spelling variants of each other (cha / ch / chha). */
function similarTile(a: string, b: string): boolean {
  return a.startsWith(b) || b.startsWith(a);
}

/** Distractor candidates: same kind and category first, then same kind. */
function distractorPool(target: Expression): Expression[] {
  // Never mix languages: wrong answers come from the target's own course.
  const others = expressionsFor(courseOfId(target.id)).filter(
    (e) => e.id !== target.id && e.english !== target.english && !sameGroup(e, target),
  );
  const sameCat = others.filter((e) => e.category === target.category && e.kind === target.kind);
  const sameKind = others.filter((e) => e.kind === target.kind);
  return [...sameCat, ...sameKind.filter((e) => !sameCat.includes(e))];
}

function pickDistractors(
  target: Expression,
  field: 'english' | 'romanization',
  rand: () => number,
  n = 3,
): string[] {
  const pool = distractorPool(target);
  // Prefer the same category, but shuffle within the two tiers.
  const sameCat = shuffle(pool.filter((e) => e.category === target.category), rand);
  const rest = shuffle(pool.filter((e) => e.category !== target.category), rand);
  const values = uniq([...sameCat, ...rest].map((e) => e[field])).filter((v) => v !== target[field]);
  return values.slice(0, n);
}

export function meaningChoice(target: Expression, rand: () => number, idSuffix = ''): ChoiceExercise {
  const options = shuffle([target.english, ...pickDistractors(target, 'english', rand)], rand);
  return {
    type: 'choice',
    id: `auto-g2e-${target.id}${idSuffix}`,
    prompt: 'What does this mean?',
    focus: { expressionId: target.id, show: 'native' },
    options,
    answer: target.english,
    practises: [target.id],
    skill: target.kind === 'sentence' ? 'reading' : 'vocabulary',
  };
}

export function formChoice(target: Expression, rand: () => number, idSuffix = ''): ChoiceExercise {
  const options = shuffle([target.romanization, ...pickDistractors(target, 'romanization', rand)], rand);
  return {
    type: 'choice',
    id: `auto-e2g-${target.id}${idSuffix}`,
    prompt: 'How do you say this in Garhwali?',
    focus: { expressionId: target.id, show: 'english' },
    options,
    answer: target.romanization,
    practises: [target.id],
    skill: 'vocabulary',
  };
}

export function listenChoice(target: Expression, rand: () => number): Exercise {
  const options = shuffle([target.english, ...pickDistractors(target, 'english', rand)], rand);
  return {
    type: 'listen',
    id: `auto-listen-${target.id}`,
    prompt: 'Listen and choose the meaning.',
    expressionId: target.id,
    options,
    answer: target.english,
    skill: 'listening',
  };
}

export function orderExercise(target: Expression): OrderExercise | null {
  const tiles = tokenize(target.romanization);
  if (tiles.length < 3) return null;
  return {
    type: 'order',
    id: `auto-order-${target.id}`,
    prompt: `Put the words in order: "${target.english}"`,
    expressionId: target.id,
    tiles,
    skill: 'grammar',
  };
}

/** Single-word tiles that appear anywhere in the course, for fill-in distractors. */
const tileVocabulary: Partial<Record<CourseId, string[]>> = {};
function allTiles(course: CourseId): string[] {
  if (!tileVocabulary[course]) {
    tileVocabulary[course] = uniq(
      expressionsFor(course)
        .filter((e) => e.kind !== 'word' || !e.romanization.includes('/'))
        .flatMap((e) => tokenize(e.romanization))
        .filter((t) => t.length > 1 && !/^[A-Z]/.test(t)),
    );
  }
  return tileVocabulary[course]!;
}

export function fillExercise(target: Expression, rand: () => number): FillExercise | null {
  const tiles = tokenize(target.romanization);
  if (tiles.length < 3) return null;
  // Do not blank proper names (capitalised) — they are not Garhwali to learn.
  const candidates = tiles.map((t, i) => ({ t, i })).filter(({ t }) => !/^[A-Z]/.test(t) && t.length > 1);
  if (!candidates.length) return null;
  const { t: answer, i } = candidates[Math.floor(rand() * candidates.length)];
  const template = tiles.map((t, j) => (j === i ? '___' : t)).join(' ');
  const distractors = sample(
    allTiles(courseOfId(target.id)).filter((t) => !similarTile(t, answer) && !tiles.includes(t)),
    3,
    rand,
  );
  return {
    type: 'fill',
    id: `auto-fill-${target.id}`,
    prompt: `Complete the sentence: "${target.english}"`,
    expressionId: target.id,
    template,
    options: shuffle([answer, ...distractors], rand),
    answer,
    skill: 'grammar',
  };
}

export function matchExercise(items: Expression[], rand: () => number, id: string): MatchExercise | null {
  const words = uniq(items.filter((e) => e.kind !== 'sentence'));
  // Avoid ambiguous pairs that share an English meaning.
  const distinct: Expression[] = [];
  for (const w of shuffle(words, rand)) {
    if (!distinct.some((d) => d.english === w.english || d.romanization === w.romanization || sameGroup(d, w)))
      distinct.push(w);
  }
  if (distinct.length < 3) return null;
  return {
    type: 'match',
    id,
    prompt: 'Match each Garhwali word with its meaning.',
    pairs: distinct.slice(0, 5).map((e) => ({ left: e.romanization, right: e.english, expressionId: e.id })),
    skill: 'vocabulary',
  };
}

export function dialogueExercises(conversationId: string, rand: () => number): DialogueExercise[] {
  const conv = conversationById[conversationId];
  if (!conv) return [];
  const linePool = uniq(
    expressionsFor(courseOfId(conversationId))
      .filter(
        (e) =>
          e.kind !== 'word' &&
          !['proverbs', 'food', 'verbs'].includes(e.category) &&
          e.label !== 'region-specific',
      )
      .map((e) => e.id),
  );
  const out: DialogueExercise[] = [];
  conv.turns.forEach((turn, index) => {
    if (index === 0) return;
    const answer = turn.expressionId;
    const answerEnglish = expressionById[answer].english;
    const others = shuffle(
      linePool.filter(
        (id) =>
          id !== answer &&
          expressionById[id].english !== answerEnglish &&
          !sameGroup(expressionById[id], expressionById[answer]),
      ),
      rand,
    ).slice(0, 2);
    out.push({
      type: 'dialogue',
      id: `auto-dlg-${conversationId}-${index}`,
      prompt: `What does ${conv.speakers[turn.speaker]} say next?`,
      conversationId,
      turnIndex: index,
      options: shuffle([answer, ...others], rand),
      answer,
      skill: 'conversation',
    });
  });
  return out;
}

function exercisesForItem(e: Expression, rand: () => number, audio: boolean, isNew: boolean): Exercise[] {
  const out: Exercise[] = [];
  if (audio) out.push(listenChoice(e, rand));
  if (e.kind === 'sentence') {
    const order = orderExercise(e);
    const fill = fillExercise(e, rand);
    out.push(meaningChoice(e, rand));
    if (order) out.push(order);
    if (fill && isNew) out.push(fill);
  } else {
    out.push(meaningChoice(e, rand));
    if (isNew) out.push(formChoice(e, rand));
  }
  return out;
}

/** Build the practice set for a lesson. */
/**
 * "Spot the mistake": four attested word–meaning pairs, one of which has been
 * given the meaning of a different word. Only real forms are shown; the
 * mistake is in the English, so no incorrect Garhwali is invented.
 */
export function spotMistakeExercise(items: Expression[], rand: () => number, id: string): ChoiceExercise | null {
  const shown: Expression[] = [];
  for (const e of shuffle(items, rand)) {
    if (shown.length === 4) break;
    if (e.kind === 'sentence') continue;
    if (shown.some((x) => x.english === e.english || x.romanization === e.romanization || sameGroup(x, e))) continue;
    shown.push(e);
  }
  if (shown.length < 4) return null;
  const target = shown[Math.floor(rand() * shown.length)];
  const wrong = distractorPool(target).find(
    (d) => d.kind !== 'sentence' && shown.every((x) => x.english !== d.english && !sameGroup(x, d)),
  );
  if (!wrong) return null;
  const pair = (e: Expression, meaning = e.english) => `${e.romanization} — ${meaning}`;
  const answer = pair(target, wrong.english);
  return {
    type: 'choice',
    id,
    prompt: 'Spot the mistake: which pair is wrong?',
    options: shown.map((e) => (e === target ? answer : pair(e))),
    answer,
    explanation: `${target.romanization} means “${target.english}”, not “${wrong.english}”.`,
    practises: [target.id],
    skill: 'vocabulary',
  };
}

export function generateLessonExercises(lesson: Lesson, opts: GenerateOptions = {}): Exercise[] {
  const rand = mulberry32(hashString(lesson.id) + (opts.attempt ?? 0) * 7919);
  const audioIds = opts.audioIds ?? new Set<string>();
  const max = opts.max ?? 14;

  const newItems = lesson.newItems.map((id) => expressionById[id]);
  const reviewItems = (lesson.reviewItems ?? []).map((id) => expressionById[id]);

  const authored = lesson.exercises ?? [];
  const generated: Exercise[] = [];

  for (const e of newItems) generated.push(...exercisesForItem(e, rand, audioIds.has(e.id), true));
  for (const e of reviewItems) generated.push(...exercisesForItem(e, rand, audioIds.has(e.id), false));

  const match = matchExercise([...newItems, ...reviewItems], rand, `auto-match-${lesson.id}`);
  const dialogue = lesson.conversationId ? dialogueExercises(lesson.conversationId, rand) : [];
  const mistake = spotMistakeExercise([...newItems, ...reviewItems], rand, `auto-mistake-${lesson.id}`);

  // Guarantee coverage: one meaning question per new item, then fill up.
  const mustHave = newItems.map((e) => generated.find((x) => x.type === 'choice' && x.practises?.[0] === e.id)!).filter(Boolean);
  let pool = [...authored, ...(match ? [match] : []), ...(mistake ? [mistake] : []), ...dialogue.slice(0, 3), ...mustHave];
  const required = pool.length;
  const rest = shuffle(
    generated.filter((x) => !pool.includes(x)),
    rand,
  );
  pool = [...pool, ...rest];
  const limit = Math.max(max, required);
  const chosen = pool.slice(0, limit);
  // Keep authored questions together at the start for information lessons;
  // otherwise interleave.
  return lesson.informational ? chosen : shuffle(chosen, rand);
}

/** Level assessment: a mix across every lesson of the level. */
export function generateLevelAssessment(levelId: string, opts: GenerateOptions = {}): Exercise[] {
  const level = levelById[levelId];
  const rand = mulberry32(hashString(levelId) + (opts.attempt ?? 0) * 104729);
  const audioIds = opts.audioIds ?? new Set<string>();
  const lessonsOfLevel = level.lessonIds.map((id) => lessonById[id]);

  const authored = lessonsOfLevel.flatMap((l) => l.exercises ?? []);
  const items = uniq(lessonsOfLevel.flatMap((l) => [...l.newItems, ...(l.reviewItems ?? [])])).map(
    (id) => expressionById[id],
  );

  const generated: Exercise[] = [];
  for (const e of sample(items, 10, rand)) {
    const xs = exercisesForItem(e, rand, audioIds.has(e.id), true);
    generated.push(xs[Math.floor(rand() * xs.length)]);
  }
  const match = matchExercise(items, rand, `auto-match-${levelId}`);
  const convIds = uniq(lessonsOfLevel.map((l) => l.conversationId).filter(Boolean) as string[]);
  const dialogue = convIds.flatMap((c) => sample(dialogueExercises(c, rand), 1, rand));

  const mistake = spotMistakeExercise(items, rand, `auto-mistake-${levelId}`);
  const all = [
    ...sample(authored, Math.min(authored.length, 5), rand),
    ...generated,
    ...(match ? [match] : []),
    ...(mistake ? [mistake] : []),
    ...dialogue,
  ];
  return shuffle(all, rand).slice(0, 15);
}

/** Exercises for an arbitrary list of items (review and practice sessions). */
export function generateItemPractice(ids: string[], opts: GenerateOptions & { seed?: string } = {}): Exercise[] {
  const rand = mulberry32(hashString(opts.seed ?? ids.join(',')) + (opts.attempt ?? 0));
  const audioIds = opts.audioIds ?? new Set<string>();
  const items = ids.map((id) => expressionById[id]).filter(Boolean);
  const out: Exercise[] = [];
  for (const e of items) {
    const xs = exercisesForItem(e, rand, audioIds.has(e.id), true);
    out.push(xs[Math.floor(rand() * xs.length)]);
  }
  return out.slice(0, opts.max ?? 20);
}

/** Which expression ids an exercise practises (for spaced repetition updates). */
export function practisedIds(x: Exercise): string[] {
  switch (x.type) {
    case 'choice':
      return x.practises ?? [];
    case 'match':
      return x.pairs.map((p) => p.expressionId).filter(Boolean) as string[];
    case 'order':
    case 'fill':
    case 'listen':
      return [x.expressionId];
    case 'dialogue':
      return [x.answer];
  }
}
