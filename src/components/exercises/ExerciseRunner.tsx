import { useCallback, useEffect, useMemo, useState } from 'react';
import { expressionById } from '../../data/vocabulary';
import { practisedIds } from '../../services/exercises';
import type { AnswerRecord } from '../../services/progress';
import type { Exercise } from '../../types/content';
import { Button, ProgressBar } from '../common/ui';
import { cx } from '../common/helpers';
import { useRoman } from '../lessons/useRoman';
import { ChoiceView, DialogueChoiceView, FillView, ListenView, MatchView, OrderView } from './ExerciseViews';

export interface RunResult {
  /** First-attempt score across the original set (0–1). */
  score: number;
  answers: AnswerRecord[];
  missed: Exercise[];
}

/**
 * Runs a set of exercises. The score counts first attempts only; every missed
 * question is asked again at the end ("practise incorrect answers again").
 */
export function ExerciseRunner({
  exercises,
  onFinish,
  onExit,
}: {
  exercises: Exercise[];
  onFinish: (r: RunResult) => void;
  onExit?: () => void;
}) {
  const [queue, setQueue] = useState<Exercise[]>(exercises);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [first, setFirst] = useState<Record<string, AnswerRecord>>({});
  const [retrying, setRetrying] = useState(false);
  const roman = useRoman();

  const current = queue[index];
  const originalCount = exercises.length;

  const onAnswer = useCallback(
    (correct: boolean) => {
      setAnswered(true);
      setLastCorrect(correct);
      setFirst((f) =>
        f[current.id] ? f : { ...f, [current.id]: { exerciseId: current.id, correct, expressionIds: practisedIds(current) } },
      );
    },
    [current],
  );

  const finish = useCallback(
    (records: Record<string, AnswerRecord>) => {
      const answers = exercises.map((x) => records[x.id]).filter(Boolean);
      const score = answers.length ? answers.filter((a) => a.correct).length / exercises.length : 0;
      onFinish({ score, answers, missed: exercises.filter((x) => !records[x.id]?.correct) });
    },
    [exercises, onFinish],
  );

  const next = useCallback(() => {
    if (index + 1 < queue.length) {
      setIndex(index + 1);
      setAnswered(false);
      return;
    }
    // End of the original pass: queue missed questions once more.
    const missed = exercises.filter((x) => first[x.id] && !first[x.id].correct);
    if (!retrying && missed.length) {
      setRetrying(true);
      setQueue([...queue, ...missed.map((m) => ({ ...m, id: m.id }))]);
      setIndex(index + 1);
      setAnswered(false);
      return;
    }
    finish(first);
  }, [index, queue, exercises, first, retrying, finish]);

  // Enter continues after feedback.
  useEffect(() => {
    if (!answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, next]);

  const correctAnswerText = useMemo(() => {
    if (!current || !answered || lastCorrect) return null;
    switch (current.type) {
      case 'choice':
      case 'fill':
      case 'listen':
        return roman(current.answer);
      case 'dialogue':
        return roman(expressionById[current.answer].romanization);
      case 'order':
        return roman(current.tiles.join(' '));
      case 'match':
        return 'Try to match without mistakes next time.';
    }
  }, [current, answered, lastCorrect, roman]);

  if (!current) return null;
  const progress = Math.min(index, originalCount) / originalCount;
  const explanation = 'explanation' in current ? current.explanation : undefined;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col" data-testid="exercise-runner">
      <div className="mb-6 flex items-center gap-3">
        {onExit && (
          <button type="button" onClick={onExit} className="rounded-lg p-2 text-stone-500 hover:bg-stone-100" aria-label="Leave practice">
            ✕
          </button>
        )}
        <ProgressBar value={retrying ? 1 : progress} label="Exercise progress" />
        <span className="shrink-0 text-xs font-semibold text-stone-500">
          {retrying ? 'Review' : `${Math.min(index + 1, originalCount)}/${originalCount}`}
        </span>
      </div>
      {retrying && index >= originalCount && (
        <p className="mb-4 rounded-xl bg-marigold-50 px-4 py-2 text-sm font-medium text-marigold-700 ring-1 ring-marigold-200">
          Let’s try the ones you missed once more. (Your score is already counted.)
        </p>
      )}

      <div className="flex-1" key={`${current.id}-${index}`}>
        {current.type === 'choice' && <ChoiceView exercise={current} answered={answered} onAnswer={onAnswer} />}
        {current.type === 'listen' && <ListenView exercise={current} answered={answered} onAnswer={onAnswer} />}
        {current.type === 'fill' && <FillView exercise={current} answered={answered} onAnswer={onAnswer} />}
        {current.type === 'order' && <OrderView exercise={current} answered={answered} onAnswer={onAnswer} />}
        {current.type === 'match' && <MatchView exercise={current} answered={answered} onAnswer={onAnswer} />}
        {current.type === 'dialogue' && <DialogueChoiceView exercise={current} answered={answered} onAnswer={onAnswer} />}
      </div>

      <div
        className={cx(
          'sticky bottom-0 -mx-4 mt-6 border-t px-4 py-4 transition sm:mx-0 sm:rounded-2xl sm:border',
          !answered && 'border-transparent bg-transparent',
          answered && lastCorrect && 'border-pine-200 bg-pine-50',
          answered && !lastCorrect && 'border-buransh-100 bg-buransh-50',
        )}
        aria-live="polite"
      >
        {answered && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className={cx('font-semibold', lastCorrect ? 'text-pine-700' : 'text-buransh-600')} data-testid="feedback">
                {lastCorrect ? 'Correct!' : 'Not quite.'}
              </p>
              {correctAnswerText && (
                <p className="text-sm text-stone-700">
                  {current.type === 'match' ? correctAnswerText : <>Correct answer: <strong>{correctAnswerText}</strong></>}
                </p>
              )}
              {explanation && <p className="text-sm text-stone-600">{explanation}</p>}
            </div>
            <Button onClick={next} variant={lastCorrect ? 'primary' : 'danger'} autoFocus data-testid="continue">
              Continue
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
