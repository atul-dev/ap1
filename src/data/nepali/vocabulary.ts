import type { Expression } from '../../types/content';
import { expr } from '../vocabulary/helpers';

/**
 * Nepali course vocabulary and sentences.
 *
 * Rules (see research/NEPALI_RESEARCH_NOTES.md):
 *  - Every single word has a Nepali entry on Wiktionary with a matching
 *    meaning (source 'wikt-ne'); see research/NEPALI_WORD_CHECK.md, produced
 *    by scripts/check-nepali-words.py.
 *  - Sentences come from the Wikivoyage phrasebook ('voy-ne') or from example
 *    sentences in Wikipedia's Nepali grammar article ('wp-ne-grammar').
 *  - Nepali has a standard spelling. Where a source printed only Roman
 *    letters, the course writes each word in its standard (Wiktionary)
 *    spelling and records the source's own spelling in `sourceSpellings`.
 *  - `verified` stays false until a native speaker reviews the item.
 */
const W = 'wikt-ne';
const V = 'voy-ne';
const G = 'wp-ne-grammar';

type Draft = Parameters<typeof expr>[0];
const ne = (d: Draft): Expression => {
  if (!d.id.startsWith('ne-')) throw new Error(`Nepali ids must start with "ne-": ${d.id}`);
  return expr(d);
};

/** Compact helper for single words. Sources default to Wiktionary, where the word was checked. */
const word = (
  id: string,
  english: string,
  native: string,
  romanization: string,
  pronunciation: string,
  category: Expression['category'],
  extra: Partial<Draft> = {},
): Expression => {
  const sources = extra.sources ?? [W];
  return ne({
    id,
    english,
    native,
    romanization,
    pronunciation,
    category,
    label: 'common',
    // High confidence needs two independent sources; one source is medium.
    confidence: sources.length >= 2 ? 'high' : 'medium',
    ...extra,
    sources,
  });
};

/* ------------------------------------------------------------------ */
/* Greetings and courtesy                                              */
/* ------------------------------------------------------------------ */
const greetings: Expression[] = [
  word('ne-g-namaste', 'Hello / goodbye (respectful greeting)', 'नमस्ते', 'namaste', 'nuh-mus-TAY', 'greetings', {
    group: 'ne-hello',
    partOfSpeech: 'interjection',
    usage: 'The everyday greeting for arriving and leaving, at any time of day. Said with palms pressed together.',
    sources: [W, V],
  }),
  word('ne-g-namaskar', 'Hello / greetings (more formal)', 'नमस्कार', 'namaskār', 'nuh-mus-KAAR', 'greetings', {
    group: 'ne-hello',
    partOfSpeech: 'interjection',
    label: 'respectful',
    usage: 'A more formal form of namaste, common in speeches, broadcasting and to elders.',
    confidence: 'medium',
  }),
  word('ne-c-dhanyavad', 'Thank you', 'धन्यवाद', 'dhanyavād', 'DHUN-yuh-baad', 'courtesy', {
    partOfSpeech: 'interjection',
    usage: 'Formal "thank you". Among family and friends Nepali speakers often show thanks with a smile rather than this word.',
    sourceSpellings: ['धन्यबाद (Dhanyabad)'],
    sources: [W, V],
  }),
  ne({
    id: 'ne-c-dherai-dhanyavad',
    kind: 'phrase',
    english: 'Thank you very much',
    native: 'धेरै धेरै धन्यवाद',
    romanization: 'dherai dherai dhanyavād',
    pronunciation: 'DHAY-rai DHAY-rai DHUN-yuh-baad',
    literal: 'many many thanks',
    category: 'courtesy',
    label: 'common',
    confidence: 'high',
    sources: [V, W],
  }),
  word('ne-c-kripaya', 'Please (formal request)', 'कृपया', 'kripayā', 'KRI-puh-yaa', 'courtesy', {
    partOfSpeech: 'adverb',
    usage: 'Formal, often written. In speech, politeness is mostly carried by the verb ending -nuhos ("please do").',
    sources: [W, V],
  }),
  ne({
    id: 'ne-c-maaf-garnuhos',
    kind: 'phrase',
    english: 'Excuse me / I’m sorry',
    native: 'माफ गर्नुहोस्',
    romanization: 'māph garnuhos',
    pronunciation: 'maaf gur-nu-HOS',
    literal: 'forgiveness please-do',
    category: 'courtesy',
    usage: 'Both for getting attention and for apologising. Often shortened in speech to "māph garnus".',
    sourceSpellings: ['माफ गर्नुहोस् (Maaf Garnus)'],
    label: 'common',
    confidence: 'high',
    sources: [V, W, G],
  }),
  ne({
    id: 'ne-g-pheri-bhetaunla',
    kind: 'phrase',
    english: 'See you again (used as "goodbye")',
    native: 'फेरि भेटौँला',
    romanization: 'pheri bheṭaũlā',
    pronunciation: 'PHAY-ree bhay-TAUN-laa',
    literal: 'again we-will-(probably)-meet',
    category: 'greetings',
    usage: 'Nepali has no separate word for "goodbye"; people say namaste or "see you again".',
    sourceSpellings: ['फेरी भेटौँला'],
    notes: 'The phrasebook spells फेरी; the standard spelling (Wiktionary) is फेरि. -aũlā is the "probable future" first-person plural ending (Wikipedia grammar table: garaũlā).',
    label: 'common',
    confidence: 'high',
    sources: [V, W, G],
  }),
  word('ne-g-hajur', 'Yes? / Pardon? (polite reply when called); also very respectful "you"', 'हजुर', 'hajur', 'huh-JOOR', 'courtesy', {
    partOfSpeech: 'interjection / pronoun',
    label: 'respectful',
    usage: 'Answer "hajur?" when someone calls you or when you did not catch what they said. As a pronoun it is the most respectful "you".',
  }),
];

/* ------------------------------------------------------------------ */
/* Yes / no, questions, pronouns                                       */
/* ------------------------------------------------------------------ */
const basics: Expression[] = [
  word('ne-q-ho', 'Yes (literally "it is")', 'हो', 'ho', 'ho', 'questions', {
    partOfSpeech: 'verb (to be)',
    group: 'ne-yes',
    usage: 'Agrees that something IS what was said ("Are you Ram?" — "Ho."). Nepali usually answers yes by repeating the verb of the question.',
    sources: [W, V, G],
    notes: 'Wikivoyage romanises this as "hai", an error: Wiktionary and the grammar both give ho.',
  }),
  word('ne-q-hoina', 'No (literally "it is not")', 'होइन', 'hoina', 'HOI-nuh', 'questions', {
    partOfSpeech: 'verb (to be, negative)',
    group: 'ne-no',
    usage: 'Denies that something IS what was said. To say something is NOT there / not the case, use chhaina.',
    sources: [W, V],
  }),
  word('ne-q-chha', 'There is / is (describing)', 'छ', 'chha', 'tsha (a puff of air after ts)', 'grammar-words', {
    partOfSpeech: 'verb (to be)',
    group: 'ne-yes',
    usage: 'The "describing / existing" form of to be: "chiyā chha" — there is tea.',
    sources: [W, G],
  }),
  word('ne-q-chhaina', 'There isn’t / is not (describing)', 'छैन', 'chhaina', 'TSHAI-nuh', 'grammar-words', {
    partOfSpeech: 'verb (to be, negative)',
    group: 'ne-no',
    usage: 'Negative of chha: "malāī sañcho chhaina" — I am not well.',
    sources: [W, G],
  }),
  word('ne-q-ke', 'What?', 'के', 'ke', 'kay', 'questions', { partOfSpeech: 'pronoun', usage: 'Also turns a sentence into a yes/no question when put first: "ke ..." ' }),
  word('ne-q-ko', 'Who?', 'को', 'ko', 'ko', 'questions', {
    partOfSpeech: 'pronoun',
    usage: 'Spelled like the possessive ending -ko ("of"); context tells them apart.',
  }),
  word('ne-q-kahan', 'Where?', 'कहाँ', 'kahā̃', 'kuh-HAAN (nasal)', 'questions', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-q-kahile', 'When?', 'कहिले', 'kahile', 'KUH-hi-lay', 'questions', { partOfSpeech: 'adverb' }),
  word('ne-q-kina', 'Why?', 'किन', 'kina', 'KI-nuh', 'questions', { partOfSpeech: 'adverb' }),
  word('ne-q-kasari', 'How? (in what way)', 'कसरी', 'kasarī', 'KUH-suh-ree', 'questions', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-q-kati', 'How much? / How many?', 'कति', 'kati', 'KUH-ti', 'questions', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-q-kun', 'Which?', 'कुन', 'kun', 'koon', 'questions', { partOfSpeech: 'determiner', sources: [W, V] }),
  word('ne-q-kasto', 'How? What kind? (of a state or quality)', 'कस्तो', 'kasto', 'KUS-toh', 'questions', {
    partOfSpeech: 'adjective',
    usage: 'Used in "How are you?": tapāī̃ kasto hunuhunchha?',
    sources: [W, V],
  }),
  word('ne-d-yahan', 'Here', 'यहाँ', 'yahā̃', 'yuh-HAAN (nasal)', 'directions', { partOfSpeech: 'adverb' }),
  word('ne-d-tyahan', 'There', 'त्यहाँ', 'tyahā̃', 'tyuh-HAAN (nasal)', 'directions', { partOfSpeech: 'adverb', sources: [W, V] }),

  word('ne-pr-ma', 'I', 'म', 'ma', 'muh', 'pronouns', { partOfSpeech: 'pronoun', sources: [W, G] }),
  word('ne-pr-hami', 'We', 'हामी', 'hāmī', 'HAA-mee', 'pronouns', { partOfSpeech: 'pronoun', sources: [W, G] }),
  word('ne-pr-tan', 'You (intimate / to small children; rude to adults)', 'तँ', 'tã', 'tun (nasal)', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-you',
    label: 'informal',
    usage: 'The lowest grade. Used to small children, very close friends of equal age, and animals; to anyone else it is insulting. Learn to recognise it, avoid using it.',
    sources: [W, G],
  }),
  word('ne-pr-timi', 'You (familiar)', 'तिमी', 'timī', 'TI-mee', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-you',
    label: 'informal',
    usage: 'Middle grade: for friends, younger people and people of lower status.',
    sources: [W, G],
  }),
  word('ne-pr-tapain', 'You (polite)', 'तपाईं', 'tapāī̃', 'tuh-PAAEEN (nasal)', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-you',
    label: 'respectful',
    usage: 'High grade: the safe choice for adults you do not know, elders, teachers and shopkeepers.',
    sourceSpellings: ['तपाईँ (Tapaii)'],
    sources: [W, G, V],
  }),
  word('ne-pr-u', 'He / she (familiar)', 'ऊ', 'ū', 'oo', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-he',
    label: 'informal',
    usage: 'Low grade "he/she". Nepali pronouns do not distinguish he and she.',
    sources: [W, G],
  }),
  word('ne-pr-uni', 'He / she (middle grade)', 'उनी', 'unī', 'OO-nee', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-he',
    sources: [W, G],
  }),
  word('ne-pr-wahan', 'He / she (respectful)', 'वहाँ', 'wahā̃', 'wuh-HAAN (nasal)', 'pronouns', {
    partOfSpeech: 'pronoun',
    group: 'ne-he',
    label: 'respectful',
    usage: 'High grade "he/she", for elders and people you respect. Also means "there".',
    sources: [W, G],
  }),
  word('ne-pr-yo', 'This; he / she / it (near)', 'यो', 'yo', 'yo', 'pronouns', { partOfSpeech: 'pronoun / determiner', sources: [W, G] }),
  word('ne-pr-tyo', 'That; he / she / it (further)', 'त्यो', 'tyo', 'tyo', 'pronouns', { partOfSpeech: 'pronoun / determiner', sources: [W, G] }),
  word('ne-pr-mero', 'My', 'मेरो', 'mero', 'MAY-roh', 'pronouns', { partOfSpeech: 'possessive', sources: [W, V] }),
  word('ne-pr-timro', 'Your (familiar)', 'तिम्रो', 'timro', 'TIM-roh', 'pronouns', { partOfSpeech: 'possessive', label: 'informal' }),
  word('ne-pr-tapainko', 'Your (polite)', 'तपाईंको', 'tapāī̃ko', 'tuh-PAAEEN-koh', 'pronouns', {
    partOfSpeech: 'possessive',
    label: 'respectful',
    usage: 'tapāī̃ + -ko ("of"); both parts have Wiktionary entries.',
    sources: [V, G, W],
  }),
  word('ne-pr-hamro', 'Our', 'हाम्रो', 'hāmro', 'HAAM-roh', 'pronouns', { partOfSpeech: 'possessive' }),
];

/* ------------------------------------------------------------------ */
/* Family and people                                                   */
/* ------------------------------------------------------------------ */
const family: Expression[] = [
  word('ne-f-ama', 'Mother', 'आमा', 'āmā', 'AA-maa', 'family', { partOfSpeech: 'noun' }),
  word('ne-f-buba', 'Father', 'बुबा', 'bubā', 'BU-baa', 'family', { partOfSpeech: 'noun' }),
  word('ne-f-dai', 'Elder brother', 'दाइ', 'dāi', 'DAA-i', 'family', {
    partOfSpeech: 'noun',
    usage: 'Also a friendly, respectful way to address any man a little older than you — a shopkeeper, a driver.',
  }),
  word('ne-f-bhai', 'Younger brother', 'भाइ', 'bhāi', 'BHAA-i', 'family', {
    partOfSpeech: 'noun',
    usage: 'Also used to address a younger man or boy, for example a waiter.',
  }),
  word('ne-f-didi', 'Elder sister', 'दिदी', 'didī', 'DI-dee', 'family', {
    partOfSpeech: 'noun',
    usage: 'Also a respectful way to address a woman a little older than you.',
  }),
  word('ne-f-bahini', 'Younger sister', 'बहिनी', 'bahinī', 'buh-HI-nee', 'family', { partOfSpeech: 'noun' }),
  word('ne-f-chhora', 'Son', 'छोरा', 'chhorā', 'TSHO-raa', 'family', { partOfSpeech: 'noun', sources: [W, G] }),
  word('ne-f-chhori', 'Daughter', 'छोरी', 'chhorī', 'TSHO-ree', 'family', {
    partOfSpeech: 'noun',
    notes: 'chhorā / chhorī shows the masculine -ā / feminine -ī pattern (Wikipedia, Nepali grammar).',
    sources: [W, G],
  }),
  word('ne-f-hajuraama', 'Grandmother', 'हजुरआमा', 'hajurāmā', 'huh-JOOR-aa-maa', 'family', { partOfSpeech: 'noun' }),
  word('ne-f-pariwar', 'Family', 'परिवार', 'parivār', 'puh-ri-BAAR', 'family', { partOfSpeech: 'noun' }),
  word('ne-p-sathi', 'Friend', 'साथी', 'sāthī', 'SAA-thee', 'people', { partOfSpeech: 'noun' }),
  word('ne-p-keta', 'Boy', 'केटा', 'keṭā', 'KAY-taa', 'people', { partOfSpeech: 'noun' }),
  word('ne-p-keti', 'Girl', 'केटी', 'keṭī', 'KAY-tee', 'people', { partOfSpeech: 'noun', sources: [W, G] }),
];

/* ------------------------------------------------------------------ */
/* Numbers                                                             */
/* ------------------------------------------------------------------ */
const numberRows: [string, string, string, string, string][] = [
  ['ne-n-1', 'One (1, १)', 'एक', 'ek', 'ayk'],
  ['ne-n-2', 'Two (2, २)', 'दुई', 'duī', 'DU-ee'],
  ['ne-n-3', 'Three (3, ३)', 'तीन', 'tīn', 'teen'],
  ['ne-n-4', 'Four (4, ४)', 'चार', 'chār', 'tsaar'],
  ['ne-n-5', 'Five (5, ५)', 'पाँच', 'pā̃ch', 'paants (nasal)'],
  ['ne-n-6', 'Six (6, ६)', 'छ', 'chha', 'tshuh'],
  ['ne-n-7', 'Seven (7, ७)', 'सात', 'sāt', 'saat'],
  ['ne-n-8', 'Eight (8, ८)', 'आठ', 'āṭh', 'aath (t with tongue curled back)'],
  ['ne-n-9', 'Nine (9, ९)', 'नौ', 'nau', 'now'],
  ['ne-n-10', 'Ten (10, १०)', 'दश', 'das', 'duss'],
  ['ne-n-20', 'Twenty (20, २०)', 'बीस', 'bīs', 'bees'],
  ['ne-n-100', 'Hundred (100, १००)', 'सय', 'saya', 'SUH-yuh'],
  ['ne-n-1000', 'Thousand (1000, १०००)', 'हजार', 'hajār', 'huh-JAAR'],
];
const numbers: Expression[] = numberRows.map(([id, english, native, romanization, pronunciation]) =>
  word(id, english, native, romanization, pronunciation, 'numbers', {
    partOfSpeech: 'numeral',
    group: id,
    sources: [W, V],
    ...(id === 'ne-n-6'
      ? { notes: 'Six (छ) is written exactly like chha "is"; context tells them apart.' }
      : id === 'ne-n-10'
        ? { notes: 'Also spelled दस.' }
        : {}),
  }),
);

/* ------------------------------------------------------------------ */
/* Time and days                                                       */
/* ------------------------------------------------------------------ */
const time: Expression[] = [
  word('ne-t-aaja', 'Today', 'आज', 'āja', 'AA-juh', 'time', { partOfSpeech: 'adverb', sources: [W, V, 'wp-ne'] }),
  word('ne-t-hijo', 'Yesterday', 'हिजो', 'hijo', 'HI-joh', 'time', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-t-bholi', 'Tomorrow', 'भोलि', 'bholi', 'BHO-li', 'time', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-t-ahile', 'Now', 'अहिले', 'ahile', 'uh-HI-lay', 'time', { partOfSpeech: 'adverb', sources: [W, V] }),
  word('ne-t-pachhi', 'Later; after', 'पछि', 'pachhi', 'PUH-tshi', 'time', { partOfSpeech: 'adverb / postposition', sources: [W, V, G] }),
  word('ne-t-bihana', 'Morning', 'बिहान', 'bihāna', 'bi-HAA-nuh', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-diuso', 'Afternoon; daytime', 'दिउँसो', 'diũso', 'di-OON-soh (nasal)', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-beluka', 'Evening', 'बेलुका', 'belukā', 'BAY-loo-kaa', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-rati', 'Night', 'राति', 'rāti', 'RAA-ti', 'time', { partOfSpeech: 'noun / adverb', sources: [W, V] }),
  word('ne-t-din', 'Day', 'दिन', 'din', 'din', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-hapta', 'Week', 'हप्ता', 'haptā', 'HUP-taa', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-mahina', 'Month', 'महिना', 'mahinā', 'muh-HI-naa', 'time', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-t-barsa', 'Year', 'वर्ष', 'varṣa', 'BUR-shuh', 'time', {
    partOfSpeech: 'noun',
    sourceSpellings: ['barsa'],
    notes: 'Written वर्ष, usually pronounced "barsa".',
    sources: [V],
  }),
];

const dayRows: [string, string, string, string, string][] = [
  ['ne-day-sun', 'Sunday', 'आइतबार', 'āitabār', 'AA-it-baar'],
  ['ne-day-mon', 'Monday', 'सोमबार', 'sombār', 'SOM-baar'],
  ['ne-day-tue', 'Tuesday', 'मङ्गलबार', 'maṅgalbār', 'MUNG-gul-baar'],
  ['ne-day-wed', 'Wednesday', 'बुधबार', 'budhabār', 'BU-dhuh-baar'],
  ['ne-day-thu', 'Thursday', 'बिहीबार', 'bihībār', 'bi-HEE-baar'],
  ['ne-day-fri', 'Friday', 'शुक्रबार', 'śukrabār', 'SHOOK-ruh-baar'],
  ['ne-day-sat', 'Saturday', 'शनिबार', 'śanibār', 'SHUH-ni-baar'],
];
const days: Expression[] = dayRows.map(([id, english, native, romanization, pronunciation]) =>
  word(id, english, native, romanization, pronunciation, 'days', {
    partOfSpeech: 'noun',
    group: id,
    sources: [W, V],
    notes: 'Saturday is the weekly holiday in Nepal.',
  }),
);

/* ------------------------------------------------------------------ */
/* Colours, body, animals, nature                                      */
/* ------------------------------------------------------------------ */
const colours: Expression[] = [
  word('ne-col-rato', 'Red', 'रातो', 'rāto', 'RAA-toh', 'colours', { partOfSpeech: 'adjective', sources: [W, V] }),
  word('ne-col-kalo', 'Black', 'कालो', 'kālo', 'KAA-loh', 'colours', { partOfSpeech: 'adjective', sources: [W, V] }),
  word('ne-col-seto', 'White', 'सेतो', 'seto', 'SAY-toh', 'colours', { partOfSpeech: 'adjective', sources: [W, V, G] }),
  word('ne-col-nilo', 'Blue', 'निलो', 'nilo', 'NI-loh', 'colours', { partOfSpeech: 'adjective', sources: [W, V] }),
  word('ne-col-pahelo', 'Yellow', 'पहेँलो', 'pahẽlo', 'puh-HAYN-loh (nasal)', 'colours', {
    partOfSpeech: 'adjective',
    sourceSpellings: ['paelo'],
    sources: [W, V],
  }),
  word('ne-col-hariyo', 'Green', 'हरियो', 'hariyo', 'HUH-ri-yoh', 'colours', { partOfSpeech: 'adjective', sources: [W, V] }),
  word('ne-col-khairo', 'Brown', 'खैरो', 'khairo', 'KHAI-roh', 'colours', { partOfSpeech: 'adjective', sources: [W, V] }),
];

const body: Expression[] = [
  word('ne-b-tauko', 'Head', 'टाउको', 'ṭāuko', 'TAA-u-koh', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-aankha', 'Eye', 'आँखा', 'ā̃khā', 'AAN-khaa (nasal)', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-nak', 'Nose', 'नाक', 'nāk', 'naak', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-mukh', 'Mouth; face', 'मुख', 'mukh', 'mookh', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-hat', 'Hand; arm', 'हात', 'hāt', 'haat', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-khutta', 'Leg; foot', 'खुट्टा', 'khuṭṭā', 'KHOOT-taa (hold the t)', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-dant', 'Tooth', 'दाँत', 'dā̃t', 'daant (nasal)', 'body', { partOfSpeech: 'noun' }),
  word('ne-b-pet', 'Stomach; belly', 'पेट', 'peṭ', 'payt', 'body', { partOfSpeech: 'noun', sources: [V] }),
];

const animals: Expression[] = [
  word('ne-a-kukur', 'Dog', 'कुकुर', 'kukur', 'KOO-koor', 'animals', { partOfSpeech: 'noun', sources: [W, G] }),
  word('ne-a-biralo', 'Cat', 'बिरालो', 'birālo', 'bi-RAA-loh', 'animals', { partOfSpeech: 'noun' }),
  word('ne-a-gai', 'Cow', 'गाई', 'gāī', 'GAA-ee', 'animals', {
    partOfSpeech: 'noun',
    notes: 'The cow is Nepal’s national animal and is sacred to Hindus.',
    sources: [W, V],
  }),
  word('ne-a-bhainsi', 'Buffalo (female, water buffalo)', 'भैंसी', 'bhaĩsī', 'BHAIN-see (nasal)', 'animals', { partOfSpeech: 'noun' }),
  word('ne-a-kukhura', 'Chicken', 'कुखुरा', 'kukhurā', 'koo-KHOO-raa', 'animals', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-a-chara', 'Bird', 'चरा', 'charā', 'TSUH-raa', 'animals', { partOfSpeech: 'noun' }),
  word('ne-a-machha', 'Fish', 'माछा', 'māchhā', 'MAA-tshaa', 'animals', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-a-bakhra', 'Goat', 'बाख्रा', 'bākhrā', 'BAAKH-raa', 'animals', { partOfSpeech: 'noun' }),
];

const nature: Expression[] = [
  word('ne-nat-pani', 'Water', 'पानी', 'pānī', 'PAA-nee', 'nature', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-nat-himal', 'Snow mountain (Himalayan peak)', 'हिमाल', 'himāl', 'hi-MAAL', 'nature', {
    partOfSpeech: 'noun',
    usage: 'Specifically a snow-covered peak; a green hill is pahāḍ.',
  }),
  word('ne-nat-pahad', 'Hill; the hill region', 'पहाड', 'pahāḍ', 'puh-HAAR (r-like d)', 'nature', {
    partOfSpeech: 'noun',
    usage: 'Also the name of the middle hill region of Nepal, between the plains and the Himalaya.',
  }),
  word('ne-nat-khola', 'Stream; small river', 'खोला', 'kholā', 'KHO-laa', 'nature', { partOfSpeech: 'noun' }),
  word('ne-nat-nadi', 'River', 'नदी', 'nadī', 'NUH-dee', 'nature', { partOfSpeech: 'noun' }),
  word('ne-nat-rukh', 'Tree', 'रूख', 'rūkh', 'rookh', 'nature', { partOfSpeech: 'noun' }),
  word('ne-nat-gham', 'Sunshine; sun', 'घाम', 'ghām', 'ghaam (breathy gh)', 'nature', { partOfSpeech: 'noun' }),
  word('ne-nat-jado', 'Cold (season, weather); winter', 'जाडो', 'jāḍo', 'JAA-roh', 'nature', { partOfSpeech: 'noun' }),
  word('ne-nat-garmi', 'Heat; hot season', 'गर्मी', 'garmī', 'GUR-mee', 'nature', { partOfSpeech: 'noun' }),
];

/* ------------------------------------------------------------------ */
/* Food                                                                */
/* ------------------------------------------------------------------ */
const food: Expression[] = [
  word('ne-fd-bhat', 'Cooked rice; a meal', 'भात', 'bhāt', 'bhaat (breathy bh)', 'food', {
    partOfSpeech: 'noun',
    usage: 'Dāl bhāt (lentils and rice) is the everyday main meal, usually eaten twice a day.',
    sources: [W, V],
  }),
  word('ne-fd-dal', 'Lentils; lentil soup', 'दाल', 'dāl', 'daal', 'food', { partOfSpeech: 'noun', sources: [V] }),
  word('ne-fd-tarkari', 'Vegetables; vegetable curry', 'तरकारी', 'tarkārī', 'tur-KAA-ree', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-roti', 'Flatbread', 'रोटी', 'roṭī', 'ROH-tee', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-chiya', 'Tea', 'चिया', 'chiyā', 'TSI-yaa', 'food', {
    partOfSpeech: 'noun',
    usage: 'Usually milky, sweet and spiced. Offering chiyā is the first act of hospitality.',
    sourceSpellings: ['tsiya'],
    sources: [W, V],
  }),
  word('ne-fd-dudh', 'Milk', 'दूध', 'dūdh', 'doodh', 'food', { partOfSpeech: 'noun' }),
  word('ne-fd-nun', 'Salt', 'नुन', 'nun', 'noon', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-anda', 'Egg', 'अण्डा', 'aṇḍā', 'UN-daa', 'food', { partOfSpeech: 'noun', sourceSpellings: ['anDaa'], sources: [W, V] }),
  word('ne-fd-phalphul', 'Fruit', 'फलफूल', 'phalphūl', 'PHUL-phool', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-masu', 'Meat', 'मासु', 'māsu', 'MAA-soo', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-khana', 'Food; a meal', 'खाना', 'khānā', 'KHAA-naa', 'food', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-fd-mitho', 'Tasty, delicious', 'मिठो', 'miṭho', 'MI-thoh', 'food', { partOfSpeech: 'adjective', sources: [W, V] }),
];

/* ------------------------------------------------------------------ */
/* Places, describing words, directions                                */
/* ------------------------------------------------------------------ */
const places: Expression[] = [
  word('ne-pl-ghar', 'House; home', 'घर', 'ghar', 'ghur (breathy gh)', 'everyday', { partOfSpeech: 'noun' }),
  word('ne-pl-gaun', 'Village', 'गाउँ', 'gāũ', 'GAA-oon (nasal)', 'everyday', { partOfSpeech: 'noun' }),
  word('ne-pl-bajar', 'Market', 'बजार', 'bajār', 'buh-JAAR', 'everyday', { partOfSpeech: 'noun' }),
  word('ne-pl-bato', 'Road; path', 'बाटो', 'bāṭo', 'BAA-toh', 'directions', { partOfSpeech: 'noun', sources: [W, V] }),
  word('ne-pl-pasal', 'Shop', 'पसल', 'pasal', 'PUH-sul', 'everyday', { partOfSpeech: 'noun' }),
  word('ne-pl-aspatal', 'Hospital', 'अस्पताल', 'aspatāl', 'US-puh-taal', 'everyday', { partOfSpeech: 'noun' }),
];

const describing: Expression[] = [
  word('ne-adj-thulo', 'Big', 'ठूलो', 'ṭhūlo', 'THOO-loh', 'describing', { partOfSpeech: 'adjective', group: 'ne-size', sources: [W, G] }),
  word('ne-adj-sano', 'Small', 'सानो', 'sāno', 'SAA-noh', 'describing', {
    partOfSpeech: 'adjective',
    group: 'ne-size',
    usage: 'Changes with the noun in careful speech: sāno kitāb (small book), sānī keṭī (small girl), sānā kalamharū (small pens).',
    sources: [W, G],
  }),
  word('ne-adj-ramro', 'Good; nice; beautiful', 'राम्रो', 'rāmro', 'RAAM-roh', 'describing', { partOfSpeech: 'adjective', group: 'ne-good', sources: [W, G] }),
  word('ne-adj-naramro', 'Bad', 'नराम्रो', 'narāmro', 'nuh-RAAM-roh', 'describing', {
    partOfSpeech: 'adjective',
    group: 'ne-good',
    usage: 'na- ("not") + rāmro ("good").',
  }),
  word('ne-adj-naya', 'New', 'नयाँ', 'nayā̃', 'NUH-yaan (nasal)', 'describing', {
    partOfSpeech: 'adjective',
    group: 'ne-age',
    usage: 'Does not change its ending (an "indeclinable" adjective).',
    sources: [W, G],
  }),
  word('ne-adj-purano', 'Old (of things)', 'पुरानो', 'purāno', 'poo-RAA-noh', 'describing', { partOfSpeech: 'adjective', group: 'ne-age' }),
  word('ne-adj-mahango', 'Expensive', 'महँगो', 'mahãgo', 'muh-HUN-goh (nasal)', 'describing', {
    partOfSpeech: 'adjective',
    group: 'ne-price',
    sources: [W, V],
  }),
  word('ne-adj-sasto', 'Cheap', 'सस्तो', 'sasto', 'SUS-toh', 'describing', { partOfSpeech: 'adjective', group: 'ne-price', sources: [W, V] }),
  word('ne-adj-dherai', 'Many; much; very', 'धेरै', 'dherai', 'DHAY-rai', 'describing', { partOfSpeech: 'adjective / adverb', group: 'ne-amount', sources: [W, V] }),
  word('ne-adj-tato', 'Hot (to touch)', 'तातो', 'tāto', 'TAA-toh', 'describing', { partOfSpeech: 'adjective', group: 'ne-temp' }),
  word('ne-adj-chiso', 'Cold (to touch)', 'चिसो', 'chiso', 'TSI-soh', 'describing', { partOfSpeech: 'adjective', group: 'ne-temp' }),
  word('ne-adj-khusi', 'Happy; pleased', 'खुसी', 'khusī', 'KHOO-see', 'describing', { partOfSpeech: 'adjective', sources: [W, V] }),
];

const directions: Expression[] = [
  word('ne-d-dayan', 'Right (side)', 'दायाँ', 'dāyā̃', 'DAA-yaan (nasal)', 'directions', { partOfSpeech: 'adjective / adverb', group: 'ne-side', sources: [V] }),
  word('ne-d-bayan', 'Left (side)', 'बायाँ', 'bāyā̃', 'BAA-yaan (nasal)', 'directions', { partOfSpeech: 'adjective / adverb', group: 'ne-side', sources: [V] }),
  word('ne-d-sidha', 'Straight (ahead)', 'सिधा', 'sidhā', 'SI-dhaa', 'directions', { partOfSpeech: 'adjective / adverb', sources: [V] }),
  word('ne-d-mathi', 'Up; above', 'माथि', 'māthi', 'MAA-thi', 'directions', { partOfSpeech: 'adverb / postposition', group: 'ne-updown', sources: [G] }),
  word('ne-d-tala', 'Down; below', 'तल', 'tala', 'TUH-luh', 'directions', { partOfSpeech: 'adverb / postposition', group: 'ne-updown', sources: [G] }),
  word('ne-d-ukalo', 'Uphill (path)', 'उकालो', 'ukālo', 'oo-KAA-loh', 'directions', {
    partOfSpeech: 'noun / adjective',
    group: 'ne-slope',
    usage: 'Essential on any hill trail: the answer to "how is the path?" is often "ukālo"!',
    sources: [V],
  }),
  word('ne-d-oralo', 'Downhill (path)', 'ओरालो', 'orālo', 'oh-RAA-loh', 'directions', {
    partOfSpeech: 'noun / adjective',
    group: 'ne-slope',
    sourceSpellings: ['ohralo'],
    sources: [V],
  }),
  word('ne-d-najik', 'Near', 'नजिक', 'najik', 'nuh-JIK', 'directions', { partOfSpeech: 'adverb', group: 'ne-distance' }),
  word('ne-d-tadha', 'Far', 'टाढा', 'ṭāḍhā', 'TAA-rhaa', 'directions', { partOfSpeech: 'adverb', group: 'ne-distance' }),
];

/* ------------------------------------------------------------------ */
/* Verbs (dictionary form ends in -nu) and grammar words               */
/* ------------------------------------------------------------------ */
const verbRows: [string, string, string, string, string, string[]?][] = [
  ['ne-v-khanu', 'To eat', 'खानु', 'khānu', 'KHAA-noo'],
  ['ne-v-piunu', 'To drink', 'पिउनु', 'piunu', 'PI-oo-noo'],
  ['ne-v-janu', 'To go', 'जानु', 'jānu', 'JAA-noo', [W, V]],
  ['ne-v-aunu', 'To come', 'आउनु', 'āunu', 'AA-oo-noo'],
  ['ne-v-garnu', 'To do; to make', 'गर्नु', 'garnu', 'GUR-noo', [W, G]],
  ['ne-v-hunu', 'To be; to become', 'हुनु', 'hunu', 'HOO-noo', [W, G]],
  ['ne-v-basnu', 'To sit; to stay; to live', 'बस्नु', 'basnu', 'BUS-noo'],
  ['ne-v-bolnu', 'To speak', 'बोल्नु', 'bolnu', 'BOL-noo'],
  ['ne-v-bujhnu', 'To understand', 'बुझ्नु', 'bujhnu', 'BOOJH-noo'],
  ['ne-v-sakna', 'To be able to (can)', 'सक्नु', 'saknu', 'SUK-noo', [W, V]],
  ['ne-v-hernu', 'To look; to watch', 'हेर्नु', 'hernu', 'HAIR-noo', [W, V]],
  ['ne-v-dinu', 'To give', 'दिनु', 'dinu', 'DI-noo', [W, V]],
  ['ne-v-linu', 'To take', 'लिनु', 'linu', 'LI-noo', [W, V]],
  ['ne-v-bhetnu', 'To meet', 'भेट्नु', 'bheṭnu', 'BHAYT-noo', [W, V]],
  ['ne-v-kinnu', 'To buy', 'किन्नु', 'kinnu', 'KIN-noo', [W, V]],
  ['ne-v-padhnu', 'To read; to study', 'पढ्नु', 'paḍhnu', 'PURH-noo'],
  ['ne-v-lekhnu', 'To write', 'लेख्नु', 'lekhnu', 'LAYKH-noo', [W, G]],
];
const verbs: Expression[] = verbRows.map(([id, english, native, romanization, pronunciation, srcs]) =>
  word(id, english, native, romanization, pronunciation, 'verbs', {
    partOfSpeech: 'verb (dictionary form)',
    sources: srcs ?? [W],
    usage: 'Dictionary form: stem + -nu.',
  }),
);

const grammarWords: Expression[] = [
  word('ne-gw-ko', '’s / of (possessive)', 'को', '-ko', 'koh', 'grammar-words', {
    kind: 'word',
    partOfSpeech: 'postposition',
    usage: 'Joined to the noun: rām-ko ghar — Ram’s house. Becomes -kī / -kā to agree with what is owned, in careful speech.',
    group: 'ne-pp',
    sources: [G, W],
  }),
  word('ne-gw-ma', 'In; at; on', 'मा', '-mā', 'maa', 'grammar-words', {
    partOfSpeech: 'postposition',
    usage: 'ghar-mā — at home; nakśā-mā — on the map.',
    group: 'ne-pp',
    sources: [G, W, V],
  }),
  word('ne-gw-lai', 'To; for (indirect object)', 'लाई', '-lāī', 'LAA-ee', 'grammar-words', {
    partOfSpeech: 'postposition',
    usage: 'malāī — to me (ma + lāī). Also marks a definite direct object.',
    group: 'ne-pp',
    sources: [G, W, V],
  }),
  word('ne-gw-le', 'By (the doer); with (an instrument)', 'ले', '-le', 'lay', 'grammar-words', {
    partOfSpeech: 'postposition',
    usage: 'Marks the doer of a transitive verb in the past: maile — I (did). Wikipedia: obligatory in the transitive perfective.',
    group: 'ne-pp',
    sources: [G, W],
  }),
  word('ne-gw-bata', 'From', 'बाट', '-bāṭa', 'BAA-tuh', 'grammar-words', { partOfSpeech: 'postposition', group: 'ne-pp', sources: [G] }),
  word('ne-gw-sanga', 'With (together with)', 'सँग', '-sãga', 'SUNG-guh (nasal)', 'grammar-words', {
    partOfSpeech: 'postposition',
    group: 'ne-pp',
    sources: [G, W, V],
  }),
  word('ne-gw-bhanda', 'Than (in comparisons)', 'भन्दा', 'bhandā', 'BHUN-daa', 'grammar-words', {
    partOfSpeech: 'postposition',
    usage: 'X bhandā ṭhūlo — bigger than X.',
    group: 'ne-pp',
    sources: [G, W],
  }),
  word('ne-gw-pani', 'Also; too', 'पनि', 'pani', 'PUH-ni', 'grammar-words', { partOfSpeech: 'particle' }),
  word('ne-gw-ra', 'And', 'र', 'ra', 'ruh', 'grammar-words', { partOfSpeech: 'conjunction', sources: [W, 'wp-ne'] }),
  word('ne-gw-tara', 'But', 'तर', 'tara', 'TUH-ruh', 'grammar-words', { partOfSpeech: 'conjunction' }),
  word('ne-gw-chahin', 'As for … (contrast particle)', 'चाहिँ', 'chāhĩ', 'TSAA-hin (nasal)', 'grammar-words', {
    partOfSpeech: 'particle',
    usage: 'Shifts the focus: tapāī̃ chāhĩ? — and you? (what about you?)',
    sources: [W, V],
  }),
];

/* ------------------------------------------------------------------ */
/* Phrases and sentences                                               */
/* ------------------------------------------------------------------ */
type S = Omit<Draft, 'label' | 'confidence'> & Partial<Pick<Draft, 'label' | 'confidence'>>;
const sentence = (d: S): Expression =>
  ne({ kind: 'sentence', label: 'common', confidence: d.sources.length >= 2 ? 'high' : 'medium', ...d });

const sentences: Expression[] = [
  /* Level 1: greetings and first questions (Wikivoyage "Basics", printed in Devanagari) */
  sentence({
    id: 'ne-p-how-are-you',
    english: 'How are you? (polite)',
    native: 'तपाईं कस्तो हुनुहुन्छ?',
    romanization: 'tapāī̃ kasto hunuhunchha?',
    pronunciation: 'tuh-PAAEEN KUS-toh hoo-noo-HOON-tshuh',
    literal: 'you how are (honorific)',
    category: 'greetings',
    usage: 'To anyone you would call tapāī̃. hunuhunchha is the high-respect form of "is".',
    sourceSpellings: ['तपाईँ कस्तो हुनुहुन्छ ? (Tapaii Kasto Hununts\'ha?)'],
    sources: [V, G],
  }),
  sentence({
    id: 'ne-p-fine-thanks',
    english: 'I’m fine, thank you.',
    native: 'सञ्चै छु, धन्यवाद।',
    romanization: 'sañchai chhu, dhanyavād.',
    pronunciation: 'SUN-tsai tshoo, DHUN-yuh-baad',
    literal: 'well-indeed (I) am, thanks',
    category: 'greetings',
    sourceSpellings: ['सञ्चै छु धन्यबाद । (Santsai ts\'hu, Dhanyabad.)'],
    notes: 'chhu is "I am" (the describing verb, first person) — Wikipedia grammar table.',
    sources: [V, G],
  }),
  sentence({
    id: 'ne-p-and-you',
    english: 'And you? (How about you?)',
    native: 'तपाईं चाहिँ?',
    romanization: 'tapāī̃ chāhĩ?',
    pronunciation: 'tuh-PAAEEN TSAA-hin',
    literal: 'you as-for',
    category: 'greetings',
    sourceSpellings: ['तपाई चाहिँ? (Tapai tsai?)'],
    sources: [V, W],
  }),
  sentence({
    id: 'ne-p-your-name',
    english: 'What is your name? (polite)',
    native: 'तपाईंको नाम के हो?',
    romanization: 'tapāī̃ko nām ke ho?',
    pronunciation: 'tuh-PAAEEN-koh naam kay ho',
    literal: 'your name what is',
    category: 'questions',
    sourceSpellings: ['तपाईँको नाम के हो ? (Tapaiko nam ke ho?)'],
    sources: [V, W],
  }),
  sentence({
    id: 'ne-p-my-name',
    english: 'My name is …',
    native: 'मेरो नाम … हो।',
    romanization: 'mero nām … ho.',
    pronunciation: 'MAY-roh naam … ho',
    literal: 'my name … is',
    category: 'questions',
    usage: 'Put your name in the gap. ho, not chha: you are saying WHAT your name is (a definition).',
    sources: [V, G],
  }),
  sentence({
    id: 'ne-p-nice-to-meet',
    english: 'Nice to meet you. (polite)',
    native: 'तपाईंलाई भेटेर खुसी लाग्यो।',
    romanization: 'tapāī̃lāī bheṭera khusī lāgyo.',
    pronunciation: 'tuh-PAAEEN-laa-ee BHAY-tay-ruh KHOO-see LAAG-yoh',
    literal: 'you-to having-met happiness struck',
    category: 'greetings',
    usage: 'Feelings in Nepali often "strike" you (lāgyo — it struck): khusī lāgyo — I felt happy.',
    sourceSpellings: ['तपाईँलाई भेटेर खुसी लाग्यो। (Tapai lai bhetera Khusi Lagyo)'],
    sources: [V],
  }),
  sentence({
    id: 'ne-p-this-is',
    english: 'This is … (introducing someone)',
    native: 'यो … हो।',
    romanization: 'yo … ho.',
    pronunciation: 'yo … ho',
    literal: 'this … is',
    category: 'people',
    usage: 'For a respected person, use yahā̃ … hunuhunchha instead.',
    sources: [V, G],
  }),

  /* Level 3: basic sentences (Wikivoyage "Problems", printed in Devanagari) */
  sentence({
    id: 'ne-s-not-well',
    english: 'I am not well. / I’m sick.',
    native: 'मलाई सञ्चो छैन।',
    romanization: 'malāī sañcho chhaina.',
    pronunciation: 'muh-LAA-ee SUN-tsoh TSHAI-nuh',
    literal: 'to-me wellness is-not',
    category: 'everyday',
    usage: 'Health is something that is (or is not) "to you": malāī …',
    sourceSpellings: ['मलाई सञ्चो छैन। (Malaai santso ts\'haina.)'],
    sources: [V, G],
  }),
  sentence({
    id: 'ne-s-need-doctor',
    english: 'I need a doctor.',
    native: 'मलाई डाक्टर चाहियो।',
    romanization: 'malāī ḍākṭar chāhiyo.',
    pronunciation: 'muh-LAA-ee DAAK-tur TSAA-hi-yoh',
    literal: 'to-me doctor is-needed',
    category: 'everyday',
    usage: 'malāī … chāhiyo — "I need …" is one of the most useful patterns in Nepali.',
    sourceSpellings: ['मलाई डाक्टर चाहियो। (Malaai doctor tsaiyo.)'],
    sources: [V],
  }),
  sentence({
    id: 'ne-s-help-me',
    english: 'Please help me.',
    native: 'मलाई सहयोग गर्नुहोस्।',
    romanization: 'malāī sahayog garnuhos.',
    pronunciation: 'muh-LAA-ee SUH-huh-yog GUR-noo-hos',
    literal: 'to-me help please-do',
    category: 'everyday',
    sourceSpellings: ['मलाई सहयोग गर्नुहोस्। (Malaai sahayog garnuhos.)'],
    sources: [V, G],
  }),
  sentence({
    id: 'ne-s-lost-bag',
    english: 'My bag is lost. (I lost my bag.)',
    native: 'मेरो झोला हरायो।',
    romanization: 'mero jholā harāyo.',
    pronunciation: 'MAY-roh JHO-laa huh-RAA-yoh',
    literal: 'my bag got-lost',
    category: 'everyday',
    sourceSpellings: ['मेरो झोला हरायो। (Mero dz\'hola harayo.)'],
    sources: [V],
  }),
  sentence({
    id: 'ne-s-injured',
    english: 'I’ve been hurt.',
    native: 'मलाई चोट लाग्यो।',
    romanization: 'malāī choṭ lāgyo.',
    pronunciation: 'muh-LAA-ee tsoht LAAG-yoh',
    literal: 'to-me injury struck',
    category: 'everyday',
    sourceSpellings: ['मलाई चोट लाग्यो। (Malaai tsot lagyo.)'],
    sources: [V],
  }),
  sentence({
    id: 'ne-s-tasty',
    english: 'It’s delicious.',
    native: 'मिठो छ।',
    romanization: 'miṭho chha.',
    pronunciation: 'MI-thoh tshuh',
    literal: 'tasty is',
    category: 'food',
    usage: 'Describing (chha), not defining (ho). Say it after a meal — it will be appreciated.',
    sourceSpellings: ['Mito ts\'ha'],
    sources: [V, G],
  }),
  sentence({
    id: 'ne-s-too-expensive',
    english: 'That’s too expensive.',
    native: 'यो एकदम महँगो भयो।',
    romanization: 'yo ekdam mahãgo bhayo.',
    pronunciation: 'yo AYK-dum muh-HUN-goh BHUH-yoh',
    literal: 'this very expensive became',
    category: 'everyday',
    sourceSpellings: ['yo ekdam mahango bhayo.'],
    notes: 'Roman-only in the source; Devanagari is the standard spelling of each word.',
    confidence: 'medium',
    sources: [V, W],
  }),

  /* Level 4: everyday exchanges (Wikivoyage, Roman only — standard Devanagari written by the course) */
  sentence({
    id: 'ne-s-how-much',
    english: 'How much is this? (How much does this cost?)',
    native: 'यसको कति पर्छ?',
    romanization: 'yasko kati parchha?',
    pronunciation: 'YUS-koh KUH-ti PUR-tshuh',
    literal: 'this-of how-much falls',
    category: 'questions',
    usage: 'yas is the form of yo used before a postposition (yas + ko).',
    sourceSpellings: ["yes ko kati parts'ha?"],
    notes: 'Roman-only in the source; written here in standard Devanagari. The oblique yas is from the Wikipedia pronoun table.',
    confidence: 'medium',
    sources: [V, G, W],
  }),
  sentence({
    id: 'ne-s-ill-take-it',
    english: 'OK, I’ll take it.',
    native: 'ठीक छ, म यो लिन्छु।',
    romanization: 'ṭhīk chha, ma yo linchhu.',
    pronunciation: 'theek tshuh, muh yo LIN-tshoo',
    literal: 'fine is, I this take',
    category: 'everyday',
    sourceSpellings: ["OK, thik ts'ha, ma yo lints'hu."],
    notes: 'Roman-only in the source; written here in standard Devanagari.',
    confidence: 'medium',
    sources: [V, G, W],
  }),
  sentence({
    id: 'ne-s-cant-afford',
    english: 'I can’t afford it. (I can’t buy it.)',
    native: 'म किन्न सक्दिनँ।',
    romanization: 'ma kinna sakdinã.',
    pronunciation: 'muh KIN-nuh SUK-di-nun',
    literal: 'I to-buy cannot',
    category: 'everyday',
    sourceSpellings: ['ma kinna sakdina.'],
    notes: 'Roman-only in the source. The first-person negative ending is written -inã (with chandrabindu) in standard spelling.',
    flags: ['Check the spelling सक्दिनँ against a reviewer’s preference (some write सक्दिन).'],
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-dont-want',
    english: 'I don’t want it. (I don’t need it.)',
    native: 'मलाई चाहिँदैन।',
    romanization: 'malāī chāhĩdaina.',
    pronunciation: 'muh-LAA-ee TSAA-hin-dai-nuh',
    literal: 'to-me is-not-needed',
    category: 'everyday',
    usage: 'Polite and firm — useful with street sellers.',
    sourceSpellings: ["malaai tsa'idaina."],
    notes: 'Roman-only in the source; negative of chāhinu ("to be needed").',
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-tea-please',
    english: 'A cup of tea, please.',
    native: 'मलाई एक कप चिया दिनुस्।',
    romanization: 'malāī ek kap chiyā dinus.',
    pronunciation: 'muh-LAA-ee ayk kup TSI-yaa DI-noos',
    literal: 'to-me one cup tea please-give',
    category: 'food',
    usage: 'dinus is the everyday short form of dinuhos ("please give").',
    sourceSpellings: ['malaai ek cup _____ dinus? + tea: tsiya'],
    notes: 'Assembled from the phrasebook’s template "May I have a cup of ___?" and its word for tea.',
    confidence: 'medium',
    sources: [V, W, G],
  }),
  sentence({
    id: 'ne-s-water-please',
    english: 'A glass of water, please.',
    native: 'मलाई एक गिलास पानी दिनुस्।',
    romanization: 'malāī ek gilās pānī dinus.',
    pronunciation: 'muh-LAA-ee ayk gi-LAAS PAA-nee DI-noos',
    literal: 'to-me one glass water please-give',
    category: 'food',
    sourceSpellings: ['malaai ek gilaas _____ dinus? + water: pani'],
    notes: 'Assembled from the phrasebook’s template "May I have a glass of ___?" and its word for water.',
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-where-bus-go',
    english: 'Where does this bus go?',
    native: 'यो गाडी कहाँ जान्छ?',
    romanization: 'yo gāḍī kahā̃ jānchha?',
    pronunciation: 'yo GAA-ree kuh-HAAN JAAN-tshuh',
    literal: 'this vehicle where goes',
    category: 'questions',
    usage: 'gāḍī covers buses, cars and trains.',
    sourceSpellings: ["Yo gadi ka'an jants'ha?"],
    notes: 'Roman-only in the source; written here in standard Devanagari.',
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-turn-left',
    english: 'Go left. (Turn left.)',
    native: 'बायाँ जानुस्।',
    romanization: 'bāyā̃ jānus.',
    pronunciation: 'BAA-yaan JAA-noos',
    category: 'directions',
    sourceSpellings: ['baayaa jaanus.'],
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-turn-right',
    english: 'Go right. (Turn right.)',
    native: 'दायाँ जानुस्।',
    romanization: 'dāyā̃ jānus.',
    pronunciation: 'DAA-yaan JAA-noos',
    category: 'directions',
    sourceSpellings: ['daya jaanus.'],
    confidence: 'medium',
    sources: [V, W],
  }),
  sentence({
    id: 'ne-s-show-map',
    english: 'Can you show me on the map?',
    native: 'मलाई नक्सामा देखाउनुस्?',
    romanization: 'malāī naksāmā dekhāunus?',
    pronunciation: 'muh-LAA-ee NUK-saa-maa day-KHAA-oo-noos',
    literal: 'to-me map-on please-show',
    category: 'directions',
    sourceSpellings: ['malaai naksamaa dekhunus?'],
    notes: 'Roman-only in the source ("dekhunus"); the standard verb is देखाउनु "to show".',
    flags: ['The source’s "dekhunus" may be a typo or a spoken shortening — check with a speaker.'],
    confidence: 'medium',
    sources: [V, W],
  }),

  /* Level 5–7: grammar examples quoted in Wikipedia’s Nepali grammar article */
  sentence({
    id: 'ne-s-i-have-done-work',
    english: 'I have done the work.',
    native: 'मैले काम गरेको छु।',
    romanization: 'maile kām gareko chhu.',
    pronunciation: 'MAI-lay kaam guh-RAY-koh tshoo',
    literal: 'I-(doer) work done am',
    category: 'everyday',
    usage: 'The perfect: -eko participle + chhu. maile = ma + le (the doer marker, required with a transitive verb in the past).',
    sources: [G],
  }),
  sentence({
    id: 'ne-s-i-have-to-work',
    english: 'I have to do (the) work.',
    native: 'मैले काम गर्नुपर्छ।',
    romanization: 'maile kām garnuparchha.',
    pronunciation: 'MAI-lay kaam GUR-noo-pur-tshuh',
    literal: 'I-(doer) work to-do-falls',
    category: 'everyday',
    usage: 'Obligation: dictionary form (-nu) + parchha ("it falls").',
    sources: [G],
  }),
  sentence({
    id: 'ne-s-went-to-rams',
    english: 'I had gone to Ram’s place to do work.',
    native: 'म काम गर्न रामकहाँ गएको थिएँ।',
    romanization: 'ma kām garna rāmkahā̃ gaeko thiẽ.',
    pronunciation: 'muh kaam GUR-nuh RAAM-kuh-haan GUH-ay-koh THI-ayn',
    literal: 'I work to-do Ram’s-place gone had-been',
    category: 'everyday',
    usage: 'The second infinitive (-na) means "in order to": garna — to do.',
    sources: [G],
  }),
  sentence({
    id: 'ne-ph-small-book',
    kind: 'phrase',
    english: 'a small book',
    native: 'सानो किताब',
    romanization: 'sāno kitāb',
    pronunciation: 'SAA-noh ki-TAAB',
    category: 'describing',
    sources: [G, W],
  }),
  sentence({
    id: 'ne-ph-small-girl',
    kind: 'phrase',
    english: 'a small girl',
    native: 'सानी केटी',
    romanization: 'sānī keṭī',
    pronunciation: 'SAA-nee KAY-tee',
    category: 'describing',
    usage: 'Feminine -ī on the adjective, used mostly in careful or written Nepali; in speech sāno keṭī is also heard.',
    sources: [G, W],
  }),
  sentence({
    id: 'ne-s-udhr-1',
    english: 'All human beings are born free; they all have equal rights and dignity.',
    native: 'सबै व्यक्तिहरू जन्मजात स्वतन्त्र हुन् ती सबैको समान अधिकार र महत्व छ।',
    romanization: 'sabai vyaktiharū janmajāt svatantra hun tī sabaiko samān adhikār ra mahatva chha.',
    pronunciation: 'SUH-bai BAYK-ti-huh-roo JUN-muh-jaat SWUH-tun-truh hoon tee SUH-bai-koh SUH-maan UH-dhi-kaar ruh MUH-hut-too tshuh',
    literal: 'all human-beings from-birth free are; their all’s equal right and importance is',
    category: 'culture',
    usage: 'From the Universal Declaration of Human Rights, Article 1 — a formal, written register. Notice hun (they are — defining) and chha (there is — describing) in one sentence.',
    sources: ['wp-ne'],
  }),
];

/**
 * Words English Wiktionary has no Nepali entry for (research/NEPALI_WORD_CHECK.md).
 * They are kept only where Wikivoyage or Wikipedia shows them, with the
 * spelling that source prints, and say so on the word page.
 */
const NOT_IN_WIKTIONARY: Record<string, string[]> = {
  'ne-d-ukalo': ['ukaalo'],
  'ne-d-oralo': ['ohralo'],
  'ne-d-dayan': ['dayaa', 'daya'],
  'ne-d-bayan': ['baayaa'],
  'ne-d-sidha': ['sidha'],
  'ne-fd-dal': ['daal'],
  'ne-b-pet': ['peTko (“stomach medicine”)'],
  'ne-t-barsa': ['barsa'],
  'ne-d-tala': ['tala'],
  'ne-d-mathi': ['bhandā māthi (“above”)'],
  'ne-gw-bata': ['-bāṭa'],
};

const withCheckNotes = (e: Expression): Expression => {
  const printed = NOT_IN_WIKTIONARY[e.id];
  if (!printed) return e;
  const note = 'Not found on Wiktionary. The source prints only a romanised form; the Devanagari is the standard spelling written by the course and needs a reviewer.';
  return {
    ...e,
    sourceSpellings: [...new Set([...(e.sourceSpellings ?? []), ...printed])],
    notes: e.notes ? `${e.notes} ${note}` : note,
  };
};

export const nepaliExpressions: Expression[] = [
  ...greetings,
  ...basics,
  ...family,
  ...numbers,
  ...time,
  ...days,
  ...colours,
  ...body,
  ...animals,
  ...nature,
  ...food,
  ...places,
  ...describing,
  ...directions,
  ...verbs,
  ...grammarWords,
  ...sentences,
].map(withCheckNotes);
