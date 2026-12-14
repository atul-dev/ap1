import { Link, useParams } from 'react-router-dom';
import { lessonById, levelById, levelsFor } from '../../data/curriculum';
import { courses, courseOfId } from '../../data/courses';
import { useCourse, useFollowCourse } from '../../progress/useCourse';
import { ButtonLink, Card, PageHeader, ProgressBar } from '../../components/common/ui';
import { cx } from '../../components/common/helpers';
import { useProgress } from '../../progress/ProgressContext';
import {
  isAssessmentAvailable,
  isLessonCompleted,
  isLessonUnlocked,
  isLevelUnlocked,
  levelCompletion,
} from '../../services/progress';
import { NotFoundPage } from '../NotFoundPage';

export function CoursesPage() {
  const { state } = useProgress();
  const course = useCourse();
  const levels = levelsFor(course.id);
  return (
    <div>
      <PageHeader eyebrow={`${course.name} course`} title={`Your path through ${course.name}`}>
        Ten levels, from the first sounds to fluency practice. Each level ends with a short test; pass it to unlock the next.
      </PageHeader>
      <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:bg-stone-200 sm:before:left-8">
        {levels.map((l) => {
          const unlocked = isLevelUnlocked(state, l.id);
          const passed = !!state.levels[l.id]?.passed;
          const pct = levelCompletion(state, l.id);
          return (
            <li key={l.id} className="relative flex gap-4">
              <div
                className={cx(
                  'z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ring-4 ring-stone-50 sm:h-16 sm:w-16 sm:text-2xl',
                  passed ? 'bg-marigold-400 text-stone-900' : unlocked ? 'bg-pine-700 text-white' : 'bg-stone-200 text-stone-400',
                )}
                aria-hidden
              >
                {passed ? '✓' : l.number}
              </div>
              <Link
                to={`/courses/${l.id}`}
                className={cx(
                  'flex-1 rounded-2xl bg-white p-4 shadow-sm ring-1 transition sm:p-5',
                  unlocked ? 'ring-stone-200 hover:ring-pine-300' : 'ring-stone-200 opacity-75',
                )}
                data-testid={`level-card-${l.number}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-semibold">
                    Level {l.number}: {l.title}
                  </h2>
                  {!unlocked && <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-500">🔒 Locked</span>}
                  {passed && <span className="rounded-full bg-marigold-50 px-2 py-0.5 text-xs font-semibold text-marigold-700">Passed</span>}
                </div>
                <p className="mt-1 text-sm text-stone-600">{l.description}</p>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={pct} label={`Level ${l.number} progress`} />
                  <span className="shrink-0 text-xs text-stone-500">
                    {l.lessonIds.filter((id) => isLessonCompleted(state, id)).length}/{l.lessonIds.length} lessons
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function LevelPage() {
  const { levelId = '' } = useParams();
  const { state } = useProgress();
  const level = levelById[levelId];
  useFollowCourse(levelId, !!level);
  if (!level) return <NotFoundPage />;
  const unlocked = isLevelUnlocked(state, level.id);
  const assessmentOpen = isAssessmentAvailable(state, level.id);
  const course = courses[courseOfId(level.id)];
  const prev = levelsFor(course.id)[level.number - 1];

  return (
    <div>
      <Link to="/courses" className="text-sm font-semibold text-pine-700">
        ← All levels
      </Link>
      <PageHeader eyebrow={`${course.name} · Level ${level.number}`} title={level.title}>
        <p>
          <strong>Goal:</strong> {level.goal}
        </p>
        <p className="mt-1">{level.description}</p>
      </PageHeader>

      {!unlocked && prev && (
        <div className="mb-6 rounded-xl bg-marigold-50 p-4 text-sm ring-1 ring-marigold-200">
          🔒 Pass the <Link to={`/courses/${prev.id}`} className="font-semibold underline">Level {prev.number} test</Link> to unlock this level.
          You can preview lessons below. Already know some {course.name}? You can open every level in{' '}
          <Link to="/settings" className="font-semibold underline">Settings</Link>.
        </div>
      )}

      <ol className="space-y-3">
        {level.lessonIds.map((id, i) => {
          const lesson = lessonById[id];
          const done = isLessonCompleted(state, id);
          const open = isLessonUnlocked(state, id);
          const best = state.lessons[id]?.bestScore;
          return (
            <li key={id}>
              <Link
                to={`/lesson/${id}`}
                className={cx(
                  'flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 transition',
                  open ? 'ring-stone-200 hover:ring-pine-300' : 'ring-stone-200 opacity-70',
                )}
                data-testid={`lesson-link-${id}`}
              >
                <span
                  className={cx(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
                    done ? 'bg-pine-600 text-white' : open ? 'bg-marigold-100 text-marigold-700' : 'bg-stone-100 text-stone-400',
                  )}
                >
                  {done ? '✓' : open ? i + 1 : '🔒'}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{lesson.title}</p>
                  <p className="truncate text-sm text-stone-500">{lesson.objective}</p>
                </div>
                <div className="hidden text-right text-xs text-stone-500 sm:block">
                  <p>{lesson.duration} min</p>
                  {best !== undefined && <p>Best {Math.round(best * 100)}%</p>}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      <Card className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Level {level.number} test</p>
          <p className="text-sm text-stone-600">
            {state.levels[level.id]?.passed
              ? `Passed · best ${Math.round((state.levels[level.id]?.bestScore ?? 0) * 100)}%`
              : assessmentOpen
                ? 'Ready when you are. 80% to pass.'
                : 'Complete every lesson in this level to take the test.'}
          </p>
        </div>
        <ButtonLink to={`/assessment/${level.id}`} variant={assessmentOpen ? 'accent' : 'secondary'} className={assessmentOpen ? '' : 'pointer-events-none opacity-50'}>
          {state.levels[level.id]?.passed ? 'Retake test' : 'Take the test'}
        </ButtonLink>
      </Card>

      {level.planned?.length ? (
        <section className="mt-8 rounded-2xl border-2 border-dashed border-stone-200 p-5">
          <h2 className="text-lg font-semibold">Planned for this level — needs native-speaker input</h2>
          <p className="mt-1 text-sm text-stone-600">
            These topics are part of the intended curriculum but are not taught yet, because reliable {course.name} material for them was not found during
            research. They will be added once speakers contribute and review examples.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {level.planned.map((p) => (
              <li key={p} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-600">
                {p}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
