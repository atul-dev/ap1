import { Link } from 'react-router-dom';
import { lessonById, levelById, levelsFor } from '../../data/curriculum';
import { courseOfId } from '../../data/courses';
import { useCourse } from '../../progress/useCourse';
import { ButtonLink, Card, ProgressBar, ProgressRing } from '../../components/common/ui';
import { useProgress } from '../../progress/ProgressContext';
import { effectiveStreak, levelCompletion, localDate, nextStep } from '../../services/progress';
import { dueCards } from '../../services/srs';
import { useNow } from '../../utils/useNow';

export function DashboardPage() {
  const { state } = useProgress();
  const now = useNow();
  const course = useCourse();
  const levels = levelsFor(course.id);
  const step = nextStep(state, course.id);
  const mine = (id: string) => courseOfId(id) === course.id;
  const due = dueCards(state.cards, now).filter((c) => mine(c.id)).length;
  const todayXp = state.activity[localDate(now)] ?? 0;
  const goal = state.settings.dailyGoalXp;
  const streak = effectiveStreak(state, now);
  const learned = Object.keys(state.cards).filter(mine).length;
  const completedLessons = Object.entries(state.lessons).filter(([id, l]) => mine(id) && l.completed).length;

  const nextLesson = step.kind === 'lesson' ? lessonById[step.lessonId] : null;
  const nextLevel = step.kind === 'assessment' ? levelById[step.levelId] : nextLesson ? levelById[nextLesson.levelId] : null;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-marigold-600">Your {course.name}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{completedLessons ? 'Welcome back' : 'Welcome'}</h1>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          {step.kind === 'done' ? (
            <div>
              <h2 className="text-2xl font-semibold">You have completed every available lesson 🎉</h2>
              <p className="mt-2 text-stone-600">Keep your words fresh in Review, explore the dialects page, and practise with {course.name} speakers.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink to="/practice">Practise</ButtonLink>
                <ButtonLink to="/courses" variant="secondary">
                  See the course
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="text-sm font-semibold text-pine-600">
                  Level {nextLevel?.number} · {nextLevel?.title}
                </p>
                <h2 className="mt-1 text-2xl font-semibold" data-testid="next-step-title">
                  {nextLesson ? nextLesson.title : `${nextLevel?.title} level test`}
                </h2>
                <p className="mt-1 text-stone-600">
                  {nextLesson ? nextLesson.objective : 'Show what you have learned to unlock the next level (80% to pass).'}
                </p>
              </div>
              <ButtonLink
                to={nextLesson ? `/lesson/${nextLesson.id}` : `/assessment/${step.kind === 'assessment' ? step.levelId : ''}`}
                variant="accent"
                className="px-8 text-base"
              >
                {nextLesson ? (state.lessons[nextLesson.id] ? 'Try again' : 'Start lesson') : 'Take the test'}
              </ButtonLink>
            </div>
          )}
        </Card>

        <Card className="flex items-center gap-4">
          <ProgressRing value={todayXp / goal} size={72}>
            {Math.min(100, Math.round((todayXp / goal) * 100))}%
          </ProgressRing>
          <div>
            <p className="font-semibold">Daily goal</p>
            <p className="text-sm text-stone-600">
              {todayXp} / {goal} XP today
            </p>
            <p className="mt-1 text-sm text-marigold-600">🔥 {streak}-day streak</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/practice/session?mode=review" className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 hover:ring-pine-300">
          <p className="text-sm text-stone-500">Due for review</p>
          <p className="mt-1 text-3xl font-semibold text-pine-700" data-testid="due-count">
            {due}
          </p>
          <p className="text-sm text-stone-600">{due ? 'Review now →' : 'Nothing due — nice!'}</p>
        </Link>
        <Card>
          <p className="text-sm text-stone-500">Words & phrases learned</p>
          <p className="mt-1 text-3xl font-semibold text-pine-700">{learned}</p>
        </Card>
        <Card>
          <p className="text-sm text-stone-500">Lessons completed</p>
          <p className="mt-1 text-3xl font-semibold text-pine-700">{completedLessons}</p>
        </Card>
      </div>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Levels</h2>
          <Link to="/courses" className="text-sm font-semibold text-pine-700">
            Full course →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((l) => (
            <Link key={l.id} to={`/courses/${l.id}`} className="rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-pine-300">
              <div className="flex items-center justify-between">
                <p className="font-semibold">
                  {l.number}. {l.title}
                </p>
                {state.levels[l.id]?.passed && <span title="Level passed">🏅</span>}
              </div>
              <ProgressBar value={levelCompletion(state, l.id)} className="mt-3" label={`${l.title} progress`} />
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          { to: '/grammar', t: 'Grammar notes', d: 'How sentences work' },
          { to: '/conversations', t: 'Conversations', d: 'Dialogues to study' },
          { to: '/dialects', t: course.variationTitle, d: 'One language, many valleys' },
        ].map((x) => (
          <Link key={x.to} to={x.to} className="rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-pine-300">
            <p className="font-semibold">{x.t}</p>
            <p className="text-sm text-stone-500">{x.d}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
