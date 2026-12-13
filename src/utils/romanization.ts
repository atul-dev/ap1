/**
 * The course romanisation uses a few diacritics (ā ī ū ṭ ḍ ṇ ḷ ṛ ṁ ñ ṅ).
 * Learners can switch to a "simple" display that replaces them with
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
};

export type RomanMode = 'diacritics' | 'simple';

export function toSimpleRoman(text: string): string {
  return text.normalize('NFC').replace(/[āĀīĪūŪṭḍṇḷṛṁñṅṬḌ]/g, (c) => SIMPLE_MAP[c] ?? c);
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
