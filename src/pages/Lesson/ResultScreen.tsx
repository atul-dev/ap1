import { Button, ButtonLink, Card } from '../../components/common/ui';
import { useRoman } from '../../components/lessons/ExpressionCard';
import { expressionById } from '../../data/vocabulary';
import { practisedIds } from '../../services/exercises';
import { badgeDefs } from '../../services/progress';
import type { Exercise } from '../../types/content';

export function ResultScreen({
  title,
  score,
  passed,
  passMark,
  xpGained,
  newBadges,
  missed,
  onRetry,
  next,
}: {
  title: string;
  score: number;
  passed: boolean;
  passMark: number;
  xpGained: number;
  newBadges: string[];
  missed: Exercise[];
  onRetry: () => void;
  next: { to: string; label: string };
}) {
  const roman = useRoman();
  const pct = Math.round(score * 100);
  const missedItems = [...new Set(missed.flatMap(practisedIds))].map((id) => expressionById[id]).filter(Boolean);

  return (
    <div className="animate-pop mx-auto max-w-xl space-y-6 py-6 text-center" data-testid="result-screen">
      <div className="text-6xl" aria-hidden>
        {passed ? (pct === 100 ? '🏆' : '🎉') : '⛰️'}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-stone-500">{title}</p>
        <h1 className="mt-2 text-4xl font-semibold" data-testid="result-heading">
          {passed ? 'Well done!' : 'Almost there'}
        </h1>
        <p className="mt-2 text-stone-600">
          You scored <strong data-testid="result-score">{pct}%</strong>.{' '}
          {passed ? 'Lesson complete.' : `You need ${Math.round(passMark * 100)}% to move on — review and try again.`}
        </p>
      </div>
      <div className="flex justify-center gap-3">
        <span className="rounded-full bg-pine-50 px-4 py-2 font-semibold text-pine-700 ring-1 ring-pine-200">+{xpGained} XP</span>
      </div>
      {newBadges.length > 0 && (
        <Card>
          <p className="font-semibold">New badge{newBadges.length > 1 ? 's' : ''}!</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {newBadges.map((b) => {
              const def = badgeDefs.find((d) => d.id === b);
              return (
                <span key={b} className="rounded-xl bg-marigold-50 px-3 py-2 text-sm ring-1 ring-marigold-200">
                  {def?.icon} {def?.title}
                </span>
              );
            })}
          </div>
        </Card>
      )}
      {missedItems.length > 0 && (
        <Card className="text-left">
          <p className="font-semibold">Worth another look</p>
          <ul className="mt-2 space-y-1 text-sm">
            {missedItems.map((e) => (
              <li key={e.id}>
                <span className="font-semibold text-pine-800">{roman(e.romanization)}</span> — {e.english}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-stone-500">These will come back in your spaced review.</p>
        </Card>
      )}
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
        <ButtonLink to={next.to} variant={passed ? 'accent' : 'primary'}>
          {next.label}
        </ButtonLink>
      </div>
    </div>
  );
}
