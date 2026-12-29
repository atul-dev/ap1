import { conversations } from '../data/conversations';
import { lessons, levels } from '../data/curriculum';
import { alternativeSets, comparisons, varieties } from '../data/dialects';
import { grammarTopics } from '../data/grammar';
import { sourceById } from '../data/sources';
import { expressionById, expressions } from '../data/vocabulary';
import { songs } from '../data/songs';
import type { Block, Exercise } from '../types/content';
import { courseOfId } from '../data/courses';
import { nepaliAlternativeSets, nepaliDialectGroups, nepaliRegisterTable } from '../data/nepali/dialects';

/**
 * Integrity checks for the course content. Run by the unit tests and by
 * `npm run validate`. Content editors get a precise list of problems
 * instead of a broken page.
 */
export function validateContent(): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(m);

  // ---- unique ids
  const seen = new Set<string>();
  for (const id of [
    ...expressions.map((e) => e.id),
    ...lessons.map((l) => l.id),
    ...levels.map((l) => l.id),
    ...grammarTopics.map((g) => g.id),
    ...conversations.map((c) => c.id),
    ...songs.map((s) => s.id),
  ]) {
    if (seen.has(id)) err(`Duplicate id: ${id}`);
    seen.add(id);
  }

  // ---- expressions
  for (const e of expressions) {
    if (!e.sources.length) err(`${e.id}: no sources`);
    for (const s of e.sources) if (!sourceById[s]) err(`${e.id}: unknown source "${s}"`);
    if (e.verified && !e.review) err(`${e.id}: verified without a recorded review`);
    if (e.confidence === 'high' && e.sources.length < 2)
      err(`${e.id}: "high" confidence needs at least two sources`);
    if (e.label === 'region-specific' && !e.dialect) err(`${e.id}: region-specific without dialect`);
    if (!e.romanization.trim()) err(`${e.id}: empty romanization`);
    if (!e.english.trim()) err(`${e.id}: empty english`);
    if (e.native !== null && !/[ऀ-ॿ]/.test(e.native))
      err(`${e.id}: native field must be Devanagari or null`);
    for (const a of e.alternatives ?? []) if (!expressionById[a]) err(`${e.id}: unknown alternative ${a}`);
    // Only sources marked as reliable enough may stand alone.
    if (e.sources.length === 1 && e.sources[0] === 'scribd-phrases')
      err(`${e.id}: scribd-phrases may not be the only source`);
  }

  // Nepali has a standard spelling: every Nepali item shows Devanagari, and
  // every single word was checked against Wiktionary.
  for (const e of expressions.filter((x) => courseOfId(x.id) === 'nepali')) {
    if (!e.native) err(`${e.id}: Nepali items must have Devanagari`);
    if (e.kind === 'word' && !e.sources.some((s) => sourceById[s]?.course === 'nepali')) err(`${e.id}: Nepali words must cite a Nepali source`);
  }

  // Never mix languages: everything a lesson, dialogue or grammar note refers
  // to must belong to the same course as the referring item.
  const checkIds = (where: string, ids: string[]) => {
    for (const id of ids) {
      if (!expressionById[id]) err(`${where}: unknown expression ${id}`);
      else if (courseOfId(id) !== courseOfId(where)) err(`${where}: refers to ${id} from another course`);
    }
  };
  const checkBlocks = (where: string, blocks: Block[]) => {
    for (const b of blocks) {
      if (b.type === 'examples') checkIds(where, b.ids);
      if (b.type === 'breakdown') checkIds(where, [b.expressionId]);
      if (b.type === 'table')
        for (const r of b.table.rows)
          if (r.length !== b.table.headers.length) err(`${where}: table row has wrong number of cells`);
    }
  };
  const checkExercises = (where: string, exercises: Exercise[]) => {
    for (const x of exercises) {
      if ('options' in x && 'answer' in x && x.type !== 'dialogue' && !x.options.includes(x.answer))
        err(`${where}/${x.id}: answer not among options`);
      if (x.type === 'dialogue' && !x.options.includes(x.answer)) err(`${where}/${x.id}: answer not among options`);
    }
  };

  // ---- lessons & order of introduction
  const introduced = new Set<string>();
  const levelOrder = [...levels].sort((a, b) => a.number - b.number);
  for (const level of levelOrder) {
    if (!level.lessonIds.length) err(`${level.id}: no lessons`);
    for (const lessonId of level.lessonIds) {
      const lesson = lessons.find((l) => l.id === lessonId);
      if (!lesson) {
        err(`${level.id}: unknown lesson ${lessonId}`);
        continue;
      }
      if (courseOfId(lesson.id) !== courseOfId(level.id)) err(`${lesson.id}: in a level of another course`);
      checkIds(lesson.id, lesson.newItems);
      checkIds(lesson.id, lesson.reviewItems ?? []);
      for (const id of lesson.newItems) {
        if (introduced.has(id)) err(`${lesson.id}: ${id} is introduced twice`);
        introduced.add(id);
      }
      for (const id of lesson.reviewItems ?? [])
        if (!introduced.has(id)) err(`${lesson.id}: reviews ${id} before it is introduced`);
      for (const g of lesson.grammarTopicIds ?? [])
        if (!grammarTopics.some((t) => t.id === g)) err(`${lesson.id}: unknown grammar topic ${g}`);
      if (lesson.conversationId && !conversations.some((c) => c.id === lesson.conversationId))
        err(`${lesson.id}: unknown conversation ${lesson.conversationId}`);
      checkBlocks(lesson.id, lesson.blocks);
      checkExercises(lesson.id, lesson.exercises ?? []);
      const practisable = lesson.newItems.length + (lesson.reviewItems?.length ?? 0) + (lesson.exercises?.length ?? 0);
      if (practisable < 2) err(`${lesson.id}: not enough material for exercises`);
      if (!lesson.revision.length) err(`${lesson.id}: missing revision summary`);
    }
  }

  // ---- grammar, conversations, dialects
  for (const g of grammarTopics) {
    checkBlocks(g.id, g.blocks);
    for (const s of g.sources) if (!sourceById[s]) err(`${g.id}: unknown source ${s}`);
  }
  for (const c of conversations) {
    checkIds(c.id, c.turns.map((t) => t.expressionId));
    if (!c.assembled) err(`${c.id}: only assembled dialogues are allowed until real transcripts exist`);
  }
  for (const c of comparisons) {
    for (const f of c.forms) if (!varieties.some((v) => v.id === f.varietyId)) err(`${c.id}: unknown variety`);
    for (const s of c.sources) if (!sourceById[s]) err(`${c.id}: unknown source ${s}`);
  }
  for (const v of varieties) for (const s of v.sources) if (!sourceById[s]) err(`${v.id}: unknown source ${s}`);
  for (const set of alternativeSets) checkIds(`alternatives:${set.meaning}`, set.ids);
  for (const set of nepaliAlternativeSets) checkIds(`ne-alternatives:${set.meaning}`, set.ids);
  for (const s of [...nepaliRegisterTable.sources, ...nepaliDialectGroups.flatMap((g) => g.sources)])
    if (!sourceById[s]) err(`nepali dialects: unknown source ${s}`);
  for (const level of levels) {
    const sameCourse = levels.filter((l) => courseOfId(l.id) === courseOfId(level.id));
    if (sameCourse.filter((l) => l.number === level.number).length > 1) err(`${level.id}: duplicate level number in its course`);
  }

  // ---- songs: sourced facts, short quotes, links only within the course
  const deva = /[\u0900-\u097F]/;
  for (const song of songs) {
    const course = courseOfId(song.id);
    if (!/^(ne-)?so-[a-z0-9-]+$/.test(song.id)) err(`${song.id}: song ids start with "so-" (Garhwali) or "ne-so-" (Nepali)`);
    if (!song.sources.length) err(`${song.id}: a song needs a source`);
    if (!song.phrases.length) err(`${song.id}: a song needs at least one phrase`);
    if (song.nativeTitle && !deva.test(song.nativeTitle)) err(`${song.id}: nativeTitle must be Devanagari`);
    const allSources = [...song.sources, ...song.phrases.flatMap((p) => p.sources)];
    for (const s of allSources) if (!sourceById[s]) err(`${song.id}: unknown source "${s}"`);
    for (const p of song.phrases) {
      if (!p.sources.length) err(`${song.id}: phrase "${p.romanization}" needs a source`);
      if (p.native && !deva.test(p.native)) err(`${song.id}: phrase native text must be Devanagari`);
      // Short quotations only: lyrics are never reproduced at length.
      if ((p.native ?? p.romanization).split(/\s+/).length > 12) err(`${song.id}: phrase "${p.romanization}" is too long to quote`);
      for (const w of p.words ?? []) {
        if (w.expressionId) {
          if (!expressionById[w.expressionId]) err(`${song.id}: unknown expression ${w.expressionId}`);
          else if (courseOfId(w.expressionId) !== course) err(`${song.id}: ${w.expressionId} belongs to another course`);
        } else if (course === 'nepali' && p.translation === 'course' && !p.sources.includes('wikt-ne')) {
          err(`${song.id}: word "${w.native}" is explained by the course, so the phrase must cite wikt-ne`);
        }
      }
    }
  }

  return errors;
}
