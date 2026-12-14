/**
 * Prints every distinct Devanagari word used in the Nepali course, one per
 * line, tab-separated with the ids that use it. Input for
 * scripts/check-nepali-words.py, which looks each one up on Wiktionary.
 */
import { courseOfId } from '../src/data/courses';
import { expressions } from '../src/data/vocabulary';

const uses = new Map<string, string[]>();
for (const e of expressions) {
  if (courseOfId(e.id) !== 'nepali' || !e.native) continue;
  const words = e.native
    .replace(/[।?,!…]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => /[ऀ-ॿ]/.test(w));
  for (const w of words) uses.set(w, [...(uses.get(w) ?? []), e.id]);
}
for (const [w, ids] of [...uses].sort()) console.log(`${w}\t${ids.join(',')}`);
