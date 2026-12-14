import { useRef, useState } from 'react';
import { cx } from '../common/helpers';
import { useAudio } from './AudioContext';
import { SpeakButton } from './SpeakButton';

/**
 * The pronunciation control for an expression: a native-speaker recording
 * when one exists, otherwise the clearly labelled computer voice, otherwise
 * the "audio not yet available" marker.
 */
export function Pronounce({ expressionId, text, size = 'md' }: { expressionId: string; text: string | null; size?: 'sm' | 'md' | 'lg' }) {
  const { get } = useAudio();
  if (get(expressionId)) return <AudioButton expressionId={expressionId} size={size} />;
  return <SpeakButton expressionId={expressionId} text={text} size={size} fallback={<AudioButton expressionId={expressionId} size={size} />} />;
}

/**
 * Plays an authentic recording if one exists. Otherwise it says so plainly.
 * Recordings and the computer voice are never mixed up: this button is only
 * ever a real recording.
 */
export function AudioButton({ expressionId, size = 'md' }: { expressionId: string; size?: 'sm' | 'md' | 'lg' }) {
  const { get, url } = useAudio();
  const rec = get(expressionId);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const dims = size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  if (!rec) {
    return (
      <span
        className={cx(
          'inline-flex shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-400 ring-1 ring-stone-200',
          dims,
        )}
        title="No native-speaker recording yet"
        aria-label="No native-speaker recording yet"
        role="img"
      >
        <SpeakerIcon muted />
      </span>
    );
  }

  const play = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(url(rec));
      audioRef.current.onended = () => setPlaying(false);
      audioRef.current.onerror = () => {
        setPlaying(false);
        setError(true);
      };
    }
    audioRef.current.currentTime = 0;
    setPlaying(true);
    audioRef.current.play().catch(() => {
      setPlaying(false);
      setError(true);
    });
  };

  return (
    <button
      type="button"
      onClick={play}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full text-white shadow-sm transition',
        error ? 'bg-buransh-400' : playing ? 'bg-marigold-400' : 'bg-pine-600 hover:bg-pine-700',
        dims,
      )}
      aria-label={error ? 'Recording could not be played' : `Play recording by ${rec.speaker}`}
      title={`${rec.speaker}${rec.region ? `, ${rec.region}` : ''} · ${rec.license}${rec.verified ? '' : ' · recording not yet cross-checked'}`}
    >
      <SpeakerIcon />
    </button>
  );
}

function SpeakerIcon({ muted }: { muted?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
      {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
    </svg>
  );
}
