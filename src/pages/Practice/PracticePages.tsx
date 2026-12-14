import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAudio } from '../../components/audio/AudioContext';
import { ButtonLink, Card, EmptyState, PageHeader } from '../../components/common/ui';
import { ExerciseRunner, type RunResult } from '../../components/exercises/ExerciseRunner';
import { levelById, levelsFor } from '../../data/curriculum';
import { courseOfId } from '../../data/courses';
import { useCourse, useFollowCourse } from '../../progress/useCourse';
import { categoryLabels, expressionById } from '../../data/vocabulary';
import { useProgress } from '../../progress/ProgressContext';
import { generateItemPractice, generateLevelAssessment } from '../../services/exercises';
import { isAssessmentAvailable } from '../../services/progress';
import { dueCards, weakCards } from '../../services/srs';
import type { Category } from '../../types/content';
import { ResultScreen } from '../Lesson/ResultScreen';
import { NotFoundPage } from '../NotFoundPage';
import { useNow } from '../../utils/useNow';

export function PracticePage() {
  const { state } = useProgress();
  const course = useCourse();
  const now = useNow();
  const mine = (c: { id: string }) => courseOfId(c.id) === course.id;
  const due = dueCards(state.cards, now).filter(mine);
  const weak = weakCards(state.cards).filter(mine);
  const learnedIds = Object.keys(state.cards).filter((id) => courseOfId(id) === course.id);
  const byCategory = learnedIds.reduce<Record<string, number>>((acc, id) => {
    const c = expressionById[id]?.category;
    if (c) acc[c] = (acc[c] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <PageHeader eyebrow="Practice" title={`Keep your ${course.name} fresh`}>
        Spaced review brings back each word just before you are likely to forget it. Words you get wrong come back sooner.
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold">Daily review</h2>
          <p className="mt-1 text-sm text-stone-600">
            {due.length ? `${due.length} item${due.length === 1 ? '' : 's'} due now.` : 'Nothing is due right now.'}
          </p>
          <ButtonLink to="/practice/session?mode=review" className={due.length ? 'mt-4' : 'pointer-events-none mt-4 opacity-50'}>
            Start review
          </ButtonLink>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Difficult words</h2>
          <p className="mt-1 text-sm text-stone-600">
            {weak.length ? `${weak.length} item${weak.length === 1 ? '' : 's'} you have found tricky.` : 'No difficult words yet.'}
          </p>
          <ButtonLink to="/practice/session?mode=weak" variant="secondary" className={weak.length ? 'mt-4' : 'pointer-events-none mt-4 opacity-50'}>
            Practise difficult words
          </ButtonLink>
        </Card>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Practise a topic</h2>
        {learnedIds.length === 0 ? (
          <div className="mt-4">
            <EmptyState title="Nothing to practise yet">
              Complete a lesson and its words will appear here. <Link to="/learn" className="font-semibold text-pine-700 underline">Start learning</Link>.
            </EmptyState>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(byCategory).map(([cat, n]) => (
              <Link
                key={cat}
                to={`/practice/session?mode=category&category=${cat}`}
                className="rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-pine-300"
              >
                <p className="font-semibold">{categoryLabels[cat as Category]}</p>
                <p className="text-sm text-stone-500">{n} learned</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function PracticeSessionPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { state, completeReview } = useProgress();
  const course = useCourse();
  const { audioIds } = useAudio();
  const mode = params.get('mode') ?? 'review';
  const category = params.get('category');
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<(RunResult & { xpGained: number; newBadges: string[] }) | null>(null);

  const now = useNow();
  const ids = useMemo(() => {
    const mine = (id: string) => courseOfId(id) === course.id;
    if (mode === 'weak') return weakCards(state.cards).map((c) => c.id).filter(mine);
    if (mode === 'category')
      return Object.keys(state.cards)
        .filter((id) => mine(id) && expressionById[id]?.category === category)
        .slice(0, 15);
    return dueCards(state.cards, now)
      .filter((c) => mine(c.id))
      .slice(0, 15)
      .map((c) => c.id);
    // Freeze the item list for the session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, category, round, course.id]);

  const exercises = useMemo(
    () => generateItemPractice(ids, { audioIds, seed: `${mode}-${category}-${round}-${ids.join()}` }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ids],
  );

  if (result) {
    return (
      <ResultScreen
        title={mode === 'weak' ? 'Difficult words' : mode === 'category' ? `Topic: ${categoryLabels[category as Category] ?? ''}` : 'Review'}
        score={result.score}
        passed
        passMark={0}
        xpGained={result.xpGained}
        newBadges={result.newBadges}
        missed={result.missed}
        onRetry={() => {
          setResult(null);
          setRound((r) => r + 1);
        }}
        next={{ to: '/practice', label: 'Back to practice' }}
      />
    );
  }

  if (!exercises.length) {
    return (
      <div className="mx-auto max-w-xl py-10">
        <EmptyState title="Nothing to review right now" icon="🌿" as="h1">
          Come back later, or learn something new.
          <div className="mt-4 flex justify-center gap-2">
            <ButtonLink to="/learn">Continue learning</ButtonLink>
            <ButtonLink to="/practice" variant="secondary">
              Practice home
            </ButtonLink>
          </div>
        </EmptyState>
      </div>
    );
  }

  return (
    <ExerciseRunner
      key={round}
      exercises={exercises}
      onExit={() => navigate('/practice')}
      onFinish={(r) => {
        const s = completeReview(r.answers);
        setResult({ ...r, ...s });
      }}
    />
  );
}

export function AssessmentPage() {
  const { levelId = '' } = useParams();
  const navigate = useNavigate();
  const { state, completeAssessment } = useProgress();
  const { audioIds } = useAudio();
  const level = levelById[levelId];
  useFollowCourse(levelId, !!level);
  const [attempt, setAttempt] = useState(() => state.levels[levelId]?.attempts ?? 0);
  const [result, setResult] = useState<(RunResult & { passed: boolean; xpGained: number; newBadges: string[] }) | null>(null);
  const exercises = useMemo(
    () => (level ? generateLevelAssessment(level.id, { attempt, audioIds }) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, attempt],
  );

  if (!level) return <NotFoundPage />;
  if (!isAssessmentAvailable(state, level.id) && !result) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <h1 className="text-2xl font-semibold">Level {level.number} test</h1>
        <p className="mt-2 text-lg">🔒 Complete every lesson in Level {level.number} to take this test.</p>
        <ButtonLink to={`/courses/${level.id}`} className="mt-4">
          Back to Level {level.number}
        </ButtonLink>
      </div>
    );
  }
  if (result) {
    const nextLevel = levelsFor(courseOfId(level.id))[level.number + 1]?.id ?? '';
    return (
      <ResultScreen
        title={`Level ${level.number} test`}
        score={result.score}
        passed={result.passed}
        passMark={level.assessmentPassMark}
        xpGained={result.xpGained}
        newBadges={result.newBadges}
        missed={result.missed}
        onRetry={() => {
          setResult(null);
          setAttempt((a) => a + 1);
        }}
        next={
          result.passed && levelById[nextLevel]
            ? { to: `/courses/${nextLevel}`, label: `Start Level ${level.number + 1}` }
            : { to: `/courses/${level.id}`, label: result.passed ? 'Back to the course' : 'Review the lessons' }
        }
      />
    );
  }
  return (
    <div>
      <p className="mx-auto mb-4 max-w-2xl text-center text-sm font-semibold text-stone-500">
        Level {level.number} test · {Math.round(level.assessmentPassMark * 100)}% to pass
      </p>
      <ExerciseRunner
        key={attempt}
        exercises={exercises}
        onExit={() => navigate(`/courses/${level.id}`)}
        onFinish={(r) => {
          const s = completeAssessment(level.id, r.score, r.answers);
          setResult({ ...r, ...s });
        }}
      />
    </div>
  );
}
