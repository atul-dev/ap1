import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AudioManifest, AudioRecording } from '../../types/content';
import { safeAudioPath } from '../../utils/safeUrl';

/**
 * Loads public/audio/manifest.json. Adding a recording to the course is a data
 * change only: drop the file into public/audio/ and add an entry to the manifest.
 */
interface AudioApi {
  loaded: boolean;
  recordings: AudioRecording[];
  audioIds: Set<string>;
  get: (expressionId: string) => AudioRecording | undefined;
  url: (rec: AudioRecording) => string;
}

const AudioCtx = createContext<AudioApi | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [recordings, setRecordings] = useState<AudioRecording[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}audio/manifest.json`)
      .then((r) => (r.ok ? r.json() : { version: 1, recordings: [] }))
      .then((m: AudioManifest) => {
        if (cancelled) return;
        // The manifest is data: keep only well-formed entries with a safe, same-origin file path.
        const valid = (Array.isArray(m?.recordings) ? m.recordings : []).filter(
          (r): r is AudioRecording =>
            !!r && typeof r === 'object' && typeof r.expressionId === 'string' && safeAudioPath(r.file) !== null &&
            typeof r.speaker === 'string' && typeof r.license === 'string',
        );
        setRecordings(valid.map((r) => ({ ...r, verified: r.verified === true })));
      })
      .catch(() => undefined)
      .finally(() => !cancelled && setLoaded(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const api = useMemo<AudioApi>(() => {
    const byId = new Map(recordings.map((r) => [r.expressionId, r]));
    return {
      loaded,
      recordings,
      // Only recordings a second speaker has checked are used in listening exercises.
      audioIds: new Set(recordings.filter((r) => r.verified).map((r) => r.expressionId)),
      get: (id) => byId.get(id),
      url: (rec) => `${import.meta.env.BASE_URL}${rec.file}`,
    };
  }, [recordings, loaded]);

  return <AudioCtx.Provider value={api}>{children}</AudioCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudio(): AudioApi {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
