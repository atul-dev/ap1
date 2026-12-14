import type { GrammarTopic } from '../../types/content';
import { courseOfId, type CourseId } from '../courses';
import { nepaliGrammar } from '../nepali/grammar';

/**
 * Grammar is presented as *patterns observed in sources*, each with the
 * attested examples it is based on. See research/RESEARCH_NOTES.md §2.
 */
const garhwaliGrammar: GrammarTopic[] = [
  {
    id: 'gr-sounds',
    title: 'Sounds and the course romanisation',
    summary:
      'Garhwali is written in Devanagari. The course also shows every word in a consistent Roman spelling with a few marks for sounds English does not have.',
    confidence: 'medium',
    sources: ['wp-garhwali', 'wikitravel', 'wikt-swadesh'],
    blocks: [
      {
        type: 'text',
        text: 'Spelling of Garhwali is not standardised: every source spells words a little differently. The course uses one Roman spelling throughout, and keeps the sources’ own spellings on each word’s detail card.',
      },
      {
        type: 'table',
        table: {
          caption: 'Marks used in the course romanisation',
          headers: ['Symbol', 'Sound', 'Example'],
          rows: [
            ['ā ī ū', 'long vowels: "aa" as in father, "ee", "oo"', 'pāṇī (water), bābā (father)'],
            ['ṭ ṭh ḍ ḍh', 'retroflex: tongue tip curled back to the roof of the mouth', 'ṭhullu (big), ḍhakulī (greeting)'],
            ['ṇ', 'retroflex n — the same curled tongue', 'pāṇī (water), lūṇ (salt)'],
            ['ḷ', 'retroflex l — a distinctive Garhwali sound', 'kāḷu (black), bhoḷ (tomorrow)'],
            ['ṛ', 'flapped r made with a curled tongue (Hindi ड़)', 'kandūṛ (ear), nyāṛ (near)'],
            ['ṁ', 'the vowel before it is nasal (air through the nose)', 'nauṁ (name), chhauṁ (am)'],
            ['kh, gh, chh, jh, th, dh, ph, bh', 'aspirated: a puff of air after the consonant', 'kakh (where), chhamā (sorry)'],
            ['ch', 'as in "church" (unaspirated)', 'chār (four)'],
            ['tt, ṭṭ, chch …', 'double consonant: hold it slightly longer', 'hatth (hand), khuṭṭu (foot)'],
            ['w', 'व — between English v and w', 'wakh (there), bwe (mother)'],
          ],
        },
      },
      {
        type: 'tip',
        text: 'The retroflex ḷ (ळ) is often mentioned as a sound that sets Garhwali apart from Hindi. Learners who speak Hindi tend to replace ṇ and ḷ with plain n and l — listen for them.',
      },
      {
        type: 'caution',
        text: 'Where a source only printed a word in Roman letters, the course does not guess the retroflex sounds: it only regularises long vowels. Those words have no Devanagari on their cards.',
      },
    ],
    openQuestions: [
      'The number of vowel phonemes (sources mention 11 and 13).',
      'Whether Garhwali uses tone or pitch distinctions — no source found.',
    ],
  },
  {
    id: 'gr-word-order',
    title: 'Word order: the verb comes last',
    summary: 'Garhwali sentences put the verb (or "is/am/are") at the end: subject – object/description – verb.',
    confidence: 'high',
    sources: ['gg-rawat', 'wp-garhwali'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-me-garhwali',
        parts: [
          { form: 'me', gloss: 'I' },
          { form: 'Gaṛhwālī', gloss: 'Garhwali' },
          { form: 'chhauṁ', gloss: 'am' },
        ],
      },
      {
        type: 'text',
        text: 'Hindi speakers will recognise this order: "Main Garhwali hoon". English speakers should think "I Garhwali am".',
      },
      { type: 'examples', ids: ['s-me-clerk', 's-wu-chalak', 'p-mi-thik-chhaun'] },
    ],
  },
  {
    id: 'gr-pronouns',
    title: 'Personal pronouns',
    summary: 'mi (I), tū (you, informal), tum (you, polite/plural), wu (he/she/that), ham (we).',
    confidence: 'medium',
    sources: ['wikt-swadesh', 'wp-garhwali', 'grammar-blog', 'gg-rawat'],
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['English', 'Garhwali', 'Notes'],
          rows: [
            ['I', 'mi / mī (मि / मी)', 'Some writers spell it "me".'],
            ['you (informal, one person)', 'tū (तू)', 'Friends, children, younger family.'],
            ['you (polite or plural)', 'tum (तुम)', 'Elders, strangers, more than one person.'],
            ['he / she / that', 'wu (वु)', 'One sentence uses wā for "she" — unconfirmed.'],
            ['this', 'yū (यू) / yā (या)', ''],
            ['we', 'ham (हम)', 'Wikipedia also lists āmi (आमि).'],
          ],
        },
      },
      {
        type: 'caution',
        text: 'Sources disagree on several forms (for example "we": ham vs āmi). Both are shown; neither is marked as the only correct one.',
      },
      { type: 'examples', ids: ['pr-mi', 'pr-tu', 'pr-tum', 'pr-wu', 'pr-ham'] },
    ],
    openQuestions: ['Full oblique (object) forms for every pronoun.', 'Regional distribution of ham vs āmi.'],
  },
  {
    id: 'gr-possessives',
    title: 'My, your, our',
    summary: 'myāru/myār (my), tyār/tyāro (your, informal), tumāru/tumārā/tumārī (your, polite), hamar (our).',
    confidence: 'medium',
    sources: ['wp-garhwali', 'grammar-blog', 'wikitravel', 'gg-rawat', 'languageshome'],
    blocks: [
      {
        type: 'text',
        text: 'The possessive comes before the noun, as in English. Notice that the polite "your" changes its ending to match the noun:',
      },
      {
        type: 'table',
        table: {
          headers: ['Phrase', 'Meaning', 'Ending'],
          rows: [
            ['tumārā ṭīchar', 'your teacher', '-ā (masculine/respected noun)'],
            ['tumārī bhain', 'your sister', '-ī (feminine noun)'],
            ['myār nām', 'my name', ''],
            ['tyār nauṁ', 'your name', ''],
          ],
        },
      },
      {
        type: 'caution',
        text: 'The -ā / -ī agreement is observed in two sentences; the full rule (and the forms myāru vs myār) still needs a native speaker.',
      },
      { type: 'examples', ids: ['p-tyar-naun', 'p-myar-naam', 's-tumari-bhain', 's-kukreti-teacher'] },
    ],
    openQuestions: ['When is myāru used and when myār?', 'Plural agreement of possessives.'],
  },
  {
    id: 'gr-copula',
    title: '"To be": cha, chhauṁ, chhan, chhai',
    summary:
      'The verb "to be" changes with the subject: cha (is), chhauṁ (am), chhan (respected subject / plural), chhai (was), chhyā (were).',
    confidence: 'medium',
    sources: ['gg-rawat', 'gg-kukreti', 'wp-garhwali', 'namaste-dehradun', 'grammar-blog'],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'Forms found in complete sentences',
          headers: ['Form', 'Used with', 'Example'],
          rows: [
            ['chhauṁ', 'I (mi/me)', 'me Gaṛhwālī chhauṁ — I am Garhwali'],
            ['cha / ch', 'he, she, it, a name', 'wu me se chalāk cha — he is cleverer than me'],
            ['chhan', 'a respected person (…jī) or plural', 'Kukreti jī tumārā ṭīchar chhan'],
            ['chhai', 'was (with "she" in the example)', 'wā Srīnagar ni chhai — she was not in Srinagar'],
            ['chhyā', 'were (with tum)', 'tum … ge chhyā? — had you gone …?'],
          ],
        },
      },
      {
        type: 'tip',
        text: 'Using chhan for elders is a mark of respect, just like using tum instead of tū.',
      },
      {
        type: 'caution',
        text: 'One grammar description says the Pahari present changes with the subject’s gender. The course has not found enough examples to teach that rule yet.',
      },
      { type: 'examples', ids: ['s-me-garhwali', 's-wu-chalak', 's-kukreti-teacher', 's-wa-srinagar'] },
    ],
    openQuestions: [
      'Form for "you are" (tū / tum + ?).',
      'Form for "we are" and "they are".',
      'Does chhai change for a male subject?',
    ],
  },
  {
    id: 'gr-negation',
    title: 'Saying "not": ni',
    summary: 'Put ni before the verb or "is": wā Srīnagar ni chhai (she was not in Srinagar).',
    confidence: 'high',
    sources: ['gg-rawat', 'wikitravel'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-wa-srinagar',
        parts: [
          { form: 'wā', gloss: 'she' },
          { form: 'Srīnagar', gloss: 'Srinagar' },
          { form: 'ni', gloss: 'not' },
          { form: 'chhai', gloss: 'was' },
        ],
      },
      {
        type: 'text',
        text: 'With "can" (sak-), ni can come between the main verb and "can": mi jā ni sāku — I go not could = I could not go.',
      },
      { type: 'examples', ids: ['s-pata-ni', 's-ni-sakdu', 's-ja-ni-saku'] },
    ],
  },
  {
    id: 'gr-questions',
    title: 'Asking questions',
    summary:
      'Question words stay where the answer would go: tumārī bhain kakh cha? (your sister where is?). Learn kyā, ku, kakh, kab, kan, kile.',
    confidence: 'high',
    sources: ['wikt-swadesh', 'wp-garhwali', 'languageshome'],
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Word', 'Meaning'],
          rows: [
            ['kyā / ki', 'what'],
            ['ku', 'who'],
            ['kakh', 'where'],
            ['kab', 'when'],
            ['kan', 'how / what kind'],
            ['kile', 'why'],
          ],
        },
      },
      {
        type: 'tip',
        text: 'Notice the family: yakh (here), wakh (there), kakh (where?), and jakh (where — as in "where there is…", from a proverb).',
      },
      { type: 'examples', ids: ['p-tyar-naun', 's-tumari-bhain', 's-kile-ao', 's-kan-ke-ao'] },
    ],
  },
  {
    id: 'gr-postpositions',
    title: 'Little words after nouns: tai, se, la/na',
    summary:
      'Garhwali puts relation words after the noun: mi tai (to me), me se (than me). In some varieties la/na marks the doer in the past.',
    confidence: 'medium',
    sources: ['gg-rawat', 'wp-garhwali', 'wp-srinagaria', 'wp-tehriyali', 'languageshome'],
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Word', 'Meaning', 'Example'],
          rows: [
            ['tai / thai', 'to (the person affected)', 'mi tai patā ni cha — I don’t know (to me not known)'],
            ['se', 'than, from', 'wu me se chalāk cha — he is cleverer than me'],
            ['la (Rathwali) / na (Tehriyali)', 'marks the doer of a past action', 'mi la māra / mai-na mare — I beat'],
          ],
        },
      },
      {
        type: 'text',
        text: '"I don’t know" is said as "to me it is not known". Hindi speakers will recognise the same idea in "mujhe pata nahin".',
      },
    ],
    openQuestions: ['Full list of postpositions (in, on, with, for, of).'],
  },
  {
    id: 'gr-verbs',
    title: 'Verbs: dictionary form, present and past',
    summary:
      'Dictionary forms end in -nu (khānu, jānu). Present habitual forms end in -du/-dā (mārdu, sakdu). Past forms vary by region.',
    confidence: 'low',
    sources: ['languageshome', 'wp-garhwali', 'wp-tehriyali', 'wp-srinagaria', 'gg-rawat'],
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Form', 'Meaning', 'Source'],
          rows: [
            ['khānu, pīnu, jānu, ānu', 'to eat, drink, go, come', 'learner list'],
            ['mi dekhu', 'I look', 'Wikipedia present table'],
            ['mārdu / mai mārdā', 'I beat (Tehriyali / Srinagaria)', 'Wikipedia dialect table'],
            ['sakdu', 'can (I can)', 'Rawat'],
            ['māre / la māra / na mare', 'beat (past)', 'Wikipedia dialect tables'],
            ['siyu rai', 'slept (kept sleeping)', 'learner list'],
          ],
        },
      },
      {
        type: 'caution',
        text: 'The future tense is not taught yet: no reliable example was found during research. If you speak Garhwali, the course would welcome examples.',
      },
    ],
    openQuestions: ['Future tense forms.', 'Full present paradigm for all persons.', 'Imperatives (commands).'],
  },
  {
    id: 'gr-gender-respect',
    title: 'Gender, number and respect',
    summary:
      'Endings show gender (bhulā younger brother, bhulī younger sister). Respect is shown with tum, -jī and chhan.',
    confidence: 'low',
    sources: ['wp-tehriyali', 'gg-rawat', 'languageshome', 'wikt-swadesh'],
    blocks: [
      {
        type: 'table',
        table: {
          headers: ['Masculine', 'Feminine', 'Meaning'],
          rows: [
            ['bhulā', 'bhulī', 'younger brother / sister'],
            ['tumārā (ṭīchar)', 'tumārī (bhain)', 'your'],
          ],
        },
      },
      {
        type: 'text',
        text: 'Many adjectives and nouns end in -u in their basic form: ṭhullu (big), chhwaṭṭu (small), kāḷu (black), khuṭṭu (foot).',
      },
      {
        type: 'tip',
        text: 'Showing respect: use tum (not tū), add -jī to names, use chhan, and greet elders with pailāg.',
      },
    ],
    openQuestions: ['Plural endings for nouns.', 'Adjective agreement rules.'],
  },
];

export const grammarTopics: GrammarTopic[] = [...garhwaliGrammar, ...nepaliGrammar];

export function grammarFor(course: CourseId): GrammarTopic[] {
  return grammarTopics.filter((g) => courseOfId(g.id) === course);
}

export const grammarById: Record<string, GrammarTopic> = Object.fromEntries(
  grammarTopics.map((g) => [g.id, g]),
);
