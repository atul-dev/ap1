/**
 * The course romanisation uses a few diacritics (ā ī ū ṭ ḍ ṇ ḷ ṛ ṁ ñ ṅ, and for
 * Nepali ś ṣ and a tilde for nasal vowels). Learners can switch to a "simple" display that replaces them with
 * plain ASCII spellings commonly used when Garhwali is typed online.
 */
const SIMPLE_MAP: Record<string, string> = {
  ā: 'aa',
  Ā: 'Aa',
  ī: 'ee',
  Ī: 'Ee',
  ū: 'oo',
  Ū: 'Oo',
  ṭ: 't',
  ḍ: 'd',
  ṇ: 'n',
  ḷ: 'l',
  ṛ: 'r',
  ṁ: 'n',
  ñ: 'n',
  ṅ: 'n',
  Ṭ: 'T',
  Ḍ: 'D',
  // Nepali romanisation: sibilants and tilde-marked nasal vowels.
  ś: 'sh',
  Ś: 'Sh',
  ṣ: 'sh',
  ã: 'an',
  ĩ: 'in',
  ũ: 'un',
  ẽ: 'en',
  '\u0303': 'n',
};

export type RomanMode = 'diacritics' | 'simple';

// Every key is a single code point (the tilde is the bare combining mark), so
// iterating code points finds them all, including a tilde left over after NFC.
export function toSimpleRoman(text: string): string {
  return Array.from(text.normalize('NFC'), (c) => SIMPLE_MAP[c] ?? c).join('');
}

export function displayRoman(text: string, mode: RomanMode): string {
  return mode === 'simple' ? toSimpleRoman(text) : text;
}

/** Split a sentence into word tiles, dropping sentence punctuation. */
export function tokenize(text: string): string[] {
  return text
    .replace(/[.?!,]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}
