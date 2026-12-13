import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  STORAGE_KEY,
  hydrate,
  parseBackup,
  initialState,
  recordAssessmentResult,
  recordLessonResult,
  recordReviewResult,
  type AnswerRecord,
  type ProgressState,
  type Settings,
} from '../services/progress';

interface ResultSummary {
  passed: boolean;
  xpGained: number;
  newBadges: string[];
}

interface ProgressApi {
  state: ProgressState;
  completeLesson: (lessonId: string, score: number, answers: AnswerRecord[]) => ResultSummary;
  completeAssessment: (levelId: string, score: number, answers: AnswerRecord[]) => ResultSummary;
  completeReview: (answers: AnswerRecord[]) => { xpGained: number; newBadges: string[] };
  updateSettings: (patch: Partial<Settings>) => void;
  reset: () => void;
  exportData: () => string;
  importData: (json: string) => boolean;
  storageAvailable: boolean;
}

const ProgressContext = createContext<ProgressApi | null>(null);

function load(): { state: ProgressState; ok: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return { state: hydrate(raw ? JSON.parse(raw) : null), ok: true };
  } catch {
    return { state: initialState(), ok: false };
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [{ state, ok }, setAll] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* Private mode or full storage: progress lives for this session only. */
    }
  }, [state]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        setAll({ state: hydrate(JSON.parse(e.newValue)), ok: true });
      } catch {
        /* Ignore a malformed value written by another tab or extension. */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setState = useCallback((next: ProgressState) => setAll((prev) => ({ ...prev, state: next })), []);

  const completeLesson = useCallback(
    (lessonId: string, score: number, answers: AnswerRecord[]) => {
      const r = recordLessonResult(state, lessonId, score, answers, Date.now());
      setState(r.state);
      return { passed: r.passed, xpGained: r.xpGained, newBadges: r.newBadges };
    },
    [state, setState],
  );

  const completeAssessment = useCallback(
    (levelId: string, score: number, answers: AnswerRecord[]) => {
      const r = recordAssessmentResult(state, levelId, score, answers, Date.now());
      setState(r.state);
      return { passed: r.passed, xpGained: r.xpGained, newBadges: r.newBadges };
    },
    [state, setState],
  );

  const completeReview = useCallback(
    (answers: AnswerRecord[]) => {
      const r = recordReviewResult(state, answers, Date.now());
      setState(r.state);
      return { xpGained: r.xpGained, newBadges: r.newBadges };
    },
    [state, setState],
  );

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => setAll((prev) => ({ ...prev, state: { ...prev.state, settings: { ...prev.state.settings, ...patch } } })),
    [],
  );

  const reset = useCallback(() => setState(initialState()), [setState]);
  const exportData = useCallback(() => JSON.stringify(state, null, 2), [state]);
  const importData = useCallback(
    (json: string) => {
      const next = parseBackup(json);
      if (next) setState(next);
      return next !== null;
    },
    [setState],
  );

  const api = useMemo<ProgressApi>(
    () => ({ state, completeLesson, completeAssessment, completeReview, updateSettings, reset, exportData, importData, storageAvailable: ok }),
    [state, completeLesson, completeAssessment, completeReview, updateSettings, reset, exportData, importData, ok],
  );

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
