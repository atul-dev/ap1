import { describe, expect, it } from 'vitest';
import { courseOfId, courses, isCourseId } from '../data/courses';
import { levelsFor, lessonById, lessonsFor } from '../data/curriculum';
import { expressionById, expressionsFor } from '../data/vocabulary';
import { grammarFor } from '../data/grammar';
import { conversationsFor } from '../data/conversations';
import { sourceById } from '../data/sources';
import { validateContent } from '../services/validateContent';
import { generateLessonExercises, generateLevelAssessment, practisedIds } from '../services/exercises';
import { hydrate, initialState, isLevelUnlocked, levelBadgeId, nextStep, recordAssessmentResult } from '../services/progress';
import { languageName, pickVoice } from '../services/speech';
import { toSimpleRoman } from '../utils/romanization';

const voice = (lang: string, localService = true, name = lang) =>
  ({ lang, localService, name, voiceURI: name, default: false }) as SpeechSynthesisVoice;

describe('courses', () => {
  it('derives the course from the id prefix', () => {
    expect(courseOfId('ne-g-namaste')).toBe('nepali');
    expect(courseOfId('ne-level-3')).toBe('nepali');
    expect(courseOfId('g-namaskar')).toBe('garhwali');
    expect(courseOfId('level-3')).toBe('garhwali');
    expect(isCourseId('nepali')).toBe(true);
    expect(isCourseId('hindi')).toBe(false);
  });

  it('gives Nepali the same ten levels as Garhwali', () => {
    expect(levelsFor('nepali').map((l) => l.number)).toEqual(levelsFor('garhwali').map((l) => l.number));
    expect(levelsFor('nepali')).toHaveLength(10);
    for (const l of levelsFor('nepali')) {
      expect(l.id.startsWith('ne-')).toBe(true);
      for (const id of l.lessonIds) expect(lessonById[id]).toBeDefined();
    }
  });

  it('keeps the two courses apart', () => {
    for (const c of ['garhwali', 'nepali'] as const) {
      for (const x of [...lessonsFor(c), ...expressionsFor(c), ...grammarFor(c), ...conversationsFor(c)]) {
        expect(courseOfId(x.id)).toBe(c);
      }
    }
  });

  it('passes content validation for both courses', () => {
    expect(validateContent()).toEqual([]);
  });
});

describe('Nepali content honesty', () => {
  it('cites a Nepali source for every item and never claims review', () => {
    for (const e of expressionsFor('nepali')) {
      expect(e.verified).toBe(false);
      expect(/[ऀ-ॿ]/.test(e.native ?? "")).toBe(true);
      expect(e.sources.some((s) => sourceById[s]?.course === 'nepali')).toBe(true);
      for (const s of e.sources) expect(sourceById[s]).toBeDefined();
      if (e.confidence === 'high') expect(e.sources.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('builds exercises only from Nepali items', () => {
    for (const lesson of lessonsFor('nepali')) {
      for (const attempt of [0, 1]) {
        for (const x of generateLessonExercises(lesson, { attempt })) {
          for (const id of practisedIds(x)) expect(courseOfId(id)).toBe('nepali');
          if ('options' in x) {
            const garhwali = new Set(expressionsFor('garhwali').map((e) => e.native ?? ''));
            const nepali = new Set(expressionsFor('nepali').map((e) => e.native ?? ''));
            for (const o of x.options) expect(garhwali.has(o) && !nepali.has(o)).toBe(false);
          }
        }
      }
    }
    for (const l of levelsFor('nepali')) expect(generateLevelAssessment(l.id).length).toBeGreaterThan(0);
  });
});

describe('progress across courses', () => {
  it('unlocks Nepali levels within the Nepali course only', () => {
    let s = initialState();
    expect(isLevelUnlocked(s, 'ne-level-0')).toBe(true);
    expect(isLevelUnlocked(s, 'ne-level-1')).toBe(false);
    s = recordAssessmentResult(s, 'level-0', 1, [], Date.now()).state;
    expect(isLevelUnlocked(s, 'level-1')).toBe(true);
    expect(isLevelUnlocked(s, 'ne-level-1')).toBe(false);
    s = recordAssessmentResult(s, 'ne-level-0', 1, [], Date.now()).state;
    expect(isLevelUnlocked(s, 'ne-level-1')).toBe(true);
    expect(s.badges).toContain(levelBadgeId('ne-level-0'));
  });

  it('suggests the next step in the chosen course', () => {
    const s = initialState();
    expect(nextStep(s, 'nepali')).toEqual({ kind: 'lesson', lessonId: levelsFor('nepali')[0].lessonIds[0] });
  });

  it('sanitises the new settings on import', () => {
    const s = hydrate({ version: 1, settings: { course: 'nepali', speech: false, speechRate: 0.73333 } });
    expect(s.settings).toMatchObject({ course: 'nepali', speech: false, speechRate: 0.73 });
    const bad = hydrate({ version: 1, settings: { course: '<script>', speech: 'yes', speechRate: 99 } });
    expect(bad.settings.course).toBe('garhwali');
    expect(bad.settings.speech).toBe(true);
    expect(bad.settings.speechRate).toBeLessThanOrEqual(1.2);
    expect(hydrate({ version: 1, settings: { speechRate: -5 } }).settings.speechRate).toBeGreaterThanOrEqual(0.5);
  });
});

describe('computer voice selection', () => {
  const pick = (vs: SpeechSynthesisVoice[], c: 'nepali' | 'garhwali') => pickVoice(vs, courses[c].speechLangs, courses[c].langCode);

  it('prefers an exact Nepali voice for Nepali, on-device first', () => {
    const m = pick([voice('hi-IN'), voice('ne-NP', false, 'online'), voice('ne-NP', true, 'local')], 'nepali');
    expect(m?.voice.name).toBe('local');
    expect(m?.exact).toBe(true);
  });

  it('falls back to Hindi for Nepali and marks it approximate', () => {
    const m = pick([voice('en-US'), voice('hi-IN')], 'nepali');
    expect(m?.lang).toBe('hi');
    expect(m?.exact).toBe(false);
    expect(languageName(m!.lang)).toBe('Hindi');
  });

  it('accepts underscore tags some platforms report', () => {
    expect(pick([voice('ne_NP')], 'nepali')?.exact).toBe(true);
  });

  it('never calls a voice exact for Garhwali', () => {
    const m = pick([voice('hi-IN')], 'garhwali');
    expect(m?.lang).toBe('hi');
    expect(m?.exact).toBe(false);
    expect(pick([voice('ne-NP')], 'garhwali')?.exact).toBe(false);
  });

  it('returns nothing when no suitable voice exists', () => {
    expect(pick([voice('en-US'), voice('fr-FR')], 'nepali')).toBeNull();
    expect(pick([], 'nepali')).toBeNull();
  });
});

describe('simple romanisation of Nepali', () => {
  it('maps Nepali diacritics to plain letters', () => {
    expect(toSimpleRoman('tapāī̃')).toBe('tapaaeen');
    expect(toSimpleRoman('śanibār')).toBe('shanibaar');
  });

  it('has a Nepali pronunciation guide on every item', () => {
    for (const e of expressionsFor('nepali')) expect(e.pronunciation?.length ?? 0).toBeGreaterThan(0);
    expect(expressionById['ne-g-namaste']).toBeDefined();
  });
});

describe('songs', async () => {
  const { songs, songsFor } = await import('../data/songs');
  it('has songs in both courses, each kept to its own course', () => {
    expect(songsFor('garhwali').length).toBeGreaterThanOrEqual(3);
    expect(songsFor('nepali').length).toBeGreaterThanOrEqual(5);
    for (const c of ['garhwali', 'nepali'] as const) for (const s of songsFor(c)) expect(courseOfId(s.id)).toBe(c);
  });

  it('quotes only short phrases and cites a source for every phrase', () => {
    for (const s of songs) {
      for (const p of s.phrases) {
        expect(p.sources.length).toBeGreaterThan(0);
        expect((p.native ?? p.romanization).split(/\s+/).length).toBeLessThanOrEqual(12);
      }
    }
  });

  it('labels a song that is not in the course language', () => {
    const bedu = songs.find((s) => s.id === 'so-bedu-pako')!;
    expect(bedu.language).toMatch(/Kumaoni/);
    expect(bedu.langCode).toBe('kfy');
  });
});
