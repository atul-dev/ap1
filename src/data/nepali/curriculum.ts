import type { Lesson, Level } from '../../types/content';

/* ======================================================================
 * LEVEL 0 — Introduction
 * ==================================================================== */
const level0: Lesson[] = [
  {
    id: 'ne-l0-what',
    levelId: 'ne-level-0',
    title: 'What is Nepali?',
    objective: 'Know what kind of language Nepali is, where it is official and how it is written.',
    duration: 5,
    informational: true,
    intro: 'Nepali (नेपाली) is the official language of Nepal and the shared language of people across the central and eastern Himalaya.',
    newItems: [],
    blocks: [
      {
        type: 'text',
        text: 'Nepali is an Indo-Aryan language of the Eastern Pahari ("hill") group — a cousin of Garhwali and Kumaoni, which are Central Pahari. It is related to Hindi and written in the same Devanagari script, but its grammar and much of its vocabulary are its own.',
      },
      {
        type: 'table',
        table: {
          caption: 'Key facts (Wikipedia, Nepali language)',
          headers: ['', ''],
          rows: [
            ['Language family', 'Indo-Aryan → Northern zone → Eastern Pahari'],
            ['Speakers', 'About 19 million first-language and 13.5 million second-language speakers (censuses 2011–2021)'],
            ['Official in', 'Nepal (sole official language); India (Eighth Schedule), Sikkim, and the Darjeeling hills of West Bengal'],
            ['Script', 'Devanagari'],
            ['Regulated by', 'Nepal Academy'],
            ['Language codes', 'ISO 639-1: ne · ISO 639-3: nep'],
          ],
        },
      },
      {
        type: 'text',
        text: 'Nepal has more than a hundred languages; Nepali is the lingua franca that speakers of Newari, Tharu, Sherpa and many others use with each other.',
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l0-what-q1', skill: 'culture', prompt: 'Which script is Nepali written in?', options: ['Devanagari', 'Tibetan', 'Gurmukhi', 'Bengali'], answer: 'Devanagari' },
      { type: 'choice', id: 'ne-l0-what-q2', skill: 'culture', prompt: 'Nepali belongs to which group of Indo-Aryan languages?', options: ['Eastern Pahari', 'Central Pahari', 'Dravidian', 'Tibeto-Burman'], answer: 'Eastern Pahari' },
      { type: 'choice', id: 'ne-l0-what-q3', skill: 'culture', prompt: 'Apart from Nepal, where is Nepali an official language?', options: ['Sikkim (India)', 'Punjab (India)', 'Tibet', 'Bangladesh'], answer: 'Sikkim (India)' },
      { type: 'choice', id: 'ne-l0-what-q4', skill: 'culture', prompt: 'Which institution regulates Nepali?', options: ['Nepal Academy', 'Sahitya Akademi Delhi', 'Tribhuvan Airport', 'UNESCO'], answer: 'Nepal Academy' },
    ],
    revision: ['Nepali is an Eastern Pahari, Indo-Aryan language.', 'Official in Nepal, and in Sikkim and Darjeeling in India.', 'Written in Devanagari with a standard spelling.'],
  },
  {
    id: 'ne-l0-where',
    levelId: 'ne-level-0',
    title: 'Where is it spoken? Standard and dialects',
    objective: 'Know which Nepali this course teaches and how Nepali varies.',
    duration: 5,
    informational: true,
    intro: 'This course teaches standard Nepali — the form used in education and media and understood across Nepal and by Nepali speakers in India and abroad.',
    newItems: [],
    blocks: [
      {
        type: 'text',
        text: 'Wikipedia lists dialects such as Acchami, Baitadeli, Bajhangi, Bajurali, Dadeldhuri, Darchuli, Humli and Purbeli. Some western dialects can be hard for speakers of standard Nepali to understand, and the speech of Karnali Province — called Khas Bhasa there — is described as not mutually intelligible with it.',
      },
      {
        type: 'text',
        text: 'For a learner, the biggest everyday variation is not by place but by respect: Nepali has different words for "you" depending on who you are talking to. You will meet this ladder in Level 3.',
      },
      {
        type: 'table',
        table: {
          caption: 'Labels you will see on words in this course',
          headers: ['Label', 'Meaning'],
          rows: [
            ['Commonly understood', 'Standard Nepali, safe to use anywhere.'],
            ['Respectful / Informal', 'Use with elders and strangers / with friends and children.'],
            ['Confidence', 'High: two sources agree, or a reference grammar gives it. Medium: one source, or Devanagari written by the course from a Roman-only phrasebook.'],
          ],
        },
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l0-where-q1', skill: 'culture', prompt: 'Which Nepali does this course teach?', options: ['Standard Nepali', 'Khas Bhasa of Karnali', 'Humli', 'A mix of all dialects'], answer: 'Standard Nepali' },
      { type: 'choice', id: 'ne-l0-where-q2', skill: 'culture', prompt: 'What changes the word for "you" in Nepali?', options: ['Who you are talking to', 'The time of day', 'Whether you are indoors', 'The weather'], answer: 'Who you are talking to' },
      { type: 'choice', id: 'ne-l0-where-q3', skill: 'culture', prompt: 'The speech of Karnali Province is known locally as…', options: ['Khas Bhasa', 'Newari', 'Sherpa', 'Tharu'], answer: 'Khas Bhasa' },
    ],
    revision: ['The course teaches standard Nepali.', 'Western dialects and Karnali’s Khas Bhasa can be very different.', 'Respect, not region, drives most everyday variation.'],
  },
  {
    id: 'ne-l0-sounds',
    levelId: 'ne-level-0',
    title: 'The sounds of Nepali',
    objective: 'Read the course romanisation and recognise the sounds English does not have.',
    duration: 8,
    informational: true,
    intro: 'Before learning words, learn how to read them — and how to listen to them.',
    newItems: [],
    grammarTopicIds: ['ne-gr-sounds'],
    blocks: [
      { type: 'text', text: 'Each word is shown in Devanagari, in the course romanisation, and with an English pronunciation hint. Tap the computer-voice button to hear it.' },
      { type: 'examples', title: 'Listen for these sounds', ids: ['ne-nat-pani', 'ne-fd-chiya', 'ne-n-8', 'ne-q-kahan', 'ne-fd-bhat'] },
      {
        type: 'tip',
        text: 'Three things to get right early: long and short vowels (ā vs a), nasal vowels (kahā̃), and the puff of air in aspirated sounds (bhāt, khānā).',
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l0-sounds-q1', skill: 'culture', prompt: 'In the course romanisation, what does ā mean?', options: ['A long "aa" as in father', 'A nasal vowel', 'A silent letter', 'A short "u" as in fun'], answer: 'A long "aa" as in father' },
      { type: 'choice', id: 'ne-l0-sounds-q2', skill: 'culture', prompt: 'What does the tilde in kahā̃ (where) show?', options: ['The vowel is nasal', 'The vowel is short', 'The word is a question', 'The h is silent'], answer: 'The vowel is nasal' },
      { type: 'choice', id: 'ne-l0-sounds-q3', skill: 'culture', prompt: 'How is नाम (name) usually pronounced?', options: ['nām (no final vowel)', 'nāma', 'nāmo', 'nam-ā'], answer: 'nām (no final vowel)' },
      { type: 'choice', id: 'ne-l0-sounds-q4', skill: 'culture', prompt: 'च (ch in chiyā, tea) sounds close to…', options: ['"ts" as in cats', '"k" as in kite', '"sh" as in ship', '"j" as in jam'], answer: '"ts" as in cats' },
    ],
    revision: ['ā ī ū are long; a is short like "fun".', 'A tilde means a nasal vowel.', 'Final a is usually silent except in verbs and after clusters.'],
  },
  {
    id: 'ne-l0-how',
    levelId: 'ne-level-0',
    title: 'How this course works',
    objective: 'Know how lessons, tests, review and the computer voice work.',
    duration: 4,
    informational: true,
    intro: 'Ten levels take you from your first word to reading formal Nepali.',
    newItems: [],
    blocks: [
      {
        type: 'text',
        text: 'Each lesson teaches a few words or sentences, explains them, and ends with practice. Score 80% to complete it. Each level ends with a test; pass it to unlock the next level. Words you learn come back in spaced review just before you would forget them.',
      },
      {
        type: 'caution',
        text: 'There are no native-speaker recordings yet. The 〰 button uses your device’s computer voice: a Nepali voice if you have one (labelled "computer voice"), otherwise a Hindi voice (labelled "approx."). It is a guide, not a teacher — copy native speakers whenever you can.',
      },
      {
        type: 'text',
        text: 'Progress for Nepali and Garhwali is kept separately. Switch languages at any time with the buttons at the top of the page.',
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l0-how-q1', skill: 'culture', prompt: 'What score completes a lesson?', options: ['80%', '50%', '100%', '30%'], answer: '80%' },
      { type: 'choice', id: 'ne-l0-how-q2', skill: 'culture', prompt: 'A button labelled "approx." means…', options: ['A Hindi voice is standing in for a Nepali one', 'A native speaker recorded it', 'The word is rare', 'The answer is wrong'], answer: 'A Hindi voice is standing in for a Nepali one' },
      { type: 'choice', id: 'ne-l0-how-q3', skill: 'culture', prompt: 'How do you unlock the next level?', options: ['Pass the level test', 'Wait a day', 'Finish one lesson', 'Change the settings'], answer: 'Pass the level test' },
    ],
    revision: ['80% completes a lesson; pass the level test to move on.', 'The computer voice is a guide; native speakers are the model.'],
  },
];

/* ======================================================================
 * LEVEL 1 — Absolute beginner
 * ==================================================================== */
const level1: Lesson[] = [
  {
    id: 'ne-l1-greetings',
    levelId: 'ne-level-1',
    title: 'Namaste: hello and goodbye',
    objective: 'Greet people and take leave politely.',
    duration: 5,
    intro: 'One word does most of the work: namaste, for hello and goodbye, morning and night.',
    newItems: ['ne-g-namaste', 'ne-g-namaskar', 'ne-g-pheri-bhetaunla'],
    blocks: [
      { type: 'examples', ids: ['ne-g-namaste', 'ne-g-namaskar', 'ne-g-pheri-bhetaunla'] },
      { type: 'tip', text: 'Say namaste with palms pressed together in front of your chest. To elders, a slight bow adds respect.' },
    ],
    culturalNote: 'Wikivoyage notes that Nepali has no dedicated word for "goodbye": people say namaste again, or pheri bheṭaũlā — "we’ll meet again".',
    revision: ['namaste — hello and goodbye', 'namaskār — more formal', 'pheri bheṭaũlā — see you again'],
  },
  {
    id: 'ne-l1-courtesy',
    levelId: 'ne-level-1',
    title: 'Thank you, please, sorry',
    objective: 'Use the basic courtesy words.',
    duration: 6,
    intro: 'Polite words, and a word that answers when someone calls you.',
    newItems: ['ne-c-dhanyavad', 'ne-c-dherai-dhanyavad', 'ne-c-kripaya', 'ne-c-maaf-garnuhos', 'ne-g-hajur'],
    blocks: [
      { type: 'examples', ids: ['ne-c-dhanyavad', 'ne-c-dherai-dhanyavad', 'ne-c-kripaya', 'ne-c-maaf-garnuhos', 'ne-g-hajur'] },
      { type: 'tip', text: 'Most "please" in Nepali is in the verb: garnuhos (please do), dinus (please give). kripayā is formal.' },
    ],
    revision: ['dhanyavād — thank you', 'māph garnuhos — excuse me / sorry', 'hajur? — yes? / pardon?'],
  },
  {
    id: 'ne-l1-yes-no',
    levelId: 'ne-level-1',
    title: 'Yes and no',
    objective: 'Answer yes or no the Nepali way.',
    duration: 6,
    intro: 'Nepali has no single "yes" and "no": you answer with the verb "to be".',
    newItems: ['ne-q-ho', 'ne-q-hoina', 'ne-q-chha', 'ne-q-chhaina'],
    grammarTopicIds: ['ne-gr-to-be'],
    blocks: [
      { type: 'examples', ids: ['ne-q-ho', 'ne-q-hoina', 'ne-q-chha', 'ne-q-chhaina'] },
      { type: 'text', text: '"Is this tea?" — ho / hoina (it is / it isn’t). "Is there tea?" — chha / chhaina (there is / there isn’t).' },
    ],
    revision: ['ho / hoina — it is / is not', 'chha / chhaina — there is / is not'],
  },
  {
    id: 'ne-l1-how-are-you',
    levelId: 'ne-level-1',
    title: 'How are you?',
    objective: 'Ask and answer "How are you?" politely.',
    duration: 6,
    intro: 'The polite question uses tapāī̃ (you) and hunuhunchha (respectful "are").',
    newItems: ['ne-p-how-are-you', 'ne-p-fine-thanks', 'ne-p-and-you', 'ne-gw-chahin'],
    reviewItems: ['ne-g-namaste'],
    blocks: [
      { type: 'examples', ids: ['ne-p-how-are-you', 'ne-p-fine-thanks', 'ne-p-and-you'] },
      {
        type: 'breakdown',
        expressionId: 'ne-p-how-are-you',
        parts: [
          { form: 'tapāī̃', gloss: 'you (polite)' },
          { form: 'kasto', gloss: 'how / what kind' },
          { form: 'hunuhunchha', gloss: 'are (respectful)' },
        ],
      },
    ],
    revision: ['tapāī̃ kasto hunuhunchha? — how are you?', 'sañchai chhu — I’m fine', 'tapāī̃ chāhĩ? — and you?'],
  },
  {
    id: 'ne-l1-names',
    levelId: 'ne-level-1',
    title: 'Introducing yourself',
    objective: 'Ask someone’s name, give yours and introduce others.',
    duration: 7,
    intro: 'Names are defined, so they use ho: mero nām … ho.',
    newItems: ['ne-p-your-name', 'ne-p-my-name', 'ne-p-nice-to-meet', 'ne-p-this-is'],
    blocks: [
      { type: 'examples', ids: ['ne-p-your-name', 'ne-p-my-name', 'ne-p-nice-to-meet', 'ne-p-this-is'] },
      {
        type: 'breakdown',
        expressionId: 'ne-p-your-name',
        parts: [
          { form: 'tapāī̃-ko', gloss: 'your (you-of)' },
          { form: 'nām', gloss: 'name' },
          { form: 'ke', gloss: 'what' },
          { form: 'ho', gloss: 'is' },
        ],
      },
    ],
    revision: ['tapāī̃ko nām ke ho? — what is your name?', 'mero nām … ho — my name is …', 'tapāī̃lāī bheṭera khusī lāgyo — nice to meet you'],
  },
  {
    id: 'ne-l1-questions',
    levelId: 'ne-level-1',
    title: 'Question words, here and there',
    objective: 'Recognise the question words and "here / there".',
    duration: 8,
    intro: 'Most Nepali question words start with k-.',
    newItems: ['ne-q-ke', 'ne-q-ko', 'ne-q-kahan', 'ne-q-kahile', 'ne-q-kina', 'ne-q-kasari', 'ne-q-kati', 'ne-q-kun', 'ne-q-kasto', 'ne-d-yahan', 'ne-d-tyahan'],
    blocks: [
      { type: 'examples', ids: ['ne-q-ke', 'ne-q-ko', 'ne-q-kahan', 'ne-q-kahile', 'ne-q-kina', 'ne-q-kasari', 'ne-q-kati', 'ne-q-kun', 'ne-q-kasto'] },
      { type: 'examples', title: 'Answers to kahā̃? (where?)', ids: ['ne-d-yahan', 'ne-d-tyahan'] },
    ],
    revision: ['ke what · ko who · kahā̃ where · kahile when', 'kina why · kasarī how · kati how much · kun which', 'yahā̃ here · tyahā̃ there'],
  },
];

/* ======================================================================
 * LEVEL 2 — Essential vocabulary
 * ==================================================================== */
const level2: Lesson[] = [
  {
    id: 'ne-l2-family-1',
    levelId: 'ne-level-2',
    title: 'Family: parents, brothers and sisters',
    objective: 'Name close family members.',
    duration: 6,
    intro: 'Nepali distinguishes older and younger brothers and sisters — and uses the words for strangers too.',
    newItems: ['ne-f-ama', 'ne-f-buba', 'ne-f-dai', 'ne-f-bhai', 'ne-f-didi', 'ne-f-bahini'],
    blocks: [{ type: 'examples', ids: ['ne-f-ama', 'ne-f-buba', 'ne-f-dai', 'ne-f-bhai', 'ne-f-didi', 'ne-f-bahini'] }],
    culturalNote: 'Calling a shopkeeper dāi or didi is normal and friendly — it is how strangers become people.',
    revision: ['āmā mother · bubā father', 'dāi / bhāi — older / younger brother', 'didī / bahinī — older / younger sister'],
  },
  {
    id: 'ne-l2-family-2',
    levelId: 'ne-level-2',
    title: 'Children, grandparents and friends',
    objective: 'Talk about the wider family and people around you.',
    duration: 7,
    intro: 'Grandparents are hajur- (respected) + mother/father.',
    newItems: ['ne-f-chhora', 'ne-f-chhori', 'ne-f-hajuraama', 'ne-f-pariwar', 'ne-p-sathi', 'ne-p-keta', 'ne-p-keti'],
    blocks: [
      { type: 'examples', ids: ['ne-f-chhora', 'ne-f-chhori', 'ne-f-hajuraama', 'ne-f-pariwar'] },
      { type: 'examples', title: 'People', ids: ['ne-p-sathi', 'ne-p-keta', 'ne-p-keti'] },
      { type: 'tip', text: 'Notice -ā for male and -ī for female: chhorā / chhorī, keṭā / keṭī.' },
    ],
    revision: ['chhorā / chhorī — son / daughter', 'hajurbubā / hajurāmā — grandfather / grandmother', 'sāthī — friend'],
  },
  {
    id: 'ne-l2-numbers',
    levelId: 'ne-level-2',
    title: 'Numbers 1–10 and beyond',
    objective: 'Count to ten and recognise 20, 100 and 1000, in words and Nepali digits.',
    duration: 8,
    intro: 'Nepali has its own digits (१ २ ३ …), used alongside 1 2 3.',
    newItems: ['ne-n-1', 'ne-n-2', 'ne-n-3', 'ne-n-4', 'ne-n-5', 'ne-n-6', 'ne-n-7', 'ne-n-8', 'ne-n-9', 'ne-n-10', 'ne-n-20', 'ne-n-100', 'ne-n-1000'],
    blocks: [
      { type: 'examples', ids: ['ne-n-1', 'ne-n-2', 'ne-n-3', 'ne-n-4', 'ne-n-5', 'ne-n-6', 'ne-n-7', 'ne-n-8', 'ne-n-9', 'ne-n-10'] },
      { type: 'examples', title: 'Bigger numbers', ids: ['ne-n-20', 'ne-n-100', 'ne-n-1000'] },
      { type: 'caution', text: 'Numbers 11–99 each have their own form (eghāra 11, bāhra 12 …) and must be learned one by one; they are not in this lesson.' },
    ],
    revision: ['ek, duī, tīn, chār, pā̃ch', 'chha, sāt, āṭh, nau, das', 'bīs 20 · saya 100 · hajār 1000'],
  },
  {
    id: 'ne-l2-time',
    levelId: 'ne-level-2',
    title: 'Today, yesterday, tomorrow',
    objective: 'Talk about when things happen.',
    duration: 6,
    intro: 'Time words usually come early in the sentence.',
    newItems: ['ne-t-aaja', 'ne-t-hijo', 'ne-t-bholi', 'ne-t-ahile', 'ne-t-pachhi', 'ne-t-bihana', 'ne-t-diuso', 'ne-t-beluka', 'ne-t-rati'],
    blocks: [
      { type: 'examples', ids: ['ne-t-aaja', 'ne-t-hijo', 'ne-t-bholi', 'ne-t-ahile', 'ne-t-pachhi'] },
      { type: 'examples', title: 'Parts of the day', ids: ['ne-t-bihana', 'ne-t-diuso', 'ne-t-beluka', 'ne-t-rati'] },
    ],
    revision: ['āja today · hijo yesterday · bholi tomorrow', 'bihāna morning · diũso afternoon · belukā evening · rāti night'],
  },
  {
    id: 'ne-l2-days',
    levelId: 'ne-level-2',
    title: 'Days, weeks, months, years',
    objective: 'Name the days of the week and units of time.',
    duration: 7,
    intro: 'Every day ends in -bār ("day").',
    newItems: ['ne-day-sun', 'ne-day-mon', 'ne-day-tue', 'ne-day-wed', 'ne-day-thu', 'ne-day-fri', 'ne-day-sat', 'ne-t-din', 'ne-t-hapta', 'ne-t-mahina', 'ne-t-barsa'],
    blocks: [
      { type: 'examples', ids: ['ne-day-sun', 'ne-day-mon', 'ne-day-tue', 'ne-day-wed', 'ne-day-thu', 'ne-day-fri', 'ne-day-sat'] },
      { type: 'examples', title: 'Units of time', ids: ['ne-t-din', 'ne-t-hapta', 'ne-t-mahina', 'ne-t-barsa'] },
    ],
    culturalNote:
      'Nepal uses the Bikram Sambat calendar, about 57 years ahead of the Gregorian one; its year begins in mid-April (Wikivoyage).',
    revision: ['āitabār Sunday … śanibār Saturday', 'din day · haptā week · mahinā month · barsa year'],
  },
  {
    id: 'ne-l2-colours',
    levelId: 'ne-level-2',
    title: 'Colours',
    objective: 'Name the main colours.',
    duration: 5,
    intro: 'Most colour words end in -o and behave like other describing words.',
    newItems: ['ne-col-rato', 'ne-col-kalo', 'ne-col-seto', 'ne-col-nilo', 'ne-col-pahelo', 'ne-col-hariyo', 'ne-col-khairo'],
    blocks: [{ type: 'examples', ids: ['ne-col-rato', 'ne-col-kalo', 'ne-col-seto', 'ne-col-nilo', 'ne-col-pahelo', 'ne-col-hariyo', 'ne-col-khairo'] }],
    revision: ['rāto red · kālo black · seto white · nilo blue', 'pahẽlo yellow · hariyo green · khairo brown'],
  },
  {
    id: 'ne-l2-body',
    levelId: 'ne-level-2',
    title: 'The body',
    objective: 'Name parts of the body.',
    duration: 6,
    intro: 'Useful at the doctor’s, and in many idioms.',
    newItems: ['ne-b-tauko', 'ne-b-aankha', 'ne-b-nak', 'ne-b-mukh', 'ne-b-hat', 'ne-b-khutta', 'ne-b-dant', 'ne-b-pet'],
    blocks: [{ type: 'examples', ids: ['ne-b-tauko', 'ne-b-aankha', 'ne-b-nak', 'ne-b-mukh', 'ne-b-hat', 'ne-b-khutta', 'ne-b-dant', 'ne-b-pet'] }],
    revision: ['ṭāuko head · ā̃khā eye · kān ear · nāk nose', 'mukh mouth · hāt hand · khuṭṭā leg · dā̃t tooth · peṭ stomach'],
  },
  {
    id: 'ne-l2-animals-nature',
    levelId: 'ne-level-2',
    title: 'Animals, mountains and rivers',
    objective: 'Name common animals and features of the landscape.',
    duration: 8,
    intro: 'From the village yard to the snow peaks.',
    newItems: [
      'ne-a-kukur', 'ne-a-biralo', 'ne-a-gai', 'ne-a-bhainsi', 'ne-a-kukhura', 'ne-a-chara', 'ne-a-machha', 'ne-a-bakhra',
      'ne-nat-pani', 'ne-nat-himal', 'ne-nat-pahad', 'ne-nat-khola', 'ne-nat-nadi', 'ne-nat-rukh', 'ne-nat-gham', 'ne-nat-jado', 'ne-nat-garmi',
    ],
    blocks: [
      { type: 'examples', title: 'Animals', ids: ['ne-a-kukur', 'ne-a-biralo', 'ne-a-gai', 'ne-a-bhainsi', 'ne-a-kukhura', 'ne-a-chara', 'ne-a-machha', 'ne-a-bakhra'] },
      { type: 'examples', title: 'Landscape and weather', ids: ['ne-nat-pani', 'ne-nat-himal', 'ne-nat-pahad', 'ne-nat-khola', 'ne-nat-nadi', 'ne-nat-rukh', 'ne-nat-gham', 'ne-nat-jado', 'ne-nat-garmi'] },
      { type: 'tip', text: 'himāl is a snowy peak; pahāḍ a green hill. Nepal’s regions are named for them: Himāl, Pahāḍ and the plains (Terai).' },
    ],
    revision: ['kukur dog · birālo cat · gāī cow · kukhurā chicken', 'pānī water · himāl snow peak · khola stream · rūkh tree'],
  },
  {
    id: 'ne-l2-food',
    levelId: 'ne-level-2',
    title: 'Dal bhat and tea',
    objective: 'Name everyday food and drink.',
    duration: 7,
    intro: 'Dāl bhāt tarkārī — lentils, rice and vegetables — is the national meal.',
    newItems: ['ne-fd-bhat', 'ne-fd-dal', 'ne-fd-tarkari', 'ne-fd-roti', 'ne-fd-chiya', 'ne-fd-dudh', 'ne-fd-nun', 'ne-fd-anda', 'ne-fd-phalphul', 'ne-fd-masu', 'ne-fd-khana', 'ne-fd-mitho'],
    blocks: [
      { type: 'examples', ids: ['ne-fd-bhat', 'ne-fd-dal', 'ne-fd-tarkari', 'ne-fd-roti', 'ne-fd-khana'] },
      { type: 'examples', title: 'More food and drink', ids: ['ne-fd-chiya', 'ne-fd-dudh', 'ne-fd-nun', 'ne-fd-anda', 'ne-fd-phalphul', 'ne-fd-masu', 'ne-fd-mitho'] },
    ],
    culturalNote: 'Wikivoyage notes that eating beef is a crime in Nepal, where the cow is sacred.',
    revision: ['bhāt rice · dāl lentils · tarkārī vegetables', 'chiyā tea · dūdh milk · pānī water', 'miṭho — tasty'],
  },
  {
    id: 'ne-l2-places-describe',
    levelId: 'ne-level-2',
    title: 'Places and describing words',
    objective: 'Name everyday places and describe things.',
    duration: 8,
    intro: 'Describing words that end in -o can change with the noun; the rest never change.',
    newItems: [
      'ne-pl-ghar', 'ne-pl-gaun', 'ne-pl-bajar', 'ne-pl-pasal', 'ne-pl-aspatal',
      'ne-adj-thulo', 'ne-adj-sano', 'ne-adj-ramro', 'ne-adj-naramro', 'ne-adj-naya', 'ne-adj-purano', 'ne-adj-mahango', 'ne-adj-sasto',
      'ne-adj-dherai', 'ne-adj-tato', 'ne-adj-chiso', 'ne-adj-khusi',
    ],
    blocks: [
      { type: 'examples', title: 'Places', ids: ['ne-pl-ghar', 'ne-pl-gaun', 'ne-pl-bajar', 'ne-pl-pasal', 'ne-pl-aspatal'] },
      { type: 'examples', title: 'Opposites', ids: ['ne-adj-thulo', 'ne-adj-sano', 'ne-adj-ramro', 'ne-adj-naramro', 'ne-adj-naya', 'ne-adj-purano', 'ne-adj-mahango', 'ne-adj-sasto'] },
      { type: 'examples', title: 'More describing words', ids: ['ne-adj-dherai', 'ne-adj-tato', 'ne-adj-chiso', 'ne-adj-khusi'] },
    ],
    revision: ['ghar house · gāũ village · bajār market · pasal shop', 'ṭhūlo / sāno · rāmro / narāmro · mahãgo / sasto'],
  },
  {
    id: 'ne-l2-directions',
    levelId: 'ne-level-2',
    title: 'Directions on hill paths',
    objective: 'Understand directions — including uphill and downhill.',
    duration: 6,
    intro: 'In the hills, "uphill" and "downhill" matter as much as left and right.',
    newItems: ['ne-pl-bato', 'ne-d-dayan', 'ne-d-bayan', 'ne-d-sidha', 'ne-d-mathi', 'ne-d-tala', 'ne-d-ukalo', 'ne-d-oralo', 'ne-d-najik', 'ne-d-tadha'],
    blocks: [
      { type: 'examples', ids: ['ne-pl-bato', 'ne-d-dayan', 'ne-d-bayan', 'ne-d-sidha'] },
      { type: 'examples', title: 'Up, down, near, far', ids: ['ne-d-mathi', 'ne-d-tala', 'ne-d-ukalo', 'ne-d-oralo', 'ne-d-najik', 'ne-d-tadha'] },
    ],
    revision: ['dāyā̃ right · bāyā̃ left · sidhā straight', 'ukālo uphill · orālo downhill', 'najik near · ṭāḍhā far'],
  },
];

/* ======================================================================
 * LEVEL 3 — Basic sentences
 * ==================================================================== */
const level3: Lesson[] = [
  {
    id: 'ne-l3-pronouns',
    levelId: 'ne-level-3',
    title: 'I, we, and the three kinds of "you"',
    objective: 'Choose the right pronoun for the person you are talking to or about.',
    duration: 9,
    intro: 'Choosing the right "you" is the most important social skill in Nepali.',
    newItems: ['ne-pr-ma', 'ne-pr-hami', 'ne-pr-tan', 'ne-pr-timi', 'ne-pr-tapain', 'ne-pr-u', 'ne-pr-uni', 'ne-pr-wahan', 'ne-pr-yo', 'ne-pr-tyo'],
    grammarTopicIds: ['ne-gr-pronouns'],
    blocks: [
      { type: 'examples', title: 'I and we', ids: ['ne-pr-ma', 'ne-pr-hami'] },
      { type: 'examples', title: 'You: low → high', ids: ['ne-pr-tan', 'ne-pr-timi', 'ne-pr-tapain'] },
      { type: 'examples', title: 'He / she: low → high', ids: ['ne-pr-u', 'ne-pr-uni', 'ne-pr-wahan'] },
      { type: 'examples', title: 'This and that', ids: ['ne-pr-yo', 'ne-pr-tyo'] },
    ],
    revision: ['ma I · hāmī we', 'tã → timī → tapāī̃ (more respect)', 'ū → unī → wahā̃ (more respect)'],
  },
  {
    id: 'ne-l3-my-your',
    levelId: 'ne-level-3',
    title: 'My, your, our',
    objective: 'Say whose something is.',
    duration: 5,
    intro: 'Possessives end in -o, like adjectives.',
    newItems: ['ne-pr-mero', 'ne-pr-timro', 'ne-pr-tapainko', 'ne-pr-hamro'],
    reviewItems: ['ne-p-my-name', 'ne-p-your-name'],
    blocks: [{ type: 'examples', ids: ['ne-pr-mero', 'ne-pr-timro', 'ne-pr-tapainko', 'ne-pr-hamro'] }],
    revision: ['mero my · timro / tapāī̃ko your · hāmro our'],
  },
  {
    id: 'ne-l3-to-me',
    levelId: 'ne-level-3',
    title: '"To me": needing, feeling, being unwell',
    objective: 'Use malāī … to say what you need and how you feel.',
    duration: 8,
    intro: 'Many feelings and needs in Nepali happen "to" you.',
    newItems: ['ne-s-not-well', 'ne-s-need-doctor', 'ne-s-help-me', 'ne-s-injured'],
    grammarTopicIds: ['ne-gr-postpositions'],
    blocks: [
      { type: 'examples', ids: ['ne-s-not-well', 'ne-s-need-doctor', 'ne-s-help-me', 'ne-s-injured'] },
      {
        type: 'breakdown',
        expressionId: 'ne-s-need-doctor',
        parts: [
          { form: 'ma-lāī', gloss: 'to me' },
          { form: 'ḍākṭar', gloss: 'doctor' },
          { form: 'chāhiyo', gloss: 'is needed' },
        ],
      },
    ],
    revision: ['malāī sañcho chhaina — I’m not well', 'malāī … chāhiyo — I need …', 'malāī sahayog garnuhos — please help me'],
  },
  {
    id: 'ne-l3-describing',
    levelId: 'ne-level-3',
    title: 'Describing with chha; things that happen',
    objective: 'Describe things and report what happened.',
    duration: 6,
    intro: 'chha describes; past forms like harāyo (got lost) report events.',
    newItems: ['ne-s-tasty', 'ne-s-too-expensive', 'ne-s-lost-bag'],
    reviewItems: ['ne-fd-mitho', 'ne-adj-mahango'],
    blocks: [{ type: 'examples', ids: ['ne-s-tasty', 'ne-s-too-expensive', 'ne-s-lost-bag'] }],
    revision: ['miṭho chha — it’s tasty', 'yo ekdam mahãgo bhayo — that’s too expensive', 'mero jholā harāyo — my bag is lost'],
  },
];

/* ======================================================================
 * LEVEL 4 — Everyday communication
 * ==================================================================== */
const level4: Lesson[] = [
  {
    id: 'ne-l4-shopping',
    levelId: 'ne-level-4',
    title: 'Shopping and bargaining',
    objective: 'Ask prices, bargain politely and buy or refuse.',
    duration: 8,
    intro: 'In markets, polite bargaining is normal.',
    newItems: ['ne-s-how-much', 'ne-s-ill-take-it', 'ne-s-cant-afford', 'ne-s-dont-want'],
    reviewItems: ['ne-s-too-expensive', 'ne-adj-sasto'],
    blocks: [
      { type: 'examples', ids: ['ne-s-how-much', 'ne-s-too-expensive', 'ne-s-ill-take-it', 'ne-s-cant-afford', 'ne-s-dont-want'] },
      {
        type: 'breakdown',
        expressionId: 'ne-s-how-much',
        parts: [
          { form: 'yas-ko', gloss: 'of this' },
          { form: 'kati', gloss: 'how much' },
          { form: 'parchha', gloss: 'falls (costs)' },
        ],
      },
    ],
    revision: ['yasko kati parchha? — how much is this?', 'ṭhīk chha, ma yo linchhu — OK, I’ll take it', 'malāī chāhĩdaina — I don’t want it'],
  },
  {
    id: 'ne-l4-tea-house',
    levelId: 'ne-level-4',
    title: 'At the tea house',
    objective: 'Order tea and water politely.',
    duration: 6,
    intro: 'malāī … dinus — "please give me …" — gets you almost anything.',
    newItems: ['ne-s-tea-please', 'ne-s-water-please'],
    reviewItems: ['ne-fd-chiya', 'ne-nat-pani', 'ne-s-tasty', 'ne-c-dhanyavad'],
    blocks: [{ type: 'examples', ids: ['ne-s-tea-please', 'ne-s-water-please', 'ne-s-tasty'] }],
    revision: ['malāī ek kap chiyā dinus — a cup of tea, please', 'malāī ek gilās pānī dinus — a glass of water, please'],
  },
  {
    id: 'ne-l4-getting-around',
    levelId: 'ne-level-4',
    title: 'Getting around',
    objective: 'Check where a bus goes and follow simple directions.',
    duration: 7,
    intro: 'Bus parks are busy: a short, clear question works best.',
    newItems: ['ne-s-where-bus-go', 'ne-s-turn-left', 'ne-s-turn-right', 'ne-s-show-map'],
    reviewItems: ['ne-d-dayan', 'ne-d-bayan', 'ne-d-sidha'],
    blocks: [{ type: 'examples', ids: ['ne-s-where-bus-go', 'ne-s-show-map', 'ne-s-turn-left', 'ne-s-turn-right'] }],
    revision: ['yo gāḍī kahā̃ jānchha? — where does this bus go?', 'bāyā̃ / dāyā̃ jānus — go left / right'],
  },
];

/* ======================================================================
 * LEVEL 5 — Grammar foundation
 * ==================================================================== */
const level5: Lesson[] = [
  {
    id: 'ne-l5-word-order',
    levelId: 'ne-level-5',
    title: 'Word order and questions',
    objective: 'Build sentences with the verb at the end.',
    duration: 7,
    intro: 'Subject first, verb last; question words go where the answer would.',
    newItems: [],
    reviewItems: ['ne-p-your-name', 'ne-s-how-much', 'ne-s-where-bus-go', 'ne-p-how-are-you'],
    grammarTopicIds: ['ne-gr-word-order'],
    blocks: [{ type: 'text', text: 'Read the grammar note, then put each sentence back in order in the practice.' }],
    revision: ['Verb last.', 'Question word in the answer’s place.'],
  },
  {
    id: 'ne-l5-to-be',
    levelId: 'ne-level-5',
    title: 'ho or chha?',
    objective: 'Choose between defining ho and describing chha, in all persons.',
    duration: 8,
    intro: 'The full present tense of "to be".',
    newItems: ['ne-v-hunu'],
    reviewItems: ['ne-q-ho', 'ne-q-chha', 'ne-p-my-name', 'ne-s-tasty', 'ne-p-fine-thanks', 'ne-p-this-is'],
    grammarTopicIds: ['ne-gr-to-be'],
    blocks: [{ type: 'tip', text: 'A name or a thing → ho. A quality, a feeling, a place or "there is" → chha.' }],
    revision: ['ma … hũ / chhu', 'ū … ho / chha', 'tapāī̃ … hunuhunchha'],
  },
  {
    id: 'ne-l5-negation',
    levelId: 'ne-level-5',
    title: 'Saying "not"',
    objective: 'Make sentences negative.',
    duration: 6,
    intro: 'Negatives are built into the verb.',
    newItems: [],
    reviewItems: ['ne-q-hoina', 'ne-q-chhaina', 'ne-s-not-well', 'ne-s-dont-want', 'ne-s-cant-afford', 'ne-adj-naramro'],
    grammarTopicIds: ['ne-gr-negation'],
    blocks: [{ type: 'text', text: 'hoina, chhaina, and negative endings with -daina / -dinã.' }],
    revision: ['ho → hoina · chha → chhaina', 'na- + adjective: narāmro'],
  },
  {
    id: 'ne-l5-postpositions',
    levelId: 'ne-level-5',
    title: 'Postpositions and little words',
    objective: 'Use -ko, -lāī, -le, -mā, -bāṭa, -sãga and a few linking words.',
    duration: 9,
    intro: 'Small words after nouns do the work of English prepositions.',
    newItems: ['ne-gw-ko', 'ne-gw-lai', 'ne-gw-le', 'ne-gw-ma', 'ne-gw-bata', 'ne-gw-sanga', 'ne-gw-bhanda', 'ne-gw-pani', 'ne-gw-ra', 'ne-gw-tara'],
    grammarTopicIds: ['ne-gr-postpositions'],
    blocks: [
      { type: 'examples', title: 'Postpositions', ids: ['ne-gw-ko', 'ne-gw-lai', 'ne-gw-le', 'ne-gw-ma', 'ne-gw-bata', 'ne-gw-sanga', 'ne-gw-bhanda'] },
      { type: 'examples', title: 'Linking words', ids: ['ne-gw-pani', 'ne-gw-ra', 'ne-gw-tara'] },
    ],
    revision: ['-ko of · -lāī to · -le by · -mā in', '-bāṭa from · -sãga with · bhandā than', 'pani also · ra and · tara but'],
  },
  {
    id: 'ne-l5-verbs-1',
    levelId: 'ne-level-5',
    title: 'Verbs I: everyday actions',
    objective: 'Learn the dictionary form of common verbs.',
    duration: 8,
    intro: 'Every verb is listed with -nu: khānu (to eat), jānu (to go).',
    newItems: ['ne-v-khanu', 'ne-v-piunu', 'ne-v-janu', 'ne-v-aunu', 'ne-v-garnu', 'ne-v-basnu', 'ne-v-bolnu', 'ne-v-bujhnu'],
    grammarTopicIds: ['ne-gr-verbs'],
    blocks: [{ type: 'examples', ids: ['ne-v-khanu', 'ne-v-piunu', 'ne-v-janu', 'ne-v-aunu', 'ne-v-garnu', 'ne-v-basnu', 'ne-v-bolnu', 'ne-v-bujhnu'] }],
    revision: ['khānu eat · piunu drink · jānu go · āunu come', 'garnu do · basnu sit/stay · bolnu speak · bujhnu understand'],
  },
  {
    id: 'ne-l5-verbs-2',
    levelId: 'ne-level-5',
    title: 'Verbs II: giving, taking, buying',
    objective: 'Learn more verbs and see how they conjugate.',
    duration: 8,
    intro: 'The present tense doubles as the future: garchhu — I do / I will do.',
    newItems: ['ne-v-sakna', 'ne-v-hernu', 'ne-v-dinu', 'ne-v-linu', 'ne-v-bhetnu', 'ne-v-kinnu', 'ne-v-padhnu', 'ne-v-lekhnu'],
    reviewItems: ['ne-s-ill-take-it', 'ne-s-cant-afford'],
    grammarTopicIds: ['ne-gr-verbs'],
    blocks: [{ type: 'examples', ids: ['ne-v-sakna', 'ne-v-hernu', 'ne-v-dinu', 'ne-v-linu', 'ne-v-bhetnu', 'ne-v-kinnu', 'ne-v-padhnu', 'ne-v-lekhnu'] }],
    revision: ['saknu can · hernu look · dinu give · linu take', 'bheṭnu meet · kinnu buy · paḍhnu read · lekhnu write'],
  },
];

/* ======================================================================
 * LEVEL 6 — Conversational Nepali
 * ==================================================================== */
const conversationLesson = (id: string, title: string, objective: string, conversationId: string, reviewItems: string[], intro: string): Lesson => ({
  id,
  levelId: 'ne-level-6',
  title,
  objective,
  duration: 8,
  intro,
  newItems: [],
  reviewItems,
  conversationId,
  blocks: [{ type: 'text', text: 'Read the dialogue, tap the voice button on each line, then practise taking a part.' }],
  revision: ['Practise both parts aloud.'],
});

const level6: Lesson[] = [
  conversationLesson('ne-l6-meeting', 'Conversation: meeting someone new', 'Hold a polite first conversation.', 'ne-cv-meeting',
    ['ne-p-how-are-you', 'ne-p-fine-thanks', 'ne-p-and-you', 'ne-p-your-name', 'ne-p-my-name', 'ne-p-nice-to-meet', 'ne-g-pheri-bhetaunla'],
    'Every line here is one you already know. Now put them together.'),
  conversationLesson('ne-l6-tea-shop', 'Conversation: at a tea shop', 'Order and thank politely.', 'ne-cv-tea-shop',
    ['ne-s-tea-please', 'ne-s-water-please', 'ne-s-tasty', 'ne-c-dhanyavad'], 'A short stop on the trail.'),
  conversationLesson('ne-l6-shopping', 'Conversation: buying at the market', 'Ask a price, bargain and buy.', 'ne-cv-shopping',
    ['ne-s-how-much', 'ne-s-too-expensive', 'ne-s-ill-take-it', 'ne-c-dhanyavad'], 'Bargaining is expected — politely.'),
  conversationLesson('ne-l6-unwell', 'Conversation: feeling unwell', 'Get help when you are ill.', 'ne-cv-unwell',
    ['ne-c-maaf-garnuhos', 'ne-g-hajur', 'ne-s-not-well', 'ne-s-need-doctor', 'ne-s-help-me'], 'The phrases you hope never to need.'),
  conversationLesson('ne-l6-directions', 'Conversation: finding the way', 'Check a bus and ask for directions.', 'ne-cv-directions',
    ['ne-s-where-bus-go', 'ne-s-show-map', 'ne-s-turn-left', 'ne-c-dherai-dhanyavad'], 'At a busy bus park.'),
];

/* ======================================================================
 * LEVEL 7 — Intermediate
 * ==================================================================== */
const level7: Lesson[] = [
  {
    id: 'ne-l7-perfect-obligation',
    levelId: 'ne-level-7',
    title: '"I have done", "I have to", "in order to"',
    objective: 'Recognise the perfect, obligation and purpose patterns.',
    duration: 9,
    intro: 'Three patterns that unlock a lot of real Nepali.',
    newItems: ['ne-s-i-have-done-work', 'ne-s-i-have-to-work', 'ne-s-went-to-rams'],
    grammarTopicIds: ['ne-gr-perfect-obligation'],
    blocks: [
      { type: 'examples', ids: ['ne-s-i-have-done-work', 'ne-s-i-have-to-work', 'ne-s-went-to-rams'] },
      {
        type: 'breakdown',
        expressionId: 'ne-s-i-have-to-work',
        parts: [
          { form: 'mai-le', gloss: 'I (doer)' },
          { form: 'kām', gloss: 'work' },
          { form: 'garnu', gloss: 'to do' },
          { form: 'parchha', gloss: 'falls (must)' },
        ],
      },
    ],
    revision: ['-eko chhu — I have done', '-nu parchha — I have to', '-na — in order to'],
  },
  {
    id: 'ne-l7-agreement',
    levelId: 'ne-level-7',
    title: 'Describing words that agree',
    objective: 'Understand -o / -ī / -ā agreement and the plural -harū.',
    duration: 6,
    intro: 'Careful Nepali marks feminine and plural on -o adjectives.',
    newItems: ['ne-ph-small-book', 'ne-ph-small-girl'],
    reviewItems: ['ne-adj-sano', 'ne-adj-thulo', 'ne-p-keti'],
    grammarTopicIds: ['ne-gr-adjectives'],
    blocks: [{ type: 'examples', ids: ['ne-ph-small-book', 'ne-ph-small-girl'] }],
    revision: ['sāno kitāb · sānī keṭī · sānā kalamharū'],
  },
  {
    id: 'ne-l7-respect-in-verbs',
    levelId: 'ne-level-7',
    title: 'Respect in the verb',
    objective: 'Match the verb ending to the respect level of the subject.',
    duration: 7,
    intro: 'tapāī̃ needs -nuhunchha; timī needs -chhau. Getting this right sounds natural and polite.',
    newItems: [],
    reviewItems: ['ne-pr-timi', 'ne-pr-tapain', 'ne-pr-wahan', 'ne-p-how-are-you', 'ne-c-maaf-garnuhos', 'ne-s-help-me'],
    grammarTopicIds: ['ne-gr-pronouns', 'ne-gr-verbs'],
    blocks: [
      {
        type: 'table',
        table: {
          caption: '"is / are (describing)" with each grade of "you"',
          headers: ['You', 'Verb'],
          rows: [
            ['tã', 'chhas'],
            ['timī', 'chhau'],
            ['tapāī̃', 'hunuhunchha'],
          ],
        },
      },
    ],
    revision: ['tapāī̃ … hunuhunchha / garnuhunchha', 'Polite commands: -nuhos (-nus)'],
  },
];

/* ======================================================================
 * LEVEL 8 — Advanced
 * ==================================================================== */
const level8: Lesson[] = [
  {
    id: 'ne-l8-variation',
    levelId: 'ne-level-8',
    title: 'Dialects and the standard',
    objective: 'Know how Nepali varies across Nepal.',
    duration: 6,
    informational: true,
    intro: 'Standard Nepali is one end of a wide range.',
    newItems: [],
    blocks: [
      {
        type: 'text',
        text: 'See the Regional variation page for the dialects Wikipedia lists. The western dialects and Karnali’s Khas Bhasa can be hard for speakers of standard Nepali to follow.',
      },
      {
        type: 'text',
        text: 'Nepali written in India (Sikkim, Darjeeling) follows the same standard, though everyday vocabulary and spellings can differ.',
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l8-var-q1', skill: 'culture', prompt: 'Which dialect group is reported to have low mutual intelligibility with others?', options: ['Baitadeli, Bajhangi, Bajurali, Humli, Acchami', 'Kathmandu and Pokhara speech', 'Sikkim and Darjeeling speech', 'Formal and informal speech'], answer: 'Baitadeli, Bajhangi, Bajurali, Humli, Acchami' },
      { type: 'choice', id: 'ne-l8-var-q2', skill: 'culture', prompt: 'Where is Nepali known by its old name, Khas Bhasa?', options: ['Karnali', 'Kathmandu', 'Sikkim', 'Darjeeling'], answer: 'Karnali' },
    ],
    revision: ['Standard Nepali is taught and understood everywhere.', 'Some western dialects are very different.'],
  },
  {
    id: 'ne-l8-culture',
    levelId: 'ne-level-8',
    title: 'Culture in the language',
    objective: 'Understand the cultural habits behind everyday words.',
    duration: 6,
    informational: true,
    intro: 'Kinship words for strangers, namaste for everything, and a calendar of its own.',
    newItems: [],
    reviewItems: ['ne-f-dai', 'ne-f-didi', 'ne-g-namaste', 'ne-fd-bhat'],
    blocks: [
      { type: 'text', text: 'Strangers become dāi, didī and bhāi; elders get hajur. Respect is built into words, not just tone.' },
      { type: 'text', text: 'Nepal’s Bikram Sambat calendar runs about 57 years ahead of the Gregorian one, with New Year in mid-April. Saturday is the weekly holiday.' },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l8-cul-q1', skill: 'culture', prompt: 'How might you address a male shopkeeper a little older than you?', options: ['dāi', 'bhāi', 'bubā', 'chhorā'], answer: 'dāi' },
      { type: 'choice', id: 'ne-l8-cul-q2', skill: 'culture', prompt: 'Roughly how far ahead of the Gregorian calendar is Bikram Sambat?', options: ['About 57 years', 'About 5 years', 'About 570 years', 'It is behind'], answer: 'About 57 years' },
      { type: 'choice', id: 'ne-l8-cul-q3', skill: 'culture', prompt: 'Which day is the weekly holiday in Nepal?', options: ['Saturday (śanibār)', 'Sunday (āitabār)', 'Friday (śukrabār)', 'Monday (sombār)'], answer: 'Saturday (śanibār)' },
    ],
    revision: ['Kinship terms are used for strangers.', 'Bikram Sambat calendar; Saturday holiday.'],
  },
  {
    id: 'ne-l8-formal',
    levelId: 'ne-level-8',
    title: 'Reading formal Nepali',
    objective: 'Read a sentence of formal written Nepali.',
    duration: 8,
    intro: 'Article 1 of the Universal Declaration of Human Rights, as quoted by Wikipedia.',
    newItems: ['ne-s-udhr-1'],
    blocks: [
      { type: 'examples', ids: ['ne-s-udhr-1'] },
      {
        type: 'text',
        text: 'Formal Nepali borrows many words from Sanskrit: vyakti (person), svatantra (free), adhikār (right), mahatva (importance). Notice hun (defining "are") and chha (describing "is") in one sentence.',
      },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l8-formal-q1', skill: 'reading', prompt: 'In the sentence, what does स्वतन्त्र (svatantra) mean?', options: ['free', 'equal', 'person', 'right'], answer: 'free' },
      { type: 'choice', id: 'ne-l8-formal-q2', skill: 'reading', prompt: 'Which word in the sentence means "right(s)"?', options: ['अधिकार adhikār', 'महत्व mahatva', 'समान samān', 'सबै sabai'], answer: 'अधिकार adhikār' },
      { type: 'choice', id: 'ne-l8-formal-q3', skill: 'reading', prompt: 'What does the plural ending in व्यक्तिहरू (vyaktiharū) tell you?', options: ['More than one person', 'A woman', 'The past tense', 'A question'], answer: 'More than one person' },
    ],
    revision: ['Formal Nepali uses Sanskrit vocabulary.', 'hun and chha both appear in formal writing.'],
  },
];

/* ======================================================================
 * LEVEL 9 — Fluency development
 * ==================================================================== */
const level9: Lesson[] = [
  {
    id: 'ne-l9-learning-with-speakers',
    levelId: 'ne-level-9',
    title: 'Learning from native speakers',
    objective: 'Plan how to keep improving with speakers and real Nepali.',
    duration: 5,
    informational: true,
    intro: 'Nepali is spoken by tens of millions — there is no shortage of people and media to learn from.',
    newItems: [],
    blocks: [
      { type: 'text', text: 'Ask speakers to say course words for you and compare with the computer voice. Note where they differ: that is what the voice cannot teach.' },
      { type: 'text', text: 'The planned topics on each level page are the gaps this edition could not fill from sources. A speaker can teach you those first — and you can help add them to the course.' },
    ],
    exercises: [
      { type: 'choice', id: 'ne-l9-sp-q1', skill: 'culture', prompt: 'Who is the best model for pronunciation?', options: ['A native speaker', 'The computer voice', 'The romanisation', 'A Hindi voice'], answer: 'A native speaker' },
      { type: 'choice', id: 'ne-l9-sp-q2', skill: 'culture', prompt: 'Which "you" should you use with a new adult acquaintance?', options: ['tapāī̃', 'tã', 'timī', 'ū'], answer: 'tapāī̃' },
    ],
    revision: ['Learn from speakers; compare with the computer voice.', 'Default to tapāī̃.'],
  },
  {
    id: 'ne-l9-reading',
    levelId: 'ne-level-9',
    title: 'Reading review: every sentence in the course',
    objective: 'Read every Nepali sentence in the course and understand it without help.',
    duration: 12,
    intro: 'A cumulative reading and comprehension workout.',
    newItems: [],
    reviewItems: [
      'ne-p-how-are-you', 'ne-p-your-name', 'ne-p-nice-to-meet', 'ne-s-not-well', 'ne-s-need-doctor', 'ne-s-help-me', 'ne-s-lost-bag',
      'ne-s-how-much', 'ne-s-ill-take-it', 'ne-s-tea-please', 'ne-s-where-bus-go', 'ne-s-i-have-done-work', 'ne-s-i-have-to-work', 'ne-s-went-to-rams',
    ],
    blocks: [{ type: 'text', text: 'Work through the exercises without looking at the English. Aim for 100%.' }],
    revision: ['You can now read every sentence the Nepali course has collected.'],
  },
];

export const nepaliLessons: Lesson[] = [...level0, ...level1, ...level2, ...level3, ...level4, ...level5, ...level6, ...level7, ...level8, ...level9];

const byLevel = (levelId: string) => nepaliLessons.filter((l) => l.levelId === levelId).map((l) => l.id);

const lvl = (number: number, title: string, goal: string, description: string, planned?: string[]): Level => ({
  id: `ne-level-${number}`,
  number,
  title,
  goal,
  description,
  lessonIds: byLevel(`ne-level-${number}`),
  planned,
  assessmentPassMark: 0.8,
});

export const nepaliLevels: Level[] = [
  lvl(0, 'Introduction', 'Know what Nepali is and how to read it.', 'The language, where it is spoken, its sounds and script, and how this course works.'),
  lvl(1, 'Absolute Beginner', 'Greet people, be polite, and ask simple questions.', 'Namaste, thank you, yes and no, how are you, names and question words.'),
  lvl(2, 'Essential Vocabulary', 'Understand frequently used words.', 'Family, numbers, time, days, colours, body, animals, landscape, food, places and directions.', [
    'Numbers 11–99',
    'Telling the time',
    'Household objects',
    'Clothes',
  ]),
  lvl(3, 'Basic Sentences', 'Understand and build simple sentences.', 'Pronouns and respect, possessives, "to me" sentences, describing and reporting.', [
    '"I understand / I don’t understand"',
    '"Where are you from?"',
  ]),
  lvl(4, 'Everyday Communication', 'Handle short everyday exchanges.', 'Shopping and bargaining, ordering tea, getting around.', ['Hotels and lodging', 'Money and exchange', 'Talking about work']),
  lvl(5, 'Grammar Foundation', 'Understand how Nepali sentences work.', 'Word order, ho and chha, negation, postpositions, verbs and their forms.', ['Past tense in all persons', 'Commands at every level']),
  lvl(6, 'Conversational Nepali', 'Take part in simple conversations.', 'Meeting people, the tea shop, the market, the doctor and the bus park.', ['Phone calls', 'Invitations', 'Talking about plans']),
  lvl(7, 'Intermediate', 'Talk about what you have done and must do.', 'Perfect, obligation and purpose; agreement; respect in verbs.', ['Conditionals ("if …")', 'Comparisons with bhandā', 'Continuous tenses (-dai chha)']),
  lvl(8, 'Advanced', 'Understand variation, culture and formal Nepali.', 'Dialects and the standard, culture in the language, reading formal text.', ['Idioms and proverbs', 'News Nepali', 'Songs and poetry']),
  lvl(9, 'Fluency Development', 'Keep learning independently with native speakers.', 'A method for learning from speakers, and a cumulative reading review.', ['Recorded conversations (needs recordings)', 'Longer reading passages']),
];
