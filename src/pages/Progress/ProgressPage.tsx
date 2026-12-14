import { Link } from 'react-router-dom';
import { Card, PageHeader, ProgressBar } from '../../components/common/ui';
import { cx } from '../../components/common/helpers';
import { levelsFor } from '../../data/curriculum';
import { courseOfId } from '../../data/courses';
import { useCourse } from '../../progress/useCourse';
import { useProgress } from '../../progress/ProgressContext';
import { badgeDefs, effectiveStreak, levelCompletion, localDate } from '../../services/progress';
import { strength } from '../../services/srs';
import { useNow } from '../../utils/useNow';

export function ProgressPage() {
  const { state } = useProgress();
  const course = useCourse();
  const levels = levelsFor(course.id);
  const now = useNow();
  const cards = Object.values(state.cards).filter((c) => courseOfId(c.id) === course.id);
  const buckets = { learning: 0, familiar: 0, strong: 0, new: 0 };
  for (const c of cards) buckets[strength(c)]++;
  const lessonsDone = Object.entries(state.lessons).filter(([id, l]) => courseOfId(id) === course.id && l.completed).length;
  const totalLessons = levels.reduce((n, l) => n + l.lessonIds.length, 0);

  // Last 28 days of activity.
  const days = Array.from({ length: 28 }, (_, i) => {
    const d = localDate(now - (27 - i) * 86400000);
    return { d, xp: state.activity[d] ?? 0 };
  });
  const maxXp = Math.max(1, ...days.map((d) => d.xp));

  return (
    <div className="space-y-8">
      <PageHeader eyebrow={`Progress · ${course.name}`} title="How far you have climbed" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-sm text-stone-500">Total XP</p>
          <p className="text-3xl font-semibold text-pine-700">{state.xp}</p>
        </Card>
        <Card>
          <p className="text-sm text-stone-500">Current streak</p>
          <p className="text-3xl font-semibold text-marigold-600">🔥 {effectiveStreak(state, now)}</p>
          <p className="text-xs text-stone-500">Longest: {state.streak.longest} days</p>
        </Card>
        <Card>
          <p className="text-sm text-stone-500">Lessons</p>
          <p className="text-3xl font-semibold text-pine-700">
            {lessonsDone}
            <span className="text-lg text-stone-400">/{totalLessons}</span>
          </p>
        </Card>
        <Card>
          <p className="text-sm text-stone-500">Items learned</p>
          <p className="text-3xl font-semibold text-pine-700">{cards.length}</p>
          <p className="text-xs text-stone-500">
            {buckets.strong} strong · {buckets.familiar} familiar · {buckets.learning + buckets.new} learning
          </p>
        </Card>
      </div>

      <section>
        <h2 className="text-2xl font-semibold">Last four weeks</h2>
        <div className="mt-4 grid grid-cols-7 gap-1.5 sm:max-w-md" role="img" aria-label="Daily activity over the last 28 days">
          {days.map(({ d, xp }) => (
            <div
              key={d}
              title={`${d}: ${xp} XP`}
              className={cx('aspect-square rounded-md', xp === 0 ? 'bg-stone-200' : '')}
              style={xp ? { backgroundColor: `rgba(47,122,90,${0.25 + 0.75 * (xp / maxXp)})` } : undefined}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Levels</h2>
        <div className="mt-4 space-y-3">
          {levels.map((l) => (
            <Link key={l.id} to={`/courses/${l.id}`} className="block rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-pine-300">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">
                  {l.number}. {l.title}
                </span>
                <span className="text-stone-500">
                  {state.levels[l.id]?.passed ? `Test passed · ${Math.round((state.levels[l.id]?.bestScore ?? 0) * 100)}%` : `${Math.round(levelCompletion(state, l.id) * 100)}%`}
                </span>
              </div>
              <ProgressBar value={levelCompletion(state, l.id)} className="mt-2" label={`${l.title} progress`} />
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Badges</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {badgeDefs.filter((b) => !b.course || b.course === course.id).map((b) => {
            const has = state.badges.includes(b.id);
            return (
              <div key={b.id} className={cx('rounded-xl p-4 text-center ring-1', has ? 'bg-marigold-50 ring-marigold-200' : 'bg-white ring-stone-200 opacity-60')}>
                <div className={cx('text-3xl', !has && 'grayscale')} aria-hidden>
                  {b.icon}
                </div>
                <p className="mt-1 text-sm font-semibold">{b.title}</p>
                <p className="text-xs text-stone-500">{b.description}</p>
                <p className="sr-only">{has ? 'Earned' : 'Not yet earned'}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
