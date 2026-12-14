import { describe, expect, it } from 'vitest';
import { validateContent } from '../services/validateContent';
import { expressions } from '../data/vocabulary';
import { lessons, levels } from '../data/curriculum';
import { generateLessonExercises, generateLevelAssessment } from '../services/exercises';

describe('content integrity', () => {
  it('passes all validation rules', () => {
    expect(validateContent()).toEqual([]);
  });

  it('never marks content as native-speaker verified without a review', () => {
    for (const e of expressions) if (e.verified) expect(e.review).toBeDefined();
  });

  it('has lessons in every level', () => {
    for (const l of levels) expect(l.lessonIds.length).toBeGreaterThan(0);
  });
});

describe('exercise generation', () => {
  it('produces a valid, non-trivial exercise set for every lesson', () => {
    for (const lesson of lessons) {
      const xs = generateLessonExercises(lesson);
      expect(xs.length, lesson.id).toBeGreaterThanOrEqual(2);
      for (const x of xs) {
        if (x.type === 'choice' || x.type === 'fill' || x.type === 'listen' || x.type === 'dialogue') {
          expect(x.options, `${lesson.id}/${x.id}`).toContain(x.answer);
          expect(new Set(x.options).size, `${lesson.id}/${x.id} duplicate options`).toBe(x.options.length);
          expect(x.options.length, `${lesson.id}/${x.id}`).toBeGreaterThanOrEqual(2);
        }
        if (x.type === 'match') expect(x.pairs.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('covers every new item of a lesson at least once', () => {
    for (const lesson of lessons) {
      const xs = generateLessonExercises(lesson);
      for (const id of lesson.newItems) {
        const covered = xs.some((x) =>
          (x.type === 'choice' && x.practises?.includes(id)) ||
          ((x.type === 'order' || x.type === 'fill' || x.type === 'listen') && x.expressionId === id) ||
          (x.type === 'match' && x.pairs.some((p) => p.expressionId === id)),
        );
        expect(covered, `${lesson.id} does not practise ${id}`).toBe(true);
      }
    }
  });

  it('is deterministic per attempt and varies between attempts', () => {
    const l = lessons.find((x) => x.id === 'l1-greetings')!;
    const a = generateLessonExercises(l, { attempt: 0 }).map((x) => x.id);
    const b = generateLessonExercises(l, { attempt: 0 }).map((x) => x.id);
    const c = generateLessonExercises(l, { attempt: 1 }).map((x) => x.id);
    expect(a).toEqual(b);
    expect(a.join()).not.toEqual(c.join());
  });

  it('builds an assessment for every level', () => {
    for (const level of levels) {
      const xs = generateLevelAssessment(level.id);
      expect(xs.length, level.id).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('distractor quality', () => {
  it('never offers a same-group alternative as a wrong answer', async () => {
    const { expressionById } = await import('../data/vocabulary');
    const { sameGroup } = await import('../services/exercises');
    for (const lesson of lessons) {
      for (const x of generateLessonExercises(lesson)) {
        if (x.type === 'choice' && x.practises?.length) {
          const target = expressionById[x.practises[0]];
          const field = x.answer === target.english ? 'english' : 'romanization';
          for (const opt of x.options) {
            if (opt === x.answer) continue;
            const other = Object.values(expressionById).find((e) => e[field] === opt);
            if (other) expect(sameGroup(other, target), `${lesson.id}/${x.id}: ${opt}`).toBe(false);
          }
        }
      }
    }
  });
});

describe('audio manifest', () => {
  it('only lists recordings for real expressions, with a speaker and licence', async () => {
    const { default: manifest } = await import('../../public/audio/manifest.json');
    const { expressionById } = await import('../data/vocabulary');
    for (const r of manifest.recordings as { expressionId: string; file: string; speaker: string; license: string }[]) {
      expect(expressionById[r.expressionId], r.expressionId).toBeDefined();
      expect(r.file).toMatch(/^audio\/.+\.(mp3|ogg|m4a|opus|wav)$/);
      expect(r.speaker && r.license).toBeTruthy();
    }
  });
});

describe('spot-the-mistake exercises', () => {
  it('show real forms and exactly one wrong meaning', async () => {
    const { expressions: all } = await import('../data/vocabulary');
    const { courseOfId } = await import('../data/courses');
    for (const l of lessons) {
      // Romanised forms can coincide across courses (Garhwali and Nepali "ho").
      const byRoman = new Map(all.filter((e) => courseOfId(e.id) === courseOfId(l.id)).map((e) => [e.romanization, e]));
      const m = generateLessonExercises(l).find((x) => x.id.startsWith('auto-mistake'));
      if (!m || m.type !== 'choice') continue;
      const wrong = m.options.filter((o) => {
        const cut = o.indexOf(' — ');
        const roman = o.slice(0, cut);
        const meaning = o.slice(cut + 3);
        const e = byRoman.get(roman);
        expect(e, o).toBeDefined();
        return e!.english !== meaning;
      });
      expect(wrong).toEqual([m.answer]);
    }
  });
});
