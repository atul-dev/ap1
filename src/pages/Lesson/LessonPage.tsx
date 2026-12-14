import { useMemo, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAudio } from '../../components/audio/AudioContext';
import { ButtonLink, Notice, PageHeader } from '../../components/common/ui';
import { ExerciseRunner, type RunResult } from '../../components/exercises/ExerciseRunner';
import { AssembledNotice, Blocks, DialogueView, GrammarTopicView } from '../../components/lessons/Blocks';
import { ExpressionCard } from '../../components/lessons/ExpressionCard';
import { lessonById, levelById } from '../../data/curriculum';
import { grammarById } from '../../data/grammar';
import { expressionById } from '../../data/vocabulary';
import { useProgress } from '../../progress/ProgressContext';
import { useFollowCourse } from '../../progress/useCourse';
import { SpeechNotice } from '../../components/audio/SpeechNotice';
import { courseOfId } from '../../data/courses';
import { generateLessonExercises } from '../../services/exercises';
import { LESSON_PASS_MARK, isLessonUnlocked } from '../../services/progress';
import { NotFoundPage } from '../NotFoundPage';
import { ResultScreen } from './ResultScreen';

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="space-y-4" aria-labelledby={`step-${n}`}>
      <h2 id={`step-${n}`} className="flex items-center gap-3 text-2xl font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pine-100 text-sm text-pine-700">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** The "learn" part of a lesson: objective → new items → explanation → dialogue → revision. */
export function LessonPage() {
  const { lessonId = '' } = useParams();
  const { state } = useProgress();
  const { audioIds } = useAudio();
  const lesson = lessonById[lessonId];
  useFollowCourse(lessonId, !!lesson);
  if (!lesson) return <NotFoundPage />;
  const level = levelById[lesson.levelId];
  const unlocked = isLessonUnlocked(state, lesson.id);
  const progress = state.lessons[lesson.id];
  const items = lesson.newItems.map((id) => expressionById[id]);
  const hasAudio = [...lesson.newItems, ...(lesson.reviewItems ?? [])].some((id) => audioIds.has(id));
  let n = 0;

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <div>
        <Link to={`/courses/${level.id}`} className="text-sm font-semibold text-pine-700">
          ← Level {level.number}: {level.title}
        </Link>
        <PageHeader eyebrow={`Lesson · about ${lesson.duration} min`} title={lesson.title}>
          <p>{lesson.intro}</p>
        </PageHeader>
        <div className="rounded-2xl bg-marigold-50 p-4 ring-1 ring-marigold-200">
          <p className="text-xs font-semibold uppercase tracking-widest text-marigold-700">Learning objective</p>
          <p className="mt-1 font-medium text-stone-800">{lesson.objective}</p>
        </div>
        {progress?.completed && (
          <p className="mt-3 text-sm font-semibold text-pine-700">✓ Completed · best score {Math.round(progress.bestScore * 100)}%</p>
        )}
      </div>

      {items.length > 0 && (
        <Step n={++n} title="New words and phrases">
          <div className="grid gap-3">
            {items.map((e) => (
              <ExpressionCard key={e.id} expr={e} />
            ))}
          </div>
        </Step>
      )}

      {(lesson.blocks.length > 0 || lesson.grammarTopicIds?.length) && (
        <Step n={++n} title={items.length ? 'How it works' : 'Learn'}>
          <Blocks blocks={lesson.blocks} />
          {lesson.grammarTopicIds?.map((g) => (
            <GrammarTopicView key={g} topic={grammarById[g]} showLink />
          ))}
        </Step>
      )}

      {lesson.conversationId && (
        <Step n={++n} title="Example conversation">
          <AssembledNotice />
          <DialogueView conversationId={lesson.conversationId} />
        </Step>
      )}

      {lesson.culturalNote && (
        <Notice tone="info">
          <strong>Culture: </strong>
          {lesson.culturalNote}
        </Notice>
      )}

      {!lesson.informational && (
        <Step n={++n} title="Listening">
          {hasAudio ? (
            <p className="text-stone-600">This lesson’s practice includes listening questions using recorded speech.</p>
          ) : (
            <p className="text-stone-600">No native-speaker recordings have been added for this lesson yet.</p>
          )}
          <SpeechNotice course={courseOfId(lesson.id)} />
        </Step>
      )}

      <Step n={++n} title="Quick revision">
        <ul className="grid gap-2 sm:grid-cols-2">
          {lesson.revision.map((r) => (
            <li key={r} className="rounded-xl bg-white px-4 py-3 text-stone-700 ring-1 ring-stone-200">
              {r}
            </li>
          ))}
        </ul>
      </Step>

      <div className="rounded-2xl bg-pine-700 p-6 text-white">
        <h2 className="text-2xl font-semibold text-white">Practice</h2>
        <p className="mt-1 text-pine-100">
          Answer {Math.round(LESSON_PASS_MARK * 100)}% correctly to complete the lesson. Questions you miss come back once more at the end.
        </p>
        {unlocked ? (
          <ButtonLink to={`/lesson/${lesson.id}/practice`} variant="accent" className="mt-4 px-8 text-base">
            {progress?.completed ? 'Practise again' : 'Start practice'}
          </ButtonLink>
        ) : (
          <p className="mt-4 rounded-xl bg-white/10 p-3 text-sm">
            🔒 Complete the previous lesson first. You are welcome to read this lesson in the meantime.
          </p>
        )}
      </div>
    </article>
  );
}

export function LessonPracticePage() {
  const { lessonId = '' } = useParams();
  const navigate = useNavigate();
  const { state, completeLesson } = useProgress();
  const { audioIds } = useAudio();
  const lesson = lessonById[lessonId];
  useFollowCourse(lessonId, !!lesson);
  const [attempt, setAttempt] = useState(() => state.lessons[lessonId]?.attempts ?? 0);
  const [result, setResult] = useState<(RunResult & { passed: boolean; xpGained: number; newBadges: string[] }) | null>(null);

  const exercises = useMemo(
    () => (lesson ? generateLessonExercises(lesson, { attempt, audioIds }) : []),
    // Regenerate only when the attempt changes, not on every progress update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson, attempt],
  );

  if (!lesson) return <NotFoundPage />;
  if (!isLessonUnlocked(state, lesson.id)) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <h1 className="text-2xl font-semibold">{lesson.title}</h1>
        <p className="mt-2 text-lg">🔒 This lesson is locked. Complete the previous lesson first.</p>
        <ButtonLink to={`/lesson/${lesson.id}`} className="mt-4">
          Back to the lesson
        </ButtonLink>
      </div>
    );
  }

  if (result) {
    const level = levelById[lesson.levelId];
    const idx = level.lessonIds.indexOf(lesson.id);
    const nextId = level.lessonIds[idx + 1];
    return (
      <ResultScreen
        title={lesson.title}
        score={result.score}
        passed={result.passed}
        xpGained={result.xpGained}
        newBadges={result.newBadges}
        missed={result.missed}
        passMark={LESSON_PASS_MARK}
        onRetry={() => {
          setResult(null);
          setAttempt((a) => a + 1);
        }}
        next={
          result.passed
            ? nextId
              ? { to: `/lesson/${nextId}`, label: 'Next lesson' }
              : { to: `/courses/${level.id}`, label: 'Go to the level test' }
            : { to: `/lesson/${lesson.id}`, label: 'Review the lesson' }
        }
      />
    );
  }

  return (
    <ExerciseRunner
      key={attempt}
      exercises={exercises}
      onExit={() => navigate(`/lesson/${lesson.id}`)}
      onFinish={(r) => {
        const summary = completeLesson(lesson.id, r.score, r.answers);
        setResult({ ...r, ...summary });
      }}
    />
  );
}
