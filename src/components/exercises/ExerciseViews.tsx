import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { conversationById } from '../../data/conversations';
import { expressionById } from '../../data/vocabulary';
import type {
  ChoiceExercise,
  DialogueExercise,
  FillExercise,
  ListenExercise,
  MatchExercise,
  OrderExercise,
} from '../../types/content';
import { hashString, mulberry32, shuffle } from '../../utils/random';
import { AudioButton, Pronounce } from '../audio/AudioButton';
import { Button } from '../common/ui';
import { cx } from '../common/helpers';
import { DialogueView } from '../lessons/Blocks';
import { NativeText } from '../lessons/ExpressionCard';
import { useRoman } from '../lessons/useRoman';

export interface ViewProps<T> {
  exercise: T;
  /** Set once the learner has answered; views lock and show the right answer. */
  answered: boolean;
  onAnswer: (correct: boolean, given: string) => void;
}

function optionClass(state: 'idle' | 'selected-right' | 'selected-wrong' | 'reveal') {
  return cx(
    'w-full rounded-xl px-4 py-3 text-left text-base font-medium ring-2 transition min-h-12',
    state === 'idle' && 'bg-white ring-stone-200 hover:ring-pine-300 hover:bg-pine-50/40',
    state === 'selected-right' && 'bg-pine-50 ring-pine-500 text-pine-800',
    state === 'selected-wrong' && 'bg-buransh-50 ring-buransh-400 text-buransh-600 animate-shake',
    state === 'reveal' && 'bg-pine-50 ring-pine-300 text-pine-800',
  );
}

function useKeyboardChoice(options: string[], answered: boolean, choose: (o: string) => void) {
  useEffect(() => {
    if (answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) choose(options[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [options, answered, choose]);
}

function Options({
  options,
  answer,
  answered,
  onChoose,
  render,
}: {
  options: string[];
  answer: string;
  answered: boolean;
  onChoose: (o: string) => void;
  render?: (o: string) => ReactNode;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const roman = useRoman();
  const choose = (o: string) => {
    if (answered) return;
    setPicked(o);
    onChoose(o);
  };
  useKeyboardChoice(options, answered, choose);
  return (
    <div className="grid gap-2.5" role="group" aria-label="Answer options">
      {options.map((o, i) => {
        const state =
          !answered ? 'idle' : o === picked ? (o === answer ? 'selected-right' : 'selected-wrong') : o === answer ? 'reveal' : 'idle';
        return (
          <button key={o} type="button" className={optionClass(state)} onClick={() => choose(o)} disabled={answered} data-option>
            <span className="mr-3 hidden text-xs text-stone-400 sm:inline">{i + 1}</span>
            {render ? render(o) : roman(o)}
          </button>
        );
      })}
    </div>
  );
}

export function ChoiceView({ exercise, answered, onAnswer }: ViewProps<ChoiceExercise>) {
  const focus = exercise.focus ? expressionById[exercise.focus.expressionId] : null;
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      {focus && (
        <div className="flex items-center gap-3 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          {exercise.focus!.show === 'native' ? (
            <>
              <Pronounce expressionId={focus.id} text={focus.native} />
              <NativeText expr={focus} size="xl" />
            </>
          ) : (
            <p className="text-2xl font-semibold text-stone-900">{focus.english}</p>
          )}
        </div>
      )}
      <Options options={exercise.options} answer={exercise.answer} answered={answered} onChoose={(o) => onAnswer(o === exercise.answer, o)} />
    </div>
  );
}

export function ListenView({ exercise, answered, onAnswer }: ViewProps<ListenExercise>) {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      <div className="flex justify-center rounded-2xl bg-white p-6 ring-1 ring-stone-200">
        <AudioButton expressionId={exercise.expressionId} size="lg" />
      </div>
      <Options options={exercise.options} answer={exercise.answer} answered={answered} onChoose={(o) => onAnswer(o === exercise.answer, o)} />
    </div>
  );
}

export function FillView({ exercise, answered, onAnswer }: ViewProps<FillExercise>) {
  const roman = useRoman();
  const [picked, setPicked] = useState<string | null>(null);
  const shown = answered ? (picked ?? exercise.answer) : '___';
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      <p className="rounded-2xl bg-white p-5 text-2xl font-semibold text-pine-800 ring-1 ring-stone-200" lang="gbm-Latn">
        {exercise.template.split('___').map((part, i, arr) => (
          <span key={i}>
            {roman(part)}
            {i < arr.length - 1 && (
              <span
                className={cx(
                  'mx-1 inline-block min-w-16 border-b-2 px-1 text-center',
                  !answered ? 'border-marigold-400 text-marigold-500' : picked === exercise.answer ? 'border-pine-500' : 'border-buransh-400 text-buransh-500',
                )}
              >
                {roman(shown)}
              </span>
            )}
          </span>
        ))}
      </p>
      <Options
        options={exercise.options}
        answer={exercise.answer}
        answered={answered}
        onChoose={(o) => {
          setPicked(o);
          onAnswer(o === exercise.answer, o);
        }}
      />
    </div>
  );
}

export function OrderView({ exercise, answered, onAnswer }: ViewProps<OrderExercise>) {
  const roman = useRoman();
  const bank = useMemo(() => {
    const rand = mulberry32(hashString(exercise.id));
    let s = shuffle(exercise.tiles.map((t, i) => ({ t, i })), rand);
    // Never present the tiles already in the right order.
    if (s.every((x, k) => x.i === k)) s = [...s.slice(1), s[0]];
    return s;
  }, [exercise]);
  const [chosen, setChosen] = useState<number[]>([]);
  const answer = chosen.map((i) => exercise.tiles[i]);
  const correct = answer.join(' ') === exercise.tiles.join(' ');
  const expr = expressionById[exercise.expressionId];

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      <div
        className={cx(
          'flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3',
          !answered ? 'border-stone-300 bg-white' : correct ? 'border-pine-400 bg-pine-50' : 'border-buransh-400 bg-buransh-50',
        )}
        aria-label="Your sentence"
        data-testid="order-answer"
      >
        {chosen.length === 0 && <span className="text-sm text-stone-400">Tap the words below in order</span>}
        {chosen.map((i, k) => (
          <button
            key={`${i}-${k}`}
            type="button"
            disabled={answered}
            onClick={() => setChosen((c) => c.filter((x) => x !== i))}
            className="rounded-lg bg-pine-700 px-3 py-2 font-semibold text-white"
          >
            {roman(exercise.tiles[i])}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Word bank">
        {bank.map(({ t, i }) => {
          const used = chosen.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={answered || used}
              onClick={() => setChosen((c) => [...c, i])}
              className={cx(
                'rounded-lg px-3 py-2 font-semibold ring-1 transition',
                used ? 'bg-stone-100 text-transparent ring-stone-200' : 'bg-white text-pine-800 ring-stone-300 hover:ring-pine-400',
              )}
              data-tile
            >
              {roman(t)}
            </button>
          );
        })}
      </div>
      {answered && !correct && (
        <p className="text-sm text-stone-600">
          Correct order: <strong className="text-pine-800">{roman(expr.romanization)}</strong>
        </p>
      )}
      {!answered && (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setChosen([])} disabled={!chosen.length}>
            Clear
          </Button>
          <Button onClick={() => onAnswer(correct, answer.join(' '))} disabled={chosen.length !== exercise.tiles.length}>
            Check
          </Button>
        </div>
      )}
    </div>
  );
}

export function MatchView({ exercise, answered, onAnswer }: ViewProps<MatchExercise>) {
  const roman = useRoman();
  const rights = useMemo(() => shuffle(exercise.pairs.map((p) => p.right), mulberry32(hashString(exercise.id))), [exercise]);
  const lefts = useMemo(() => shuffle(exercise.pairs.map((p) => p.left), mulberry32(hashString(exercise.id) + 1)), [exercise]);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const pick = (right: string) => {
    if (!selLeft || answered) return;
    const pair = exercise.pairs.find((p) => p.left === selLeft)!;
    if (pair.right === right) {
      const next = [...matched, selLeft];
      setMatched(next);
      setSelLeft(null);
      if (next.length === exercise.pairs.length) onAnswer(mistakes === 0, `${mistakes} mistakes`);
    } else {
      setWrong(right);
      setMistakes((m) => m + 1);
      setTimeout(() => setWrong(null), 500);
    }
  };
  const isRightMatched = (r: string) => exercise.pairs.some((p) => p.right === r && matched.includes(p.left));

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      <p className="text-sm text-stone-500">Tap a word, then its meaning.</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {lefts.map((l) => (
            <button
              key={l}
              type="button"
              disabled={matched.includes(l) || answered}
              onClick={() => setSelLeft(l)}
              className={cx(
                'w-full rounded-xl px-3 py-3 text-left font-semibold ring-2 transition min-h-12',
                matched.includes(l)
                  ? 'bg-pine-50 text-pine-400 ring-pine-200'
                  : selLeft === l
                    ? 'bg-marigold-50 text-pine-800 ring-marigold-400'
                    : 'bg-white text-pine-800 ring-stone-200 hover:ring-pine-300',
              )}
              lang="gbm-Latn"
            >
              {roman(l)}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rights.map((r) => (
            <button
              key={r}
              type="button"
              disabled={isRightMatched(r) || answered}
              onClick={() => pick(r)}
              className={cx(
                'w-full rounded-xl px-3 py-3 text-left text-sm ring-2 transition min-h-12',
                isRightMatched(r)
                  ? 'bg-pine-50 text-pine-400 ring-pine-200'
                  : wrong === r
                    ? 'bg-buransh-50 ring-buransh-400 animate-shake'
                    : 'bg-white ring-stone-200 hover:ring-pine-300',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      {mistakes > 0 && !answered && <p className="text-xs text-stone-500">Mistakes: {mistakes}</p>}
    </div>
  );
}

export function DialogueChoiceView({ exercise, answered, onAnswer }: ViewProps<DialogueExercise>) {
  const conv = conversationById[exercise.conversationId];
  const speaker = conv.speakers[conv.turns[exercise.turnIndex].speaker];
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">{exercise.prompt}</h2>
      <div className="rounded-2xl bg-stone-100/70 p-4">
        <DialogueView conversationId={exercise.conversationId} upTo={exercise.turnIndex} />
        <p className="mt-3 text-right text-sm font-semibold text-stone-500">{speaker}: …</p>
      </div>
      <Options
        options={exercise.options}
        answer={exercise.answer}
        answered={answered}
        onChoose={(o) => onAnswer(o === exercise.answer, o)}
        render={(id) => {
          const e = expressionById[id];
          return (
            <span className="block">
              <NativeText expr={e} />
              {answered && <span className="block text-sm font-normal text-stone-500">{e.english}</span>}
            </span>
          );
        }}
      />
    </div>
  );
}
