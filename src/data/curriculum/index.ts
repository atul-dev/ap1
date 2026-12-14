import type { Lesson, Level } from '../../types/content';
import { lessons0to3 } from './lessons-0-3';
import { lessons4to9 } from './lessons-4-9';
import { nepaliLessons, nepaliLevels } from '../nepali/curriculum';
import { courseOfId, type CourseId } from '../courses';

export const lessons: Lesson[] = [...lessons0to3, ...lessons4to9, ...nepaliLessons];

export const lessonById: Record<string, Lesson> = Object.fromEntries(lessons.map((l) => [l.id, l]));

const byLevel = (levelId: string) => lessons.filter((l) => l.levelId === levelId).map((l) => l.id);

const garhwaliLevels: Level[] = [
  {
    id: 'level-0',
    number: 0,
    title: 'Introduction',
    goal: 'Know what Garhwali is and how to read it.',
    description: 'The language, where it is spoken, its sounds, and how this course works.',
    lessonIds: byLevel('level-0'),
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-1',
    number: 1,
    title: 'Absolute Beginner',
    goal: 'Recognise and use basic greetings and questions.',
    description: 'Hello, respect for elders, yes/no, how are you, names and question words.',
    lessonIds: byLevel('level-1'),
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Essential Vocabulary',
    goal: 'Understand frequently used words.',
    description: 'Family, numbers, time, days, colours, body, animals, food, people and directions.',
    lessonIds: byLevel('level-2'),
    planned: ['Household objects', 'Common places (village, market, school)', 'Left and right', 'Numbers above ten', 'Telling the time'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-3',
    number: 3,
    title: 'Basic Sentences',
    goal: 'Understand and build simple sentences.',
    description: 'Pronouns, "I am", "he is", possessives, "I don’t know", "where?".',
    lessonIds: byLevel('level-3'),
    planned: ['"I have …"', '"I want …"', '"I understand / I don’t understand"', '"What are you doing?"'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Everyday Communication',
    goal: 'Handle short everyday exchanges.',
    description: 'Follow-up questions, family visits, and a complete polite visit.',
    lessonIds: byLevel('level-4'),
    planned: ['Asking for food at home', 'Shopping', 'Asking directions', 'Talking about work', 'Talking about the weather', 'Daily activities'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-5',
    number: 5,
    title: 'Grammar Foundation',
    goal: 'Understand how Garhwali sentences work.',
    description: 'Word order, pronouns, "to be", negation, postpositions and verbs — as documented in sources.',
    lessonIds: byLevel('level-5'),
    planned: ['Future tense', 'Plural nouns', 'Commands (imperatives)', 'Full present-tense paradigm'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-6',
    number: 6,
    title: 'Conversational Garhwali',
    goal: 'Take part in simple conversations.',
    description: 'Meeting people, visiting elders, asking about family, introductions.',
    lessonIds: byLevel('level-6'),
    planned: ['Daily routines', 'Discussing plans', 'Expressing feelings', 'Talking about experiences'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-7',
    number: 7,
    title: 'Intermediate',
    goal: 'Compare, talk about ability and narrate the past.',
    description: 'Comparisons with se, can/could with sak-, past-tense narration across varieties.',
    lessonIds: byLevel('level-7'),
    planned: ['Conditional sentences ("if …")', 'Giving explanations', 'Expressing opinions', 'Describing people and places'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-8',
    number: 8,
    title: 'Advanced',
    goal: 'Understand proverbs, cultural vocabulary and regional variation.',
    description: 'Proverbs, dialect comparison and culture-bound words.',
    lessonIds: byLevel('level-8'),
    planned: ['Idiomatic expressions', 'Storytelling and folk tales', 'Songs and their language', 'Different speaking styles'],
    assessmentPassMark: 0.8,
  },
  {
    id: 'level-9',
    number: 9,
    title: 'Fluency Development',
    goal: 'Keep learning independently with native speakers.',
    description: 'A method for learning from speakers, and a cumulative reading review.',
    lessonIds: byLevel('level-9'),
    planned: ['Longer recorded conversations (needs recordings)', 'Listening to different regional speakers', 'Longer reading passages', 'Simulated conversations'],
    assessmentPassMark: 0.8,
  },
];

export const levels: Level[] = [...garhwaliLevels, ...nepaliLevels];

/** Levels of one course, in order. */
export function levelsFor(course: CourseId): Level[] {
  return levels.filter((l) => courseOfId(l.id) === course);
}

export function lessonsFor(course: CourseId): Lesson[] {
  return lessons.filter((l) => courseOfId(l.id) === course);
}

export const levelById: Record<string, Level> = Object.fromEntries(levels.map((l) => [l.id, l]));

export function levelOfLesson(lessonId: string): Level {
  const lesson = lessonById[lessonId];
  return levelById[lesson.levelId];
}
