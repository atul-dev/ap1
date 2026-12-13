import type { Lesson } from '../../types/content';

/* ======================================================================
 * LEVEL 4 — Everyday communication
 * ==================================================================== */
const level4: Lesson[] = [
  {
    id: 'l4-why-how',
    levelId: 'level-4',
    title: 'Asking why, how and who',
    objective: 'Ask follow-up questions about people and visits.',
    duration: 8,
    intro: 'Three everyday questions built with the question words from Level 1.',
    newItems: ['s-kile-ao', 's-kan-ke-ao', 's-who-knows'],
    reviewItems: ['q-kile', 'q-kan', 'q-ku', 'pr-tum'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-kile-ao',
        parts: [
          { form: 'tum', gloss: 'you' },
          { form: 'kile', gloss: 'why' },
          { form: 'āo', gloss: 'came' },
        ],
      },
      { type: 'examples', ids: ['s-kile-ao', 's-kan-ke-ao', 's-who-knows'] },
      { type: 'caution', text: 'These three sentences come from one learner website. They are useful patterns but marked low confidence.' },
    ],
    revision: ['tum kile āo? — why did you come?', 'tum kan ke āo? — how did you come?', 'we tai ku pachhyānd? — who knows him?'],
  },
  {
    id: 'l4-family-talk',
    levelId: 'level-4',
    title: 'Talking about family visits',
    objective: 'Ask about someone’s travels and family.',
    duration: 8,
    intro: 'Questions you will hear at every family gathering.',
    newItems: ['s-mamakot'],
    reviewItems: ['f-mamakot', 's-tumari-bhain', 's-pata-ni', 's-wa-srinagar'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-mamakot',
        parts: [
          { form: 'tum', gloss: 'you' },
          { form: 'apaṇ', gloss: 'your own' },
          { form: 'mamākoṭ', gloss: 'maternal home' },
          { form: 'ge', gloss: 'gone' },
          { form: 'chhyā?', gloss: 'were?' },
        ],
      },
      { type: 'examples', ids: ['s-mamakot', 's-tumari-bhain', 's-wa-srinagar'] },
    ],
    conversationId: 'cv-family',
    revision: ['tum apaṇ mamākoṭ ge chhyā? — did you go to your mamakot?', 'apaṇ — one’s own'],
  },
  {
    id: 'l4-greeting-visit',
    levelId: 'level-4',
    title: 'A visit, start to finish',
    objective: 'Open and close a conversation politely.',
    duration: 8,
    intro: 'Put Level 1–3 together: greet, ask after someone, introduce yourself, say goodbye.',
    newItems: [],
    reviewItems: ['g-namaskar', 'g-semanya', 'p-kan-chha', 'p-mi-thik-chhaun', 'p-tyar-naun', 'p-myar-naam', 's-me-garhwali', 'g-acchi-baat'],
    conversationId: 'cv-introductions',
    blocks: [
      { type: 'text', text: 'This lesson has no new words. Practise the full sequence until it feels natural, then try it with a Garhwali speaker.' },
    ],
    revision: ['Greeting → how are you → names → goodbye'],
  },
];

/* ======================================================================
 * LEVEL 5 — Grammar foundation
 * ==================================================================== */
const level5: Lesson[] = [
  {
    id: 'l5-word-order',
    levelId: 'level-5',
    title: 'Word order and questions',
    objective: 'Build sentences with the verb at the end and questions in place.',
    duration: 8,
    intro: 'Two rules explain most Garhwali sentences you have seen so far.',
    newItems: [],
    reviewItems: ['s-me-clerk', 's-wu-chalak', 'p-tyar-naun', 's-tumari-bhain', 's-kile-ao'],
    grammarTopicIds: ['gr-word-order', 'gr-questions'],
    blocks: [{ type: 'text', text: 'Read the two grammar notes below, then put the sentences in order.' }],
    exercises: [
      { type: 'choice', id: 'l5-wo-c1', skill: 'grammar', prompt: 'Where does the verb usually go in a Garhwali sentence?', options: ['At the end', 'At the start', 'After the subject', 'Anywhere'], answer: 'At the end' },
      { type: 'choice', id: 'l5-wo-c2', skill: 'grammar', prompt: 'In "tumārī bhain kakh cha?", where is the question word?', options: ['Where the answer would be', 'At the very start', 'At the very end', 'There is none'], answer: 'Where the answer would be' },
    ],
    revision: ['Subject – description – verb', 'Question words stay in place'],
  },
  {
    id: 'l5-pronouns-possessives',
    levelId: 'level-5',
    title: 'Pronouns and possessives in depth',
    objective: 'Choose the right pronoun and possessive, including respect forms.',
    duration: 8,
    intro: 'A systematic look at the words for people and ownership.',
    newItems: [],
    reviewItems: ['pr-mi', 'pr-tu', 'pr-tum', 'pr-wu', 'pr-ham', 'pr-myaru', 'pr-tyar', 'pr-tumar', 'pr-hamar'],
    grammarTopicIds: ['gr-pronouns', 'gr-possessives', 'gr-gender-respect'],
    blocks: [],
    exercises: [
      { type: 'choice', id: 'l5-pp-c1', skill: 'grammar', prompt: '"your sister" (polite):', options: ['tumārī bhain', 'tumārā bhain', 'myār bhain'], answer: 'tumārī bhain', explanation: 'bhain is feminine, so the ending is -ī.' },
      { type: 'choice', id: 'l5-pp-c2', skill: 'grammar', prompt: '"your teacher" (polite, respected):', options: ['tumārā ṭīchar', 'tumārī ṭīchar', 'tyār ṭīchar'], answer: 'tumārā ṭīchar' },
      { type: 'choice', id: 'l5-pp-c3', skill: 'grammar', prompt: 'Which pair is masculine / feminine?', options: ['bhulā / bhulī', 'bābā / bwe', 'kukur / chhaulu'], answer: 'bhulā / bhulī' },
    ],
    revision: ['tū vs tum', 'myāru, tyār, tumārā/tumārī, hamar', '-ā masculine, -ī feminine (observed)'],
  },
  {
    id: 'l5-copula',
    levelId: 'level-5',
    title: 'The verb "to be"',
    objective: 'Use cha, chhauṁ, chhan, chhai and chhyā correctly.',
    duration: 10,
    intro: 'The most frequent verb in the language.',
    newItems: [],
    reviewItems: ['s-me-garhwali', 's-wu-chalak', 's-kukreti-teacher', 's-wa-srinagar', 's-mamakot', 'p-myar-naam'],
    grammarTopicIds: ['gr-copula'],
    blocks: [],
    exercises: [
      { type: 'choice', id: 'l5-cop-c1', skill: 'grammar', prompt: 'mi ṭhīk ___ (I am fine)', options: ['chhauṁ', 'cha', 'chhan', 'chhai'], answer: 'chhauṁ' },
      { type: 'choice', id: 'l5-cop-c2', skill: 'grammar', prompt: 'myār nām Kamal ___ (My name is Kamal)', options: ['cha', 'chhauṁ', 'chhan', 'chhyā'], answer: 'cha' },
      { type: 'choice', id: 'l5-cop-c3', skill: 'grammar', prompt: 'Kukreti jī tumārā ṭīchar ___ (respectful)', options: ['chhan', 'cha', 'chhauṁ'], answer: 'chhan' },
      { type: 'choice', id: 'l5-cop-c4', skill: 'grammar', prompt: 'Which form is past tense?', options: ['chhai', 'chhauṁ', 'cha', 'chhan'], answer: 'chhai' },
    ],
    revision: ['chhauṁ — am', 'cha — is', 'chhan — respected/plural', 'chhai / chhyā — was / were'],
  },
  {
    id: 'l5-negation',
    levelId: 'level-5',
    title: 'Negative sentences',
    objective: 'Make sentences negative with ni.',
    duration: 7,
    intro: 'One little word: ni.',
    newItems: ['s-ja-ni-saku'],
    reviewItems: ['s-wa-srinagar', 's-pata-ni', 's-ni-sakdu', 'c-na'],
    grammarTopicIds: ['gr-negation'],
    blocks: [{ type: 'examples', ids: ['s-ja-ni-saku'] }],
    exercises: [
      { type: 'choice', id: 'l5-neg-c1', skill: 'grammar', prompt: 'Which word makes a sentence negative?', options: ['ni', 'ho', 'kakh', 'cha'], answer: 'ni' },
    ],
    revision: ['ni before the verb', 'with sak- (can): jā ni sāku'],
  },
  {
    id: 'l5-postpositions',
    levelId: 'level-5',
    title: 'Postpositions: tai, se, la/na',
    objective: 'Understand words that come after nouns.',
    duration: 8,
    intro: 'Where English uses prepositions ("to me", "than me"), Garhwali puts the word after.',
    newItems: [],
    reviewItems: ['pr-mithai', 's-pata-ni', 's-wu-chalak', 's-who-knows'],
    grammarTopicIds: ['gr-postpositions'],
    blocks: [],
    exercises: [
      { type: 'choice', id: 'l5-pp2-c1', skill: 'grammar', prompt: 'In "wu me se chalāk cha", se means…', options: ['than', 'to', 'and', 'not'], answer: 'than' },
      { type: 'choice', id: 'l5-pp2-c2', skill: 'grammar', prompt: '"I don’t know" is literally…', options: ['to me (it is) not known', 'I not know', 'I know nothing', 'not me'], answer: 'to me (it is) not known' },
    ],
    revision: ['tai — to (person affected)', 'se — than/from', 'la/na — marks the doer in the past (some varieties)'],
  },
  {
    id: 'l5-verbs',
    levelId: 'level-5',
    title: 'Verbs: present and past',
    objective: 'Recognise dictionary forms, present forms and past forms.',
    duration: 10,
    intro: 'What the sources show about Garhwali verbs — and what is still unknown.',
    newItems: ['v-khanu', 'v-pinu', 'v-janu', 'v-anu', 's-mi-dekhu', 's-syara-rati'],
    reviewItems: ['s-ni-sakdu'],
    grammarTopicIds: ['gr-verbs'],
    blocks: [{ type: 'examples', ids: ['v-khanu', 'v-pinu', 'v-janu', 'v-anu', 's-mi-dekhu', 's-syara-rati'] }],
    exercises: [
      { type: 'choice', id: 'l5-v-c1', skill: 'grammar', prompt: 'Dictionary forms of verbs end in…', options: ['-nu', '-kar', '-ji', '-bār'], answer: '-nu' },
    ],
    revision: ['khānu, pīnu, jānu, ānu', 'present: -du / -dā', 'past: varies by region', 'future: not yet documented'],
  },
];

/* ======================================================================
 * LEVEL 6 — Conversational Garhwali
 * ==================================================================== */
const level6: Lesson[] = [
  {
    id: 'l6-meeting',
    levelId: 'level-6',
    title: 'Conversation: meeting someone new',
    objective: 'Follow and take part in a first meeting.',
    duration: 8,
    intro: 'A complete exchange between two people meeting for the first time.',
    newItems: [],
    reviewItems: ['g-namaskar', 'g-semanya', 'p-kan-chha', 'p-mi-thik-chhaun', 'p-tyar-naun', 'p-myar-naam'],
    conversationId: 'cv-meeting',
    blocks: [{ type: 'text', text: 'Read the dialogue, then answer for each speaker in the exercises.' }],
    revision: ['Greeting, how are you, names'],
  },
  {
    id: 'l6-elders',
    levelId: 'level-6',
    title: 'Conversation: visiting an elder',
    objective: 'Use respectful language with older relatives.',
    duration: 8,
    intro: 'Greeting, blessing and a question about the mamakot.',
    newItems: [],
    reviewItems: ['g-pailag', 'g-ji-raya', 'p-kan-chha-tum', 's-mamakot', 'c-ho'],
    conversationId: 'cv-elders',
    blocks: [{ type: 'tip', text: 'In this assembled dialogue the elder uses tum (the polite/plural you). Listen to how elders in your own family address younger people — tū or tum.' }],
    revision: ['pailāg → jī rayā', 'kan chha tum?'],
  },
  {
    id: 'l6-family',
    levelId: 'level-6',
    title: 'Conversation: asking about family',
    objective: 'Ask after family members and handle "I don’t know".',
    duration: 8,
    intro: 'A short exchange between friends.',
    newItems: [],
    reviewItems: ['s-tumari-bhain', 's-pata-ni', 'g-acchi-baat'],
    conversationId: 'cv-family',
    blocks: [],
    revision: ['tumārī bhain kakh cha?', 'mi tai patā ni cha'],
  },
  {
    id: 'l6-introductions',
    levelId: 'level-6',
    title: 'Conversation: introductions',
    objective: 'Introduce yourself and talk about someone else.',
    duration: 8,
    intro: 'Who you are, and who your teacher is.',
    newItems: [],
    reviewItems: ['p-tyar-naun', 'p-myar-naam', 's-me-garhwali', 's-kukreti-teacher'],
    conversationId: 'cv-introductions',
    blocks: [],
    revision: ['me Gaṛhwālī chhauṁ', 'Kukreti jī tumārā ṭīchar chhan'],
  },
];

/* ======================================================================
 * LEVEL 7 — Intermediate
 * ==================================================================== */
const level7: Lesson[] = [
  {
    id: 'l7-comparing',
    levelId: 'level-7',
    title: 'Comparing: "cleverer than me"',
    objective: 'Compare people and things with se.',
    duration: 8,
    intro: 'Garhwali compares with se ("than") and the plain adjective — no "-er" ending.',
    newItems: [],
    reviewItems: ['s-wu-chalak', 'ds-clever', 'ds-big', 'ds-small'],
    grammarTopicIds: ['gr-postpositions'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-wu-chalak',
        parts: [
          { form: 'wu', gloss: 'he' },
          { form: 'me se', gloss: 'than me' },
          { form: 'chalāk', gloss: 'clever' },
          { form: 'cha', gloss: 'is' },
        ],
      },
      { type: 'text', text: 'The same pattern works in Hindi ("vah mujhse chalāk hai"). The course has only one attested example, so practise recognising it before producing new ones.' },
    ],
    revision: ['[X] [Y] se [adjective] cha — X is more … than Y'],
  },
  {
    id: 'l7-ability',
    levelId: 'level-7',
    title: 'Ability: can and could',
    objective: 'Talk about what you can and cannot do.',
    duration: 8,
    intro: 'The verb sak- ("can") combines with another verb.',
    newItems: [],
    reviewItems: ['s-ni-sakdu', 's-ja-ni-saku'],
    blocks: [
      {
        type: 'breakdown',
        expressionId: 's-ni-sakdu',
        parts: [
          { form: 'me', gloss: 'I' },
          { form: 'ni', gloss: 'not' },
          { form: 'kairi', gloss: 'having done (do)' },
          { form: 'sakdu', gloss: 'can' },
        ],
      },
      {
        type: 'breakdown',
        expressionId: 's-ja-ni-saku',
        parts: [
          { form: 'mi', gloss: 'I' },
          { form: 'jā', gloss: 'go' },
          { form: 'ni', gloss: 'not' },
          { form: 'sāku', gloss: 'could' },
        ],
      },
      { type: 'tip', text: 'sakdu (present) vs sāku (past): the same verb, two tenses.' },
    ],
    revision: ['sakdu — can', 'sāku — could'],
  },
  {
    id: 'l7-narrating',
    levelId: 'level-7',
    title: 'Narrating the past',
    objective: 'Understand simple past-tense sentences and regional past forms.',
    duration: 10,
    intro: 'Telling what happened — and how the past differs between Srinagaria, Rathwali and Tehriyali.',
    newItems: ['dv-beatp-sri', 'dv-beatp-rat', 'dv-beatp-teh'],
    reviewItems: ['s-syara-rati', 's-wa-srinagar', 's-mamakot'],
    blocks: [
      { type: 'examples', title: 'Past-tense sentences', ids: ['s-syara-rati', 's-wa-srinagar', 's-mamakot'] },
      { type: 'examples', title: '"I beat" (past) in three varieties', ids: ['dv-beatp-sri', 'dv-beatp-rat', 'dv-beatp-teh'] },
      { type: 'text', text: 'Rathwali "mi la" and Tehriyali "mai-na" mark the doer of a past action, much like Hindi "maine".' },
    ],
    revision: ['siyu rai — slept', 'ge chhyā — had gone', 'main māre / mi la māra / mai-na mare — I beat'],
  },
];

/* ======================================================================
 * LEVEL 8 — Advanced
 * ==================================================================== */
const level8: Lesson[] = [
  {
    id: 'l8-proverbs-1',
    levelId: 'level-8',
    title: 'Proverbs I: words and anger',
    objective: 'Understand a traditional proverb and its message.',
    duration: 8,
    intro: 'Proverbs carry the wisdom of village life — and they are a great test of everything you have learned.',
    newItems: ['pv-gali', 'pv-jakh-devi'],
    blocks: [
      { type: 'examples', ids: ['pv-gali', 'pv-jakh-devi'] },
      { type: 'text', text: 'Bhishma Kukreti uses the first proverb to discuss anger management: harsh words, like hot water, cannot really destroy anything.' },
      { type: 'tip', text: 'Spot the grammar you know: ni (not) appears twice, and jakh … wakh mirrors kakh/wakh.' },
    ],
    exercises: [
      { type: 'choice', id: 'l8-pv-c1', skill: 'culture', prompt: 'What is the message of "gālī deki … ni mardan …"?', options: ['Insults cannot truly harm you', 'Always boil water', 'Respect your elders', 'Work hard'], answer: 'Insults cannot truly harm you' },
    ],
    revision: ['gālī deki … ni mardan — insults kill no one', 'jakh devī, wakh devtā'],
  },
  {
    id: 'l8-proverbs-2',
    levelId: 'level-8',
    title: 'Proverbs II: value and judgement',
    objective: 'Interpret proverbs about people and choices.',
    duration: 8,
    intro: 'Two more proverbs, one shared with Hindi.',
    newItems: ['pv-nau-man', 'pv-jogi'],
    blocks: [
      { type: 'examples', ids: ['pv-nau-man', 'pv-jogi'] },
      { type: 'caution', text: 'The word-by-word meaning of "nau man nandu khāwan…" is not clear from the source. Ask an elder to explain it — it is a great conversation starter.' },
    ],
    exercises: [
      { type: 'choice', id: 'l8-pv-c2', skill: 'culture', prompt: '"ghar kā jogī jogṛā, ān gauṁ kā siddh" means…', options: ['People at home are undervalued compared with outsiders', 'Stay in your village', 'Ascetics are wise', 'Visit other villages'], answer: 'People at home are undervalued compared with outsiders' },
    ],
    revision: ['nau man nandu khāwan… — find a capable supplier', 'ghar kā jogī jogṛā… — home talent is undervalued'],
  },
  {
    id: 'l8-dialects',
    levelId: 'level-8',
    title: 'Regional variation in practice',
    objective: 'Recognise that one meaning can have several regional forms.',
    duration: 10,
    intro: 'Hearing Garhwali from different valleys.',
    newItems: ['dv-beat-sri', 'dv-beat-rat', 'dv-beat-teh'],
    reviewItems: ['pr-ham', 'pr-ami', 'a-dog', 'a-dog-2', 't-bhol', 't-parbat'],
    blocks: [
      { type: 'examples', title: '"I beat" (present) in three varieties', ids: ['dv-beat-sri', 'dv-beat-rat', 'dv-beat-teh'] },
      { type: 'examples', title: 'Alternative words (region not documented)', ids: ['pr-ham', 'pr-ami', 'a-dog', 'a-dog-2', 't-bhol', 't-parbat'] },
      { type: 'tip', text: 'When you meet a speaker, ask which word they use and where they are from. Your own family’s variety is the one worth learning first.' },
    ],
    revision: ['Srinagaria mai mārdā · Rathwali mai mannu · Tehriyali mārdu', 'ham / āmi; kukur / chhaulu; bhoḷ / parbāt'],
  },
  {
    id: 'l8-culture',
    levelId: 'level-8',
    title: 'Cultural vocabulary review',
    objective: 'Connect words with the customs behind them.',
    duration: 8,
    intro: 'Words that only make full sense with their culture.',
    newItems: [],
    reviewItems: ['g-pailag', 'g-ji-raya', 'g-semanya', 'f-mamakot', 'fd-dal-bhat', 'fd-jhangora', 'fd-mandua', 'dir-up', 'dir-down'],
    blocks: [{ type: 'examples', ids: ['g-pailag', 'g-ji-raya', 'f-mamakot', 'fd-dal-bhat', 'dir-up', 'dir-down'] }],
    revision: ['Respect: pailāg, jī rayā, semanyā', 'Family: mamākoṭ', 'Hills: mathaiṁ, muṛi, millets'],
  },
];

/* ======================================================================
 * LEVEL 9 — Fluency development
 * ==================================================================== */
const level9: Lesson[] = [
  {
    id: 'l9-learning-with-speakers',
    levelId: 'level-9',
    title: 'Learning from native speakers',
    objective: 'Turn family and community conversations into your main learning tool.',
    duration: 10,
    informational: true,
    intro: 'Fluency comes from real conversation. This lesson gives you a method — and the Garhwali you need to start.',
    newItems: [],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'A survival kit for practising with speakers',
          headers: ['You want to…', 'Say'],
          rows: [
            ['open the conversation', 'semanyā / pailāg (to elders)'],
            ['ask how they are', 'kan chha?'],
            ['say you don’t know', 'mi tai patā ni cha'],
            ['ask where something is', '… kakh cha?'],
            ['ask what something is', '… kyā ch?'],
            ['close the conversation', 'achchhī bāt'],
          ],
        },
      },
      {
        type: 'text',
        text: 'Method: (1) choose a topic from the course; (2) ask a speaker how they would say three sentences about it; (3) record them (with permission) and write them in the course romanisation; (4) note where the speaker is from; (5) review the recordings daily.',
      },
      {
        type: 'tip',
        text: 'Translate ideas, not words. Ask "how would you tell your mother that you are hungry?" rather than "what is the word for hungry?".',
      },
      {
        type: 'text',
        text: 'If you record a speaker, you can contribute the recording to the course — see Settings → Contribute. Every recording you add helps the next learner.',
      },
    ],
    exercises: [
      { type: 'choice', id: 'l9-ls-c1', skill: 'conversation', prompt: 'Which sentence tells a speaker "I don’t know"?', options: ['mi tai patā ni cha', 'kan chha?', 'achchhī bāt', 'jī rayā'], answer: 'mi tai patā ni cha' },
      { type: 'choice', id: 'l9-ls-c2', skill: 'conversation', prompt: 'Why note where a speaker is from?', options: ['Garhwali varies by area, so you know which variety you are learning', 'It is polite', 'It is required by law', 'To find their house'], answer: 'Garhwali varies by area, so you know which variety you are learning' },
    ],
    revision: ['Learn from people, record with permission, note their region', 'Translate ideas, not words'],
  },
  {
    id: 'l9-reading',
    levelId: 'level-9',
    title: 'Reading review: every sentence in the course',
    objective: 'Read all attested sentences fluently and understand them without help.',
    duration: 12,
    intro: 'A cumulative reading and comprehension workout.',
    newItems: [],
    reviewItems: [
      's-me-garhwali', 's-me-clerk', 's-kukreti-teacher', 's-wu-chalak', 's-wa-srinagar', 's-pata-ni',
      's-ni-sakdu', 's-ja-ni-saku', 's-tumari-bhain', 's-kile-ao', 's-kan-ke-ao', 's-mamakot', 's-syara-rati',
    ],
    blocks: [{ type: 'text', text: 'Work through the exercises without looking at the English. Aim for 100%.' }],
    revision: ['You can now read every sentence the course has collected.'],
  },
];

export const lessons4to9: Lesson[] = [...level4, ...level5, ...level6, ...level7, ...level8, ...level9];
