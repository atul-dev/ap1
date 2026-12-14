import type { GrammarTopic } from '../../types/content';

/**
 * Nepali grammar notes. Tables are copied from Wikipedia's "Nepali grammar"
 * article (itself based on Riccardi 2003 and Hutt & Subedi), in the course's
 * romanisation. Examples link to course items.
 */
const G = 'wp-ne-grammar';

export const nepaliGrammar: GrammarTopic[] = [
  {
    id: 'ne-gr-sounds',
    title: 'Sounds, script and the course romanisation',
    summary:
      'Nepali is written in Devanagari with a standard spelling. The course also shows every word in Roman letters, with marks for sounds English does not have.',
    confidence: 'high',
    sources: ['wp-ne', 'voy-ne'],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'Marks used in the course romanisation',
          headers: ['Symbol', 'Sound', 'Example'],
          rows: [
            ['a', 'short, like the u in "fun" (or the a in "all")', 'ma (I), ghar (house)'],
            ['ā ī ū', 'long vowels: "aa" as in father, "ee", "oo"', 'āmā (mother), pānī (water)'],
            ['ã ĩ ũ ẽ (tilde)', 'nasal vowel: let air out through the nose', 'kahā̃ (where), tapāī̃ (you)'],
            ['ch / chh', 'च is close to "ts", छ to "ts" with a puff of air', 'chiyā (tea), chha (is)'],
            ['j / jh', 'ज is close to "dz"; jh is breathy', 'jānu (to go), jholā (bag)'],
            ['ṭ ṭh ḍ ḍh ṇ', 'tongue tip touches just behind the gum ridge, a little curled back', 'ṭhūlo (big), āṭh (eight)'],
            ['t th d dh', 'dental: tongue touches the back of the upper teeth', 'tīn (three), dāl (lentils)'],
            ['kh gh chh jh ṭh ḍh th dh ph bh', 'aspirated or breathy: a puff of air or a breathy release', 'khānā (food), bhāt (rice)'],
            ['ś ṣ', 'both usually said like "s" (sometimes "sh")', 'śanibār (Saturday)'],
            ['v / w', 'व: between English v and w; often "b" in speech', 'parivār (family)'],
          ],
        },
      },
      {
        type: 'text',
        text: 'Wikivoyage notes that च is pronounced "ts" as in cats and ज "dz" as in dads; Wikipedia’s phonology describes the same affricates. Many learners write chh for छ and ch for च, as this course does.',
      },
      {
        type: 'tip',
        text: 'The short "a" at the end of a word is usually not pronounced: नाम is nām, not nāma. It IS pronounced at the end of most verb forms (छ chha, हुन्छ hunchha) and after a consonant cluster (अन्त anta). Where a final consonant is silent-vowelled in verb endings, Devanagari marks it with ् (halanta): छन् chhan.',
      },
      {
        type: 'caution',
        text: 'The computer voice reads the Devanagari. A Nepali voice handles these rules well; if your device falls back to a Hindi voice it will often keep or drop vowels the Hindi way.',
      },
    ],
  },
  {
    id: 'ne-gr-word-order',
    title: 'Word order: the verb comes last',
    summary: 'Nepali normally puts the subject first and the verb last (subject – object – verb), with postpositions after nouns.',
    confidence: 'high',
    sources: ['wp-ne', G],
    blocks: [
      {
        type: 'text',
        text: 'Wikipedia describes Nepali word order as relatively free, but the dominant pattern is SOV. "I have done the work" is literally "I work done am".',
      },
      {
        type: 'breakdown',
        expressionId: 'ne-s-i-have-done-work',
        parts: [
          { form: 'maile', gloss: 'I (doer: ma + le)' },
          { form: 'kām', gloss: 'work' },
          { form: 'gareko', gloss: 'done' },
          { form: 'chhu', gloss: 'am (= have)' },
        ],
      },
      { type: 'examples', ids: ['ne-p-your-name', 'ne-s-how-much', 'ne-s-where-bus-go'] },
      {
        type: 'tip',
        text: 'Questions keep the same order: put the question word where the answer would go. "Your name what is?" — tapāī̃ko nām ke ho?',
      },
    ],
  },
  {
    id: 'ne-gr-pronouns',
    title: 'Pronouns and the ladder of respect',
    summary: 'Nepali has three grades of "you" and of "he/she" — low, middle and high — and the verb changes with them.',
    confidence: 'high',
    sources: [G, 'wikt-ne'],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'Personal pronouns (Wikipedia, Nepali grammar)',
          headers: ['Grade', 'You', 'He / she (near)', 'He / she (far)'],
          rows: [
            ['Low', 'तँ tã', 'यो yo', 'त्यो tyo / ऊ ū'],
            ['Middle', 'तिमी timī', 'यिनी yinī', 'तिनी tinī / उनी unī'],
            ['High', 'तपाईं tapāī̃', 'यहाँ yahā̃', 'वहाँ wahā̃'],
          ],
        },
      },
      {
        type: 'text',
        text: '"I" is म ma and "we" is हामी hāmī. Pronouns do not show gender: unī can be he or she.',
      },
      { type: 'examples', ids: ['ne-pr-ma', 'ne-pr-hami', 'ne-pr-timi', 'ne-pr-tapain', 'ne-pr-wahan'] },
      {
        type: 'tip',
        text: 'As a learner, use tapāī̃ with every adult. Using timī with a stranger sounds over-familiar; tã sounds rude.',
      },
      {
        type: 'text',
        text: 'Before a postposition, yo, tyo and ū change to yas, tyas and us: yasko — of this; usko — his/her.',
      },
    ],
  },
  {
    id: 'ne-gr-to-be',
    title: 'Two (really three) verbs for "to be": ho and chha',
    summary: 'Nepali uses ho to say what something IS (definition) and chha to describe it or say it exists. A third form, hunchha, is for habits and the future.',
    confidence: 'high',
    sources: [G],
    blocks: [
      {
        type: 'text',
        text: 'Wikipedia: the ho-conjugation "is used to define things" (its complement is usually a noun); the chha-conjugation "is used to describe things" (an adjective or a place); the hunchha-conjugation is for regular occurrences, future events, and "to become".',
      },
      {
        type: 'table',
        table: {
          caption: 'Present tense of हुनु (to be)',
          headers: ['Subject', 'ho (defining)', 'chha (describing)', 'hunchha (habitual)'],
          rows: [
            ['म ma (I)', 'हुँ hũ', 'छु chhu', 'हुन्छु hunchhu'],
            ['हामी hāmī (we)', 'हौँ haũ', 'छौँ chhaũ', 'हुन्छौँ hunchhaũ'],
            ['तँ tã (you, low)', 'होस् hos', 'छस् chhas', 'हुन्छस् hunchhas'],
            ['तिमी timī (you, middle)', 'हौ hau', 'छौ chhau', 'हुन्छौ hunchhau'],
            ['तपाईं tapāī̃ (you, high)', 'हुनुहुन्छ hunuhunchha', 'हुनुहुन्छ hunuhunchha', 'हुनुहुन्छ hunuhunchha'],
            ['ऊ ū (he/she, low)', 'हो ho', 'छ chha', 'हुन्छ hunchha'],
            ['उनी unī (he, middle)', 'हुन् hun', 'छन् chhan', 'हुन्छन् hunchhan'],
            ['उनी unī (she, middle)', 'हुन् hun', 'छिन् chhin', 'हुन्छिन् hunchhin'],
          ],
        },
      },
      { type: 'examples', title: 'ho: saying what something is', ids: ['ne-p-my-name', 'ne-p-this-is', 'ne-p-your-name'] },
      { type: 'examples', title: 'chha: describing, or saying something exists', ids: ['ne-s-tasty', 'ne-p-fine-thanks', 'ne-s-not-well'] },
      {
        type: 'tip',
        text: 'Quick test: if the answer is a NAME or a THING, use ho. If it is a quality, a feeling, a place, or "there is", use chha.',
      },
    ],
  },
  {
    id: 'ne-gr-negation',
    title: 'Saying "not"',
    summary: 'ho becomes hoina, chha becomes chhaina; other verbs take a negative ending, and adjectives can take na-.',
    confidence: 'high',
    sources: [G, 'wikt-ne', 'voy-ne'],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'Negative of "to be" (third person, low grade)',
          headers: ['Positive', 'Negative', 'Meaning'],
          rows: [
            ['हो ho', 'होइन hoina', 'it is / it is not (definition)'],
            ['छ chha', 'छैन chhaina', 'there is / there isn’t; it is / isn’t (description)'],
          ],
        },
      },
      { type: 'examples', ids: ['ne-q-hoina', 'ne-s-not-well', 'ne-s-dont-want', 'ne-s-cant-afford'] },
      {
        type: 'text',
        text: 'The prefix na- makes many words negative: rāmro (good) → narāmro (bad). In verbs the negative is built into the ending: chāhinchha (is needed) → chāhĩdaina (is not needed).',
      },
    ],
  },
  {
    id: 'ne-gr-postpositions',
    title: 'Postpositions: -ko, -lāī, -le, -mā, -bāṭa, -sãga',
    summary: 'Where English uses prepositions before a noun, Nepali adds small words after it.',
    confidence: 'high',
    sources: [G],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'The main postpositions (Wikipedia, Nepali grammar)',
          headers: ['Postposition', 'Meaning', 'Example'],
          rows: [
            ['-ko (-kī, -kā)', 'of, ’s', 'tapāī̃ko nām — your name'],
            ['-lāī', 'to, for; marks a definite object', 'malāī — to me'],
            ['-le', 'by (the doer of a past transitive verb); with (a tool)', 'maile — I (did)'],
            ['-mā', 'in, at, on', 'naksāmā — on the map'],
            ['-bāṭa, -dekhi', 'from', 'kahā̃bāṭa — from where'],
            ['-sãga, -sita', 'with', 'sāthīsãga — with a friend'],
            ['bhandā', 'than', 'ma bhandā — than me'],
          ],
        },
      },
      { type: 'examples', ids: ['ne-gw-ko', 'ne-gw-lai', 'ne-gw-le', 'ne-gw-ma', 'ne-gw-bata', 'ne-gw-sanga'] },
      {
        type: 'tip',
        text: 'malāī (to me) starts many everyday sentences: malāī … chāhiyo (I need …), malāī sañcho chhaina (I am not well), malāī … dinus (please give me …).',
      },
    ],
  },
  {
    id: 'ne-gr-verbs',
    title: 'Verbs: present, past and future',
    summary: 'Verbs are listed by their -nu form. Endings change with tense, person and respect.',
    confidence: 'high',
    sources: [G],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'गर्नु garnu (to do) — Wikipedia, Nepali grammar',
          headers: ['Subject', 'Present / future', 'Simple past', 'Probable future'],
          rows: [
            ['म ma', 'गर्छु garchhu', 'गरेँ garẽ', 'गरुँला garũlā'],
            ['हामी hāmī', 'गर्छौँ garchhaũ', 'गर्‍यौँ garyaũ', 'गरौँला garaũlā'],
            ['तिमी timī', 'गर्छौ garchhau', 'गर्‍यौ garyau', 'गरौला garaulā'],
            ['तपाईं tapāī̃', 'गर्नुहुन्छ garnuhunchha', 'गर्नुभयो garnubhayo', 'गर्नुहोला garnuholā'],
            ['ऊ ū', 'गर्छ garchha', 'गर्‍यो garyo', 'गर्ला garlā'],
            ['उनीहरू unīharū (they)', 'गर्छन् garchhan', 'गरे gare', 'गर्लान् garlān'],
          ],
        },
      },
      {
        type: 'text',
        text: 'The simple present doubles as a future: garchhu — I do / I will do. The polite command is stem + -nuhos: garnuhos — please do; in speech often -nus.',
      },
      { type: 'examples', ids: ['ne-s-ill-take-it', 'ne-s-where-bus-go', 'ne-c-maaf-garnuhos', 'ne-s-help-me'] },
      {
        type: 'caution',
        text: 'Wikipedia warns that learners overuse the participles gareko (did) and garne (will do) as finite verbs, which sounds stilted. Learn the conjugated forms.',
      },
    ],
  },
  {
    id: 'ne-gr-perfect-obligation',
    title: '"Have done", "have to", "in order to"',
    summary: 'Three patterns built on the verb: -eko + chhu (have done), -nu + parchha (have to), and -na (in order to).',
    confidence: 'high',
    sources: [G],
    blocks: [
      { type: 'examples', title: 'Perfect: -eko + chha', ids: ['ne-s-i-have-done-work'] },
      { type: 'examples', title: 'Obligation: -nu + parchha', ids: ['ne-s-i-have-to-work'] },
      { type: 'examples', title: 'Purpose: -na', ids: ['ne-s-went-to-rams'] },
      {
        type: 'text',
        text: 'With "have to", the doer takes -le if the verb is transitive (maile kām garnuparchha) and -lāī otherwise (malāī jānuparchha — I have to go).',
      },
    ],
  },
  {
    id: 'ne-gr-adjectives',
    title: 'Describing words and plurals',
    summary: 'Adjectives ending in -o can change to -ī (feminine) and -ā (plural); the plural suffix -harū is optional.',
    confidence: 'high',
    sources: [G],
    blocks: [
      {
        type: 'table',
        table: {
          caption: 'sāno (small) with different nouns',
          headers: ['Form', 'Example', 'Meaning'],
          rows: [
            ['-o', 'सानो किताब sāno kitāb', 'a small book'],
            ['-ī (feminine)', 'सानी केटी sānī keṭī', 'a small girl'],
            ['-ā (plural)', 'साना कलमहरू sānā kalamharū', 'small pens'],
          ],
        },
      },
      {
        type: 'text',
        text: 'Wikipedia notes that gender agreement in Nepali is weak: it is mostly limited to female people and animals, and is often skipped in speech. Adjectives not ending in -o (garīb poor, saphā clean, nayā̃ new) never change.',
      },
      { type: 'examples', ids: ['ne-ph-small-book', 'ne-ph-small-girl', 'ne-adj-thulo', 'ne-adj-naya'] },
      {
        type: 'tip',
        text: 'Plural -harū is not required when the number is clear: dui kitāb — two books. It can also mean "and the like".',
      },
    ],
  },
];
