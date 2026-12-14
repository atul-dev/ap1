import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { courses, type CourseId } from '../../data/courses';
import { useProgress } from '../../progress/ProgressContext';
import { pickVoice, speak as speakText, speechSupported, stopSpeaking, type VoiceMatch } from '../../services/speech';

interface SpeechApi {
  supported: boolean;
  /** The learner has the computer voice switched on in Settings. */
  enabled: boolean;
  /** Voices have been listed (browsers load them asynchronously). */
  ready: boolean;
  matchFor: (course: CourseId) => VoiceMatch | null;
  /** Speaks text for a course. Resolves when speech ends (or fails). */
  speak: (text: string, course: CourseId) => Promise<void>;
  stop: () => void;
  /** Text currently being spoken, if any. */
  speaking: string | null;
}

const SpeechCtx = createContext<SpeechApi | null>(null);

export function SpeechProvider({ children }: { children: ReactNode }) {
  const { state } = useProgress();
  const supported = speechSupported();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [ready, setReady] = useState(false);
  const [speaking, setSpeaking] = useState<string | null>(null);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const load = () => {
      setVoices(synth.getVoices());
      setReady(true);
    };
    load();
    synth.addEventListener?.('voiceschanged', load);
    // Some browsers never fire voiceschanged when there are no voices.
    const t = window.setTimeout(() => setReady(true), 1500);
    return () => {
      synth.removeEventListener?.('voiceschanged', load);
      window.clearTimeout(t);
      synth.cancel();
    };
  }, [supported]);

  const rate = state.settings.speechRate;
  const matchFor = useCallback((course: CourseId) => pickVoice(voices, courses[course].speechLangs, courses[course].langCode), [voices]);

  const speak = useCallback(
    (text: string, course: CourseId) =>
      new Promise<void>((resolve) => {
        const match = matchFor(course);
        if (!match) return resolve();
        const u = speakText(text, match, rate);
        if (!u) return resolve();
        setSpeaking(text);
        const done = () => {
          setSpeaking((cur) => (cur === text ? null : cur));
          resolve();
        };
        u.onend = done;
        u.onerror = done;
      }),
    [matchFor, rate],
  );

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(null);
  }, []);

  const api = useMemo<SpeechApi>(
    () => ({ supported, enabled: state.settings.speech, ready, matchFor, speak, stop, speaking }),
    [supported, state.settings.speech, ready, matchFor, speak, stop, speaking],
  );

  return <SpeechCtx.Provider value={api}>{children}</SpeechCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSpeech(): SpeechApi {
  const ctx = useContext(SpeechCtx);
  if (!ctx) throw new Error('useSpeech must be used inside SpeechProvider');
  return ctx;
}
