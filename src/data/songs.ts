import type { Song } from '../types/content';
import { courseOfId, type CourseId } from './courses';

/**
 * Songs, and the meaning of short phrases from them.
 *
 * Rules:
 *  - Facts and translations come from the cited source. Where the source gives
 *    no translation, the course does not invent one: it explains only the words
 *    the course (or Wiktionary) already confirms, and says what is missing.
 *  - Only short phrases are quoted. Songs keep their copyright, so this page
 *    explains phrases and points learners to the songs; it never prints lyrics.
 *  - A song in a neighbouring language is labelled with that language.
 */

const W = 'wikt-ne';

export const songs: Song[] = [
  /* ------------------------------------------------------------------ */
  /* Garhwali course                                                     */
  /* ------------------------------------------------------------------ */
  {
    id: 'so-negi',
    title: 'Narendra Singh Negi',
    kind: 'singer',
    credits: 'Born 1949 in Pauri. Singer, composer and poet; Sangeet Natak Akademi Award, 2022.',
    about: [
      'One of the most prominent singers of Garhwali songs. He wrote and composed his first song in 1974, inspired by the hard work of his mother and the other women of his town, and is reported to have sung more than 1,000 songs.',
      'His songs are about love, sorrow, history, society, politics and the environment. He sings in the traditional styles of the region — Jagar, Mangal, Basanti, Khuder, Chhopati, Chaunphula and Jhumeila — and in Kumaoni and Jaunsari as well as Garhwali.',
      'A theme that runs through Garhwali songs is migration: people leaving the hills for work in the cities, and missing home.',
    ],
    phrases: [
      {
        native: 'रुमुक',
        romanization: 'rumuk',
        english: 'night / dusk',
        translation: 'course',
        words: [{ native: 'रुमुक', romanization: 'rumuk', english: 'night / dusk', expressionId: 't-rumuk' }],
        note: 'Rumuk is the title of one of his albums (2005). The course teaches रुमुक “dusk” from another source; the album page itself does not translate the title, so treat the link as likely, not confirmed.',
        sources: ['wp-negi', 'wikitravel'],
      },
    ],
    alsoKnown: [
      { title: 'Garhwali Geetmala', note: 'his first album, 1976, released in ten parts' },
      { title: 'Burans', note: 'the first album with its own title' },
      { title: 'Khud', note: '1995' },
      { title: 'Ghasyari', note: '2002' },
      { title: 'Chali Bhai Motor Chali', note: '2005' },
      { title: 'Utha Jaga Uttarakhand', note: '2017' },
      { title: 'Kui Ta Baat Holi', note: '2020' },
    ],
    sources: ['wp-negi', 'wp-music-uk'],
  },
  {
    id: 'so-jagar',
    title: 'Jagar',
    nativeTitle: 'जागर',
    englishTitle: 'the “waking” ritual',
    kind: 'song tradition',
    language: 'Garhwal and Kumaon (shared tradition)',
    about: [
      'Jagar is a ritual of the hills of Garhwal and Kumaon, usually held at night, in which local gods are “woken” and asked for help. Music is how the gods are called: a singer sings ballads of the gods and heroes of the region, with a chorus.',
      'It is played on drums and other percussion of the region: the hurka, the dhol, the damau and the thali. Today Jagar singing is also valued as an art form, and Garhwali and Kumaoni families in Delhi hold Jagars too.',
    ],
    phrases: [
      {
        native: 'जागर',
        romanization: 'jāgar',
        english: 'the Jagar ritual — the word comes from a root meaning “to wake”',
        translation: 'source',
        sources: ['wp-jagar'],
      },
      {
        native: 'जगरिया',
        romanization: 'jagariyā',
        english: 'the Jagar singer, who leads the ritual and calls the gods',
        translation: 'source',
        sources: ['wp-jagar'],
      },
      {
        native: 'ढोल, दमाऊ, थाली',
        romanization: 'ḍhol, damāū, thālī',
        english: 'dhol, damau and thali — percussion instruments played at a Jagar',
        translation: 'source',
        sources: ['wp-jagar'],
      },
    ],
    sources: ['wp-jagar'],
  },
  {
    id: 'so-bedu-pako',
    title: 'Bedu Pako Baro Masa',
    nativeTitle: 'बेडु पाको बारो मासा',
    englishTitle: 'Figs do ripen round the year',
    kind: 'folk song',
    language: 'Kumaoni (the neighbouring language of Kumaon) — not Garhwali',
    langCode: 'kfy',
    credits: 'Written by Brijendra Lal Shah; music by Mohan Upreti and B. M. Shah; first sung on stage in Nainital in 1952. Sung as a folk song in Kumaon even before.',
    about: [
      'Called the cultural anthem of Uttarakhand, and known all over the state, Garhwal included. It is the regimental song of the Kumaon Regiment of the Indian Army.',
      'A young wife, living with her in-laws, tells her husband Narayan that spring has come and she longs to visit her parents’ home. The refrain contrasts the fig (bedu), which ripens all year and is little valued, with the kaphal berry, which ripens only for a short season — something to look forward to.',
      'It is included here because Garhwali learners will hear it everywhere. The words are Kumaoni: compare them with Garhwali, but do not learn them as Garhwali.',
    ],
    phrases: [
      {
        native: 'बेडु पाको बारो मासा',
        romanization: 'beḍu pāko bāro māsā',
        english: 'Figs (bedu) do ripen round the year',
        translation: 'source',
        words: [{ native: 'बेडु', romanization: 'beḍu', english: 'fig (Punjab fig), a fruit available in every season' }],
        sources: ['wp-bedu-pako'],
      },
      {
        native: 'काफल पाको चैत',
        romanization: 'kāphala pāko caita',
        english: 'but the bayberry (kaphal) ripens only in the month of Chaitra (March/April)',
        translation: 'source',
        words: [
          { native: 'काफल', romanization: 'kāphal', english: 'kaphal, a wild red bayberry' },
          { native: 'चैत', romanization: 'cait', english: 'Chaitra, the month of March/April' },
        ],
        sources: ['wp-bedu-pako'],
      },
      {
        native: 'ओ नरण! … मेरी छैला',
        romanization: 'o naraṇa! … merī chailā',
        english: 'my dear Narayan! — Narayan is the husband the singer speaks to',
        translation: 'source',
        note: 'The source’s translation renders the refrain’s address as “my dear Narayan”; it does not translate छैला on its own.',
        sources: ['wp-bedu-pako'],
      },
    ],
    sources: ['wp-bedu-pako', 'wp-music-uk'],
  },

  /* ------------------------------------------------------------------ */
  /* Nepali course                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'ne-so-anthem',
    title: 'Sayaun Thunga Phulka',
    nativeTitle: 'सयौँ थुँगा फूलका',
    englishTitle: 'Hundreds of Flowers',
    kind: 'national anthem',
    credits: 'Words by Byakul Maila (Pradip Kumar Rai), music by Amber Gurung. Adopted on 3 August 2007, chosen from 1,272 entries.',
    about: [
      'The national anthem of Nepal. It praises the country’s sovereignty, unity, courage, natural beauty, peace, and its many peoples, languages and cultures. The opening image: the people of Nepal are many flowers strung into one garland.',
    ],
    phrases: [
      {
        native: 'सयौं थुँगा फूलका हामी, एउटै माला नेपाली',
        romanization: 'sayaű thűgā phūlkā hāmī, euṭai mālā nepālī',
        english: 'Woven from hundred flowers, we are garland Nepali',
        translation: 'source',
        words: [
          { native: 'सय', romanization: 'saya', english: 'hundred (सयौं: hundreds)' },
          { native: 'फूल', romanization: 'phūl', english: 'flower' },
          { native: '-का', romanization: '-kā', english: 'of (form of -को used with plurals)', expressionId: 'ne-gw-ko' },
          { native: 'हामी', romanization: 'hāmī', english: 'we', expressionId: 'ne-pr-hami' },
          { native: 'एउटै', romanization: 'euṭai', english: 'one and the same (emphatic form of एउटा “one”)' },
          { native: 'माला', romanization: 'mālā', english: 'garland' },
        ],
        note: 'थुँगा has no Wiktionary entry; the official English title, “Hundreds of Flowers”, takes सयौं थुँगा फूलका together.',
        sources: ['wp-ne-anthem', W],
      },
      {
        native: 'जय जय नेपाल',
        romanization: 'jaya jaya nepāla',
        english: 'victory to thee, Nepal!',
        translation: 'source',
        note: 'The last words of the anthem.',
        sources: ['wp-ne-anthem'],
      },
    ],
    sources: ['wp-ne-anthem'],
  },
  {
    id: 'ne-so-resham-firiri',
    title: 'Resham Firiri',
    nativeTitle: 'रेशम फिरिरि',
    englishTitle: 'Silk Firiri',
    kind: 'folk song',
    credits: 'A traditional song collected in the villages around Pokhara by Buddhi Pariyar; first recorded by Sunder Shrestha and Dwarika Lal Joshi (1969) and played on Radio Nepal.',
    about: [
      'One of the most widely known and performed songs in Nepal, and famous among trekkers. It is often played in the street on the sarangi, a violin-like Nepali instrument; recordings add the madal drum and the basuri flute.',
      'In 2018 it was performed by German and Nepali musicians together for the 50th anniversary of relations between Germany and Nepal.',
    ],
    phrases: [
      {
        native: 'रेशम फिरिरि',
        romanization: 'resham phiriri',
        english: 'Silk Firiri — the source translates रेशम “silk” and leaves फिरिरि as it is',
        translation: 'source',
        note: 'The song’s references also spell it रेशम फिरिरी. No source used by the course translates फिरिरि: ask a Nepali speaker what it brings to mind.',
        sources: ['wp-resham-firiri'],
      },
    ],
    sources: ['wp-resham-firiri'],
  },
  {
    id: 'ne-so-dohori',
    title: 'Dohori',
    nativeTitle: 'दोहोरी',
    englishTitle: 'back and forth',
    kind: 'genre',
    about: [
      'A sung contest between two teams, usually men on one side and women on the other. One team sings a question in a witty couplet; the other must answer straight away in rhyme, and so on until one side runs out of answers. In the past a dohori could last seven days and nights.',
      'It is sung to the repeating main phrase of a well-known folk song, and the couplets borrow from proverbs, food, plants, animals and local customs — which has shaped modern Nepali song lyrics too.',
    ],
    phrases: [
      {
        native: 'दोहोरी',
        romanization: 'dohorī',
        english: '“back and forth”: the exchange of sung couplets between the teams',
        translation: 'source',
        sources: ['wp-dohori'],
      },
      {
        romanization: 'bhāle dohorī · pothī dohorī',
        english: 'a dohori between two teams of men · between two teams of women',
        translation: 'source',
        note: 'The source gives these only in Roman letters.',
        sources: ['wp-dohori'],
      },
    ],
    sources: ['wp-dohori'],
  },
  {
    id: 'ne-so-tamang-selo',
    title: 'Tamang Selo',
    nativeTitle: 'तामाङ सेलो',
    kind: 'genre',
    credits: 'Hira Devi Waiba (1940–2011), called the pioneer of Nepali folk songs, recorded the first Tamang Selo.',
    about: [
      'Folk songs of the Tamang people, popular with Nepali speakers in Nepal, India and abroad. A Selo can be lively and catchy or slow and melodious, and tells of love, sorrow and everyday life. It is usually accompanied by the damphu and madal drums and the tungna.',
    ],
    phrases: [
      {
        native: 'चुरा त होइन अस्तुरा',
        romanization: 'churā ta hoina asturā',
        english: '… is not … : the title of the first recorded Tamang Selo',
        translation: 'course',
        words: [
          { native: 'त', romanization: 'ta', english: 'a particle with a slight contrasting force (“then”, “now”)' },
          { native: 'होइन', romanization: 'hoina', english: 'is not', expressionId: 'ne-q-hoina' },
        ],
        note: 'The source does not translate the title, and चुरा and अस्तुरा have no Wiktionary entry, so the course does not guess them. You already know होइन: ask a speaker for the rest — it makes a good conversation.',
        sources: ['wp-tamang-selo', W],
      },
    ],
    sources: ['wp-tamang-selo'],
  },
  {
    id: 'ne-so-narayan-gopal',
    title: 'Narayan Gopal',
    nativeTitle: 'नारायण गोपाल',
    kind: 'singer',
    credits: '1939–1990, born in Kathmandu.',
    about: [
      'One of Nepal’s great cultural icons, a singer of modern songs (adhunik geet) about love, loss, hope and the country. His death anniversary is still marked every year.',
    ],
    phrases: [
      {
        native: 'स्वर सम्राट',
        romanization: 'svar samrāṭ',
        english: 'Emperor of Voice — what Nepalis call him',
        translation: 'source',
        sources: ['wp-narayan-gopal'],
      },
      {
        romanization: 'Euta Manchhe Ko',
        english: 'one of his hits; word by word, “of one person”',
        translation: 'course',
        words: [
          { native: 'एउटा', romanization: 'euṭā', english: 'one' },
          { native: 'मान्छे', romanization: 'mānchhe', english: 'person' },
          { native: 'को', romanization: '-ko', english: 'of, ’s', expressionId: 'ne-gw-ko' },
        ],
        note: 'The source gives the title only in Roman letters and does not translate it; the word-by-word reading is the course’s, from Wiktionary.',
        sources: ['wp-narayan-gopal', W],
      },
      {
        romanization: 'Yeti Dherai Maya Dii',
        english: 'another hit; its words include “much” (dherai) and “love” (maya)',
        translation: 'course',
        words: [
          { native: 'धेरै', romanization: 'dherai', english: 'much, very', expressionId: 'ne-adj-dherai' },
          { native: 'माया', romanization: 'māyā', english: 'love, affection' },
        ],
        note: 'Only the words Wiktionary confirms are explained; the source does not translate the title.',
        sources: ['wp-narayan-gopal', W],
      },
    ],
    sources: ['wp-narayan-gopal'],
  },
];

export function songsFor(course: CourseId): Song[] {
  return songs.filter((s) => courseOfId(s.id) === course);
}

export const songById: Record<string, Song> = Object.fromEntries(songs.map((s) => [s.id, s]));
