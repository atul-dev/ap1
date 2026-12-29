import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAudio } from '../../components/audio/AudioContext';
import { useSpeech } from '../../components/audio/SpeechContext';
import { SpeechNotice } from '../../components/audio/SpeechNotice';
import { Button, ButtonLink, EmptyState, PageHeader } from '../../components/common/ui';
import { cx } from '../../components/common/helpers';
import { ExpressionCard, NativeText } from '../../components/lessons/ExpressionCard';
import { categoryLabels, expressionById, expressionsFor } from '../../data/vocabulary';
import { courseOfId } from '../../data/courses';
import { useCourse } from '../../progress/useCourse';
import type { Category } from '../../types/content';

export function ListeningPage() {
  const course = useCourse();
  const { recordings, loaded } = useAudio();
  const expressions = expressionsFor(course.id);
  const withAudio = recordings
    .map((r) => expressionById[r.expressionId])
    .filter((e) => e && courseOfId(e.id) === course.id);
  const coverage = expressions.length ? withAudio.length / expressions.length : 0;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Listening" title={`Hear ${course.name}`}>
        Pronunciation is learned by ear. Native-speaker recordings are always best; until there are enough, the computer voice can read every word
        that has a Devanagari spelling. Songs are a great way in: see{' '}
        <Link to="/songs" className="text-pine-700 underline decoration-pine-300">
          songs and their phrases
        </Link>
        .
      </PageHeader>

      <SpeechNotice course={course.id} />

      <ListenAndRepeat />

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Native-speaker recordings</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Recordings</p>
            <p className="text-3xl font-semibold text-pine-700" data-testid="recording-count">
              {loaded ? withAudio.length : '…'}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Items in the course</p>
            <p className="text-3xl font-semibold text-pine-700">{expressions.length}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Recording coverage</p>
            <p className="text-3xl font-semibold text-pine-700">{Math.round(coverage * 100)}%</p>
          </div>
        </div>

        {withAudio.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {withAudio.map((e) => (
              <ExpressionCard key={e.id} expr={e} compact />
            ))}
          </div>
        ) : (
          <EmptyState title="No recordings yet" icon="🎧">
            <p>
              No openly licensed, attributed recordings of native speakers saying these words were found during research. Once recordings are
              added, lessons automatically include “listen and choose the meaning” exercises, and they replace the computer voice on every card.
            </p>
            <p className="mt-2">
              The sound guide is in{' '}
              <Link to={`/lesson/${course.soundsLessonId}`} className="font-semibold text-pine-700 underline">
                The sounds of {course.name}
              </Link>
              .
            </p>
          </EmptyState>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-stone-200" id="record">
        <h2 className="text-xl font-semibold">Can you help?</h2>
        <p className="mt-2 text-stone-600">
          If you speak {course.name}, recordings of you (or an elder in your family, with their permission) saying the course’s words would make this
          course far better than any computer voice. Each recording is credited with the speaker’s name, home area and licence.
        </p>
        <ButtonLink to="/settings#contribute" variant="secondary" className="mt-4">
          How to contribute recordings
        </ButtonLink>
      </section>
    </div>
  );
}

/**
 * Listen-and-repeat drill with the computer voice: plays each word of a topic
 * in turn, pausing so the learner can repeat it.
 */
function ListenAndRepeat() {
  const course = useCourse();
  const { enabled, ready, matchFor, speak, stop, speaking } = useSpeech();
  const items = useMemo(() => expressionsFor(course.id).filter((e) => e.native), [course.id]);
  const categories = useMemo(() => [...new Set(items.map((e) => e.category))], [items]);
  const [cat, setCat] = useState<Category | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const runningRef = useRef(false);
  // Stop the drill when leaving the page.
  useEffect(
    () => () => {
      runningRef.current = false;
    },
    [],
  );
  const active = cat ?? categories[0];
  const list = items.filter((e) => e.category === active);
  const match = ready ? matchFor(course.id) : null;

  if (!enabled || !match) return null;

  const run = async () => {
    runningRef.current = true;
    setRunning(true);
    for (let i = 0; i < list.length; i++) {
      if (!runningRef.current) break;
      setIndex(i);
      await speak(list[i].native!, course.id);
      // Leave time to repeat the word aloud.
      await new Promise((r) => setTimeout(r, 1800));
      if (!runningRef.current) break;
    }
    runningRef.current = false;
    setRunning(false);
    setIndex(null);
  };

  return (
    <section className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-stone-200" aria-labelledby="repeat-title">
      <div>
        <h2 id="repeat-title" className="text-2xl font-semibold">Listen and repeat</h2>
        <p className="text-sm text-stone-600">
          Pick a topic. The computer voice reads each word, then pauses for you to say it aloud.
          {!match.exact && ' (Approximate voice: listen critically.)'}
        </p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              runningRef.current = false;
              stop();
              setRunning(false);
              setIndex(null);
              setCat(c);
            }}
            className={cx(
              'shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ring-1',
              active === c ? 'bg-pine-700 text-white ring-pine-700' : 'bg-white text-stone-600 ring-stone-200',
            )}
          >
            {categoryLabels[c]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {running ? (
          <Button
            variant="secondary"
            onClick={() => {
              runningRef.current = false;
              stop();
              setRunning(false);
              setIndex(null);
            }}
          >
            Stop
          </Button>
        ) : (
          <Button onClick={() => void run()} data-testid="listen-repeat-start">
            ▶ Play {list.length} words
          </Button>
        )}
        {index !== null && list[index] && (
          <span className="text-sm text-stone-500" aria-live="polite">
            {index + 1} / {list.length}
          </span>
        )}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e, i) => (
          <li
            key={e.id}
            className={cx('rounded-xl px-4 py-3 ring-1', i === index || speaking === e.native ? 'bg-marigold-50 ring-marigold-300' : 'bg-stone-50 ring-stone-200')}
          >
            <button type="button" className="w-full text-left" onClick={() => void speak(e.native!, course.id)}>
              <NativeText expr={e} />
              <span className="text-sm text-stone-600">{e.english}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
