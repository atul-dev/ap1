import type { ReactNode } from 'react';
import { courses, courseOfId } from '../../data/courses';
import { languageName } from '../../services/speech';
import { cx } from '../common/helpers';
import { useSpeech } from './SpeechContext';

/**
 * Reads an expression's Devanagari aloud with the device's computer voice.
 * Always labelled as a computer voice, and as approximate when the device has
 * no voice for the language itself. Renders nothing when there is nothing to
 * read or no usable voice, unless `explain` asks for a short reason instead.
 */
export function SpeakButton({
  expressionId,
  text,
  size = 'md',
  explain = false,
  fallback = null,
}: {
  expressionId: string;
  /** Devanagari to read. Romanised text is never fed to a voice. */
  text: string | null;
  size?: 'sm' | 'md' | 'lg';
  explain?: boolean;
  /** Shown instead when the computer voice cannot be used. */
  fallback?: ReactNode;
}) {
  const { supported, enabled, ready, matchFor, speak, stop, speaking } = useSpeech();
  const course = courses[courseOfId(expressionId)];
  if (!enabled) return <>{fallback}</>;
  const match = supported && ready ? matchFor(course.id) : null;
  const dims = size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  if (!text || !match) {
    if (!explain || !ready) return <>{fallback}</>;
    const why = !text
      ? 'No Devanagari spelling to read aloud.'
      : !supported
        ? 'This browser has no computer voice.'
        : `No ${course.name}, Hindi or Nepali computer voice on this device.`;
    return <span className="text-xs text-stone-500" data-testid="speech-unavailable">{why}</span>;
  }

  const active = speaking === text;
  const voiceLang = languageName(match.lang);
  const label = match.exact
    ? `Computer voice: ${course.name} (${match.voice.name}). Synthetic speech — a native speaker may sound different.`
    : `Approximate computer voice: this device has no ${course.name} voice, so a ${voiceLang} voice reads the Devanagari. Some ${course.name} sounds will be wrong.`;

  return (
    <span className="inline-flex flex-col items-center gap-0.5">
      <button
        type="button"
        onClick={() => (active ? stop() : void speak(text, course.id))}
        className={cx(
          'inline-flex shrink-0 items-center justify-center rounded-full ring-2 transition',
          active ? 'bg-marigold-400 text-white ring-marigold-400' : 'bg-white text-sky-800 ring-sky-300 hover:bg-sky-50',
          dims,
        )}
        aria-label={active ? 'Stop computer voice' : match.exact ? `Hear it: computer voice (${course.name})` : `Hear it: approximate computer voice (${voiceLang})`}
        aria-pressed={active}
        title={label}
        data-testid="speak-button"
        data-exact={match.exact ? 'true' : 'false'}
      >
        <WaveIcon />
      </button>
      {size !== 'sm' && (
        <span className={cx('text-[10px] font-semibold uppercase tracking-wide', match.exact ? 'text-sky-800' : 'text-amber-800')}>
          {match.exact ? 'computer voice' : `approx. · ${voiceLang}`}
        </span>
      )}
    </span>
  );
}

function WaveIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
      <path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 10v4" />
    </svg>
  );
}
