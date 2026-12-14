/** Variation in Nepali: dialects (by place) and speech levels (by respect). */

export const nepaliDialectGroups: { title: string; names: string[]; notes: string; sources: string[] }[] = [
  {
    title: 'Standard Nepali',
    names: ['Standard Nepali'],
    notes:
      'The variety taught in this course: the language of schools, government and media in Nepal, and of Nepali speakers in Sikkim and Darjeeling. Regulated in Nepal by the Nepal Academy.',
    sources: ['wp-ne'],
  },
  {
    title: 'Named dialects',
    names: ['Acchami', 'Baitadeli', 'Bajhangi', 'Bajurali', 'Bheri', 'Dadeldhuri', 'Dailekhi', 'Darchulali', 'Darchuli', 'Gandakeli', 'Humli', 'Purbeli', 'Soradi'],
    notes:
      'The dialects listed by Wikipedia, most named after districts and regions of Nepal. They "can be distinct from Standard Nepali"; mutual intelligibility between Baitadeli, Bajhangi, Bajurali, Humli and Acchami is reported to be low.',
    sources: ['wp-ne'],
  },
  {
    title: 'Karnali: Khas Bhasa',
    names: ['Khas Bhasa (Jumli)'],
    notes:
      'The dialect spoken in Karnali Province is described as not mutually intelligible with standard Nepali, and is known there by the old name of the language, Khas Bhasa.',
    sources: ['wp-ne'],
  },
];

/**
 * The "you" ladder: pronoun + present of हुनु in its describing (chha)
 * conjugation, from the Wikipedia Nepali grammar tables.
 */
export const nepaliRegisterTable = {
  sources: ['wp-ne-grammar', 'wikt-ne'],
  rows: [
    {
      level: 'Low',
      pronoun: 'तँ',
      pronounRoman: 'tã',
      verb: 'छस्',
      verbRoman: 'chhas',
      use: 'Small children, animals, the closest friends — insulting to anyone else.',
    },
    {
      level: 'Middle',
      pronoun: 'तिमी',
      pronounRoman: 'timī',
      verb: 'छौ',
      verbRoman: 'chhau',
      use: 'Friends, younger people, people of lower status.',
    },
    {
      level: 'High',
      pronoun: 'तपाईं',
      pronounRoman: 'tapāī̃',
      verb: 'हुनुहुन्छ',
      verbRoman: 'hunuhunchha',
      use: 'Adults you do not know well, elders, teachers. The safe default for learners.',
    },
    {
      level: 'Very high',
      pronoun: 'हजुर',
      pronounRoman: 'hajur',
      verb: 'हुनुहुन्छ',
      verbRoman: 'hunuhunchha',
      use: 'The most respectful level: very formal situations and people owed great respect. Also the polite way to answer when called (hajur?).',
    },
  ],
};

/** Pairs of standard words with the same meaning, as taught in the course. */
export const nepaliAlternativeSets: { meaning: string; ids: string[]; note?: string }[] = [
  {
    meaning: 'hello / greetings',
    ids: ['ne-g-namaste', 'ne-g-namaskar'],
    note: 'namaskār is the more formal of the two.',
  },
  {
    meaning: 'yes / no',
    ids: ['ne-q-ho', 'ne-q-hoina', 'ne-q-chha', 'ne-q-chhaina'],
    note: 'ho / hoina answer "is it X?"; chha / chhaina answer "is there X?" or "is it (like) X?".',
  },
  {
    meaning: 'you',
    ids: ['ne-pr-tan', 'ne-pr-timi', 'ne-pr-tapain', 'ne-g-hajur'],
    note: 'Not regional: the choice depends on who you are talking to.',
  },
  {
    meaning: 'he / she',
    ids: ['ne-pr-u', 'ne-pr-uni', 'ne-pr-wahan'],
    note: 'Again a respect ladder, not a regional difference.',
  },
];
