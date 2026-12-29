/**
 * Content schemas for the Garhwali course.
 *
 * Design rules (see research/RESEARCH_NOTES.md):
 *  - Every Garhwali form must cite at least one source id from `src/data/sources.ts`.
 *  - `verified` means "checked by a native speaker". It is never set to true by tooling;
 *    a reviewer sets it in the data file and records themselves in `review`.
 *  - `native` (Devanagari) is only filled when a source printed it. We do not
 *    transliterate Roman-only sources into Devanagari, because that would be a guess.
 */

export type SourceId = string;

export type Reliability = 'high' | 'medium' | 'low';

export interface Source {
  id: SourceId;
  title: string;
  author?: string;
  publisher?: string;
  year?: string;
  url?: string;
  kind:
    | 'encyclopedia'
    | 'wordlist'
    | 'phrasebook'
    | 'lesson-series'
    | 'blog'
    | 'dictionary'
    | 'academic'
    | 'database'
    | 'website'
    | 'census'
    | 'native-speaker';
  reliability: Reliability;
  /** How the material was accessed during research. */
  access: 'search-extract' | 'direct' | 'bibliographic-only';
  notes?: string;
  /** Course the source was used for; absent means Garhwali. */
  course?: 'garhwali' | 'nepali';
}

/** How confident we are that the form is correct Garhwali for the gloss given. */
export type Confidence = 'high' | 'medium' | 'low';

/**
 * Usage labels required by the brief. A form is never presented as universal
 * unless it is labelled `common`.
 */
export type UsageLabel =
  | 'common' // Commonly understood
  | 'alternative' // Alternative expression; region not documented
  | 'region-specific' // Tied by a source to a named variety
  | 'traditional' // Traditional / older expression
  | 'informal'
  | 'respectful'
  | 'loanword'; // Hindi/Sanskrit-derived, widely understood

export type ExpressionKind = 'word' | 'phrase' | 'sentence';

export type Category =
  | 'greetings'
  | 'courtesy'
  | 'questions'
  | 'pronouns'
  | 'family'
  | 'numbers'
  | 'time'
  | 'days'
  | 'colours'
  | 'body'
  | 'animals'
  | 'nature'
  | 'food'
  | 'people'
  | 'describing'
  | 'directions'
  | 'verbs'
  | 'grammar-words'
  | 'everyday'
  | 'culture'
  | 'proverbs';

export interface Review {
  reviewer: string;
  region?: string;
  date: string;
  notes?: string;
}

export interface Expression {
  id: string;
  kind: ExpressionKind;
  english: string;
  /** Devanagari exactly as attested in a source, or null if no source printed it. */
  native: string | null;
  /** The course's consistent learner romanisation (see /about#romanisation). */
  romanization: string;
  /** Plain-language pronunciation help for English speakers. */
  pronunciation?: string;
  /** Spellings as printed in the sources, preserved for transparency. */
  sourceSpellings?: string[];
  partOfSpeech?: string;
  category: Category;
  /** When and with whom the expression is used. */
  usage?: string;
  /** Word-by-word gloss for sentences, e.g. "your name what is". */
  literal?: string;
  label: UsageLabel;
  /** Named variety, only when a source ties the form to one. */
  dialect?: string;
  /** Other expression ids with the same meaning. */
  alternatives?: string[];
  /**
   * Items with the same group have overlapping meanings; exercises never use
   * one as a wrong answer for another.
   */
  group?: string;
  confidence: Confidence;
  /** Native-speaker verified. Must stay false until a review is recorded. */
  verified: boolean;
  review?: Review;
  sources: SourceId[];
  /** Specific open questions a reviewer should check. */
  flags?: string[];
  notes?: string;
  /** Optional Hindi explanation for future Hindi-medium teaching. */
  hindi?: { meaning?: string; notes?: string };
}

export interface AudioRecording {
  /** Expression id this recording belongs to. */
  expressionId: string;
  /** Path relative to /public, e.g. "audio/greetings/namaskar.mp3". */
  file: string;
  speaker: string;
  /** Speaker's home area / variety, as self-described. */
  region?: string;
  license: string;
  recordedOn?: string;
  /** A second native speaker confirmed the recording matches the written form. */
  verified: boolean;
  notes?: string;
}

export interface AudioManifest {
  version: number;
  recordings: AudioRecording[];
}

export interface Table {
  caption?: string;
  headers: string[];
  rows: string[][];
}

/** A block of explanatory content inside a lesson or grammar topic. */
export type Block =
  | { type: 'text'; text: string }
  | { type: 'tip'; text: string }
  | { type: 'caution'; text: string }
  | { type: 'examples'; ids: string[]; title?: string }
  | { type: 'table'; table: Table }
  | { type: 'breakdown'; expressionId: string; parts: { form: string; gloss: string }[] };

export interface GrammarTopic {
  id: string;
  title: string;
  summary: string;
  blocks: Block[];
  confidence: Confidence;
  sources: SourceId[];
  /** What is not yet known; shown to learners. */
  openQuestions?: string[];
}

export interface ConversationTurn {
  speaker: 'A' | 'B';
  expressionId: string;
  /** Optional stage direction in English. */
  note?: string;
}

export interface Conversation {
  id: string;
  title: string;
  situation: string;
  speakers: { A: string; B: string };
  turns: ConversationTurn[];
  /**
   * True when the dialogue was put together by the course from individually
   * attested lines (not a transcript of real speech).
   */
  assembled: boolean;
  notes?: string;
}

/* ------------------------------------------------------------------ */
/* Exercises                                                           */
/* ------------------------------------------------------------------ */

export interface ChoiceExercise {
  type: 'choice';
  id: string;
  prompt: string;
  /** Optional Garhwali shown large above the options. */
  focus?: { expressionId: string; show: 'native' | 'english' };
  options: string[];
  answer: string;
  explanation?: string;
  /** Expression ids this exercise practises (for spaced repetition). */
  practises?: string[];
  skill: 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'conversation' | 'culture';
}

export interface MatchExercise {
  type: 'match';
  id: string;
  prompt: string;
  pairs: { left: string; right: string; expressionId?: string }[];
  skill: 'vocabulary';
}

export interface OrderExercise {
  type: 'order';
  id: string;
  prompt: string;
  expressionId: string;
  /** Correct order of tiles. */
  tiles: string[];
  skill: 'grammar';
}

export interface FillExercise {
  type: 'fill';
  id: string;
  prompt: string;
  expressionId: string;
  /** Sentence with "___" where the missing tile goes. */
  template: string;
  options: string[];
  answer: string;
  skill: 'grammar' | 'vocabulary';
  explanation?: string;
}

export interface ListenExercise {
  type: 'listen';
  id: string;
  prompt: string;
  expressionId: string;
  options: string[];
  answer: string;
  skill: 'listening';
}

export interface DialogueExercise {
  type: 'dialogue';
  id: string;
  prompt: string;
  conversationId: string;
  /** Index of the turn the learner must supply. */
  turnIndex: number;
  options: string[]; // expression ids
  answer: string; // expression id
  skill: 'conversation';
}

export type Exercise =
  | ChoiceExercise
  | MatchExercise
  | OrderExercise
  | FillExercise
  | ListenExercise
  | DialogueExercise;

/* ------------------------------------------------------------------ */
/* Curriculum                                                          */
/* ------------------------------------------------------------------ */

export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  objective: string;
  /** Minutes, roughly. */
  duration: number;
  intro: string;
  /** New items taught in this lesson; they enter spaced repetition on completion. */
  newItems: string[];
  /** Earlier items practised again in this lesson's exercises. */
  reviewItems?: string[];
  blocks: Block[];
  conversationId?: string;
  grammarTopicIds?: string[];
  culturalNote?: string;
  /** Hand-written exercises; generated ones are added by the engine. */
  exercises?: Exercise[];
  /** Short bullet summary used in the "Quick revision" step. */
  revision: string[];
  /** If true the lesson is information-only (Level 0) with a short fact quiz. */
  informational?: boolean;
}

export interface Level {
  id: string;
  number: number;
  title: string;
  goal: string;
  description: string;
  lessonIds: string[];
  /** Topics the course intends to add once native-speaker material exists. */
  planned?: string[];
  /** Pass mark (0–1) for the level assessment. */
  assessmentPassMark: number;
}

export interface DialectVariety {
  id: string;
  name: string;
  alsoCalled?: string[];
  area: string;
  notes: string;
  sources: SourceId[];
}

export interface DialectComparison {
  id: string;
  meaning: string;
  forms: { varietyId: string; form: string }[];
  sources: SourceId[];
  notes?: string;
}

/** One word of a song phrase, explained. */
export interface SongWord {
  native: string;
  romanization: string;
  english: string;
  /** Course item that teaches this word, if any (same course as the song). */
  expressionId?: string;
}

/**
 * A short phrase from a song (or a song's title) with its meaning.
 * Only short quotations are used: songs keep their copyright, and the course
 * explains phrases rather than reproducing lyrics.
 */
export interface SongPhrase {
  /** Devanagari as printed by the source; absent when the source gives only Roman letters. */
  native?: string;
  romanization: string;
  english: string;
  /** Whose translation `english` is: the source's own, or the course's word-by-word reading. */
  translation: 'source' | 'course';
  words?: SongWord[];
  note?: string;
  sources: SourceId[];
}

export interface Song {
  /** "so-" for Garhwali, "ne-so-" for Nepali. */
  id: string;
  title: string;
  nativeTitle?: string;
  englishTitle?: string;
  kind: 'folk song' | 'national anthem' | 'song tradition' | 'singer' | 'genre';
  /** Language of the song when it is not the course language (e.g. Kumaoni). */
  language?: string;
  /** BCP 47 code for that language (e.g. "kfy" for Kumaoni), used for the page's lang attributes. */
  langCode?: string;
  credits?: string;
  about: string[];
  phrases: SongPhrase[];
  /** Short list of other titles named by the source (titles only, no lyrics). */
  alsoKnown?: { title: string; note?: string }[];
  sources: SourceId[];
}
