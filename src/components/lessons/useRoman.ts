import { useProgress } from '../../progress/ProgressContext';
import { displayRoman } from '../../utils/romanization';

/** Formats romanised text according to the learner's romanisation setting. */
export function useRoman() {
  const { state } = useProgress();
  return (text: string) => displayRoman(text, state.settings.romanization);
}
