/**
 * URL helpers. Content is bundled at build time, but links and media paths are
 * still checked so that a bad data entry can never produce a `javascript:` or
 * `data:` link, a mixed-content request, or a path outside the audio folder.
 */

/** Returns the URL if it is an absolute https URL, otherwise null. */
export function safeExternalUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && !u.username && !u.password ? u.href : null;
  } catch {
    return null;
  }
}

const AUDIO_PATH = /^audio\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:mp3|m4a|ogg|opus|wav)$/;

/** A same-origin audio path such as "audio/greetings/g-namaskar.mp3", or null. */
export function safeAudioPath(file: unknown): string | null {
  return typeof file === 'string' && AUDIO_PATH.test(file) ? file : null;
}
