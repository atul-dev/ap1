/**
 * The site teaches more than one language with the same engine. Every level,
 * expression, grammar topic, conversation and dialect entry belongs to one
 * course. Garhwali content predates this file and carries no `course` field;
 * it defaults to 'garhwali'. Nepali content ids all start with `ne-`.
 */
export type CourseId = 'garhwali' | 'nepali';

export interface CourseInfo {
  id: CourseId;
  /** English name of the language. */
  name: string;
  /** The language's name in its own script. */
  nativeName: string;
  /** Where it is spoken, one line. */
  region: string;
  /** Short pitch shown on the course picker. */
  tagline: string;
  /** Id prefix used by this course's content. */
  idPrefix: string;
  /**
   * BCP 47 tags tried, in order, when picking a computer voice. The first
   * entry is the language itself; later entries are stand-ins that read
   * Devanagari and are labelled as approximate in the UI.
   */
  speechLangs: string[];
  /** ISO 639 code of the course language; only a voice in it counts as exact. */
  langCode: string;
  /** Lesson that teaches the sound system (linked from pronunciation help). */
  soundsLessonId: string;
  /** Title of the "variation" page for this language. */
  variationTitle: string;
}

export const courses: Record<CourseId, CourseInfo> = {
  garhwali: {
    id: 'garhwali',
    name: 'Garhwali',
    nativeName: 'गढ़वाली',
    region: 'Garhwal, Uttarakhand (India)',
    tagline: 'The Central Pahari language of the Garhwal Himalaya. Unstandardised, varied, and vulnerable.',
    idPrefix: '',
    // No speech engine ships a Garhwali voice. A Hindi voice reads the
    // Devanagari, but it does not have Garhwali sounds: shown as approximate.
    speechLangs: ['hi-IN', 'hi', 'ne-NP', 'ne'],
    langCode: 'gbm',
    soundsLessonId: 'l0-sounds',
    variationTitle: 'Dialects',
  },
  nepali: {
    id: 'nepali',
    name: 'Nepali',
    nativeName: 'नेपाली',
    region: 'Nepal, and Sikkim, Darjeeling and the Nepali diaspora in India and beyond',
    tagline: 'The official language of Nepal and a scheduled language of India. Standardised, widely spoken, written in Devanagari.',
    idPrefix: 'ne-',
    speechLangs: ['ne-NP', 'ne', 'hi-IN', 'hi'],
    langCode: 'ne',
    soundsLessonId: 'ne-l0-sounds',
    variationTitle: 'Regional variation',
  },
};

export const courseList: CourseInfo[] = [courses.garhwali, courses.nepali];

export const COURSE_IDS: CourseId[] = courseList.map((c) => c.id);

export function isCourseId(v: unknown): v is CourseId {
  return typeof v === 'string' && (COURSE_IDS as string[]).includes(v);
}

/** Course an id belongs to, from its prefix. */
export function courseOfId(id: string): CourseId {
  return id.startsWith('ne-') ? 'nepali' : 'garhwali';
}
