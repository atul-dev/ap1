/**
 * Computer voice (text-to-speech) through the browser's Web Speech API.
 *
 * Nothing is downloaded and no code is added: the browser or the operating
 * system supplies the voices. Which voices exist depends on the device, so
 * the app picks the best one available for each course and says plainly how
 * good the match is:
 *
 *  - exact:       a voice for the language itself (e.g. a Nepali voice for Nepali)
 *  - approximate: a voice for a related language that reads the same script
 *                 (e.g. a Hindi voice reading Garhwali Devanagari). Some sounds
 *                 will be wrong, and the UI says so.
 *
 * Some browsers offer "network" voices that send the text to a speech server.
 * The only text ever spoken is course content (never anything the learner
 * typed), and local voices are preferred when both exist.
 */

export interface VoiceMatch {
  voice: SpeechSynthesisVoice;
  /** The voice speaks the course language itself, not a stand-in. */
  exact: boolean;
  /** Primary language subtag of the voice, e.g. "ne" or "hi". */
  lang: string;
}

const primary = (tag: string) => tag.toLowerCase().replace('_', '-').split('-')[0];

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
}

/**
 * Picks a voice for a list of BCP 47 tags in order of preference. A voice
 * counts as exact only when its language is `ownLang`, the course language
 * itself (Garhwali has no voice anywhere, so its matches are never exact). Within a language, a voice whose full tag
 * matches beats a primary-subtag match, and an on-device voice beats a
 * network one.
 */
export function pickVoice(
  voices: readonly SpeechSynthesisVoice[],
  langs: readonly string[],
  ownLang: string,
): VoiceMatch | null {
  const target = primary(ownLang);
  for (const tag of langs) {
    const want = tag.toLowerCase().replace('_', '-');
    const wantPrimary = primary(tag);
    const candidates = voices.filter((v) => typeof v.lang === 'string' && primary(v.lang) === wantPrimary);
    if (!candidates.length) continue;
    const score = (v: SpeechSynthesisVoice) =>
      (v.lang.toLowerCase().replace('_', '-') === want ? 2 : 0) + (v.localService ? 1 : 0);
    const best = [...candidates].sort((a, b) => score(b) - score(a))[0];
    return { voice: best, exact: wantPrimary === target, lang: wantPrimary };
  }
  return null;
}

/** Speech rate accepted by the app (Settings clamps to the same range). */
export const MIN_RATE = 0.5;
export const MAX_RATE = 1.2;

/**
 * Speaks `text` with `match`. Cancels anything already speaking. Returns the
 * utterance so callers can attach end/error handlers.
 */
export function speak(text: string, match: VoiceMatch, rate: number): SpeechSynthesisUtterance | null {
  if (!speechSupported() || !text.trim()) return null;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = match.voice;
  u.lang = match.voice.lang;
  u.rate = Math.min(MAX_RATE, Math.max(MIN_RATE, rate));
  synth.speak(u);
  return u;
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
}

const LANG_NAMES: Record<string, string> = { ne: 'Nepali', hi: 'Hindi', mr: 'Marathi', en: 'English' };
export const languageName = (primaryTag: string) => LANG_NAMES[primaryTag] ?? primaryTag;
