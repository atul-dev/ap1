import type { DialectComparison, DialectVariety } from '../../types/content';

export const varieties: DialectVariety[] = [
  {
    id: 'srinagaria',
    name: 'Srinagaria',
    alsoCalled: ['Srinagari', 'Srinagariya'],
    area: 'Around Srinagar, Pauri Garhwal district',
    notes:
      'Described as the standard and literary variety of Garhwali. Much published Garhwali writing is close to it.',
    sources: ['wp-srinagaria', 'wp-garhwali'],
  },
  {
    id: 'tehriyali',
    name: 'Tehriyali',
    alsoCalled: ['Tehri', 'Gangapariya'],
    area: 'Tehri Garhwal district',
    notes:
      'Described as very similar to Srinagaria. Some verb forms differ (see the table below). An academic survey cites Tehri Garhwali "sarad" (autumn) to illustrate Pahari sound changes.',
    sources: ['wp-tehriyali', 'hock-dialectology'],
  },
  {
    id: 'rathwali',
    name: 'Rathwali',
    alsoCalled: ['Rathi'],
    area: 'The Rath area of eastern Pauri Garhwal',
    notes: 'Classified by Grierson as a Garhwali dialect. Uses "la" to mark the doer of past actions in the example found.',
    sources: ['wp-rathwali', 'wp-srinagaria'],
  },
  {
    id: 'salani',
    name: 'Salani',
    area: 'Pauri Garhwal district',
    notes: 'Grierson described it as "practically the same as Srinagaria".',
    sources: ['wp-salani'],
  },
  {
    id: 'badhani',
    name: 'Badhani',
    area: 'Badhan pargana (Chamoli district)',
    notes: 'Named in Grierson’s survey. No reliable linguistic description was found during research.',
    sources: ['wp-people', 'grierson-lsi'],
  },
  {
    id: 'nagpuriya',
    name: 'Nagpuriya',
    area: 'Associated with parts of Chamoli and Rudraprayag',
    notes: 'Named in Grierson’s survey. No reliable linguistic description was found during research.',
    sources: ['wp-people', 'grierson-lsi'],
  },
  {
    id: 'others',
    name: 'Other named varieties',
    alsoCalled: ['Dasaulya', 'Majh-Kumaiya', 'Lohbya'],
    area: 'Various parganas named by Grierson',
    notes:
      'Grierson’s list was drawn up largely along administrative (pargana) lines rather than by linguistic analysis, so the names should not be read as sharp linguistic boundaries.',
    sources: ['wp-people', 'grierson-lsi'],
  },
];

export const comparisons: DialectComparison[] = [
  {
    id: 'cmp-beat-present',
    meaning: 'I beat (present)',
    forms: [
      { varietyId: 'srinagaria', form: 'mai mārdā' },
      { varietyId: 'rathwali', form: 'mai mannu' },
      { varietyId: 'tehriyali', form: 'mārdu' },
    ],
    sources: ['wp-tehriyali'],
  },
  {
    id: 'cmp-beat-past',
    meaning: 'I beat (past)',
    forms: [
      { varietyId: 'srinagaria', form: 'main māre' },
      { varietyId: 'rathwali', form: 'mi la māra' },
      { varietyId: 'tehriyali', form: 'mai-na mare' },
    ],
    sources: ['wp-srinagaria', 'wp-tehriyali'],
    notes: 'The doer is marked with la (Rathwali) or na (Tehriyali), much like Hindi "ne".',
  },
];

/** Same meaning, several attested words, region NOT documented. */
export const alternativeSets: { meaning: string; ids: string[]; note?: string }[] = [
  { meaning: 'we', ids: ['pr-ham', 'pr-ami'] },
  { meaning: 'dog', ids: ['a-dog', 'a-dog-2'] },
  { meaning: 'tomorrow', ids: ['t-bhol', 't-parbat'] },
  { meaning: 'white', ids: ['col-white', 'col-white-2'] },
  { meaning: 'elder brother', ids: ['f-dada', 'f-bhaiji'] },
  {
    meaning: 'I am fine / well',
    ids: ['p-mi-thik-chhaun', 'p-mi-bhallu-chho'],
    note: 'Different words (ṭhīk / bhallu) and different endings (chhauṁ / chho).',
  },
  { meaning: 'hello / greetings', ids: ['g-namaskar', 'g-semanya', 'g-siwasaunli', 'g-dhakuli'] },
];

/** What the districts named in many learner guides actually correspond to. */
export const districtNotes: { district: string; note: string }[] = [
  { district: 'Pauri Garhwal', note: 'Home of Srinagaria (the standard variety), Salani and Rathwali.' },
  { district: 'Tehri Garhwal', note: 'Home of Tehriyali, described as very close to Srinagaria.' },
  { district: 'Chamoli', note: 'Badhani and Nagpuriya are associated with parts of the district; little reliable description found.' },
  { district: 'Rudraprayag', note: 'Nagpuriya is associated with parts of the district; little reliable description found.' },
  { district: 'Uttarkashi', note: 'No reliable source describing local Garhwali speech was found during research.' },
  {
    district: 'Dehradun',
    note: 'Has Garhwali-speaking communities, but no source describing a distinct local variety was found. Jaunsari (Jaunsar-Bawar) is usually treated as a separate Western Pahari language.',
  },
];
