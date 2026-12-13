import { Link } from 'react-router-dom';
import { useAudio } from '../../components/audio/AudioContext';
import { ButtonLink, EmptyState, Notice, PageHeader } from '../../components/common/ui';
import { ExpressionCard } from '../../components/lessons/ExpressionCard';
import { expressionById, expressions } from '../../data/vocabulary';

export function ListeningPage() {
  const { recordings, loaded } = useAudio();
  const withAudio = recordings.map((r) => expressionById[r.expressionId]).filter(Boolean);
  const coverage = expressions.length ? withAudio.length / expressions.length : 0;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Listening" title="Hear Garhwali">
        Pronunciation is learned by ear. This page collects every authentic recording in the course.
      </PageHeader>

      <Notice tone="caution">
        <strong>No recordings yet.</strong> During research no openly licensed, attributed recordings of native speakers saying these words were
        found. Rather than use a computer voice that would teach the wrong sounds, every item is marked “Audio not yet available”. The course is
        built so recordings can be added at any time without changing code.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="text-sm text-stone-500">Recordings</p>
          <p className="text-3xl font-semibold text-pine-700" data-testid="recording-count">
            {loaded ? recordings.length : '…'}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="text-sm text-stone-500">Items in the course</p>
          <p className="text-3xl font-semibold text-pine-700">{expressions.length}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="text-sm text-stone-500">Audio coverage</p>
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
        <EmptyState title="Listening practice will appear here" icon="🎧">
          <p>
            Once recordings are added, lessons automatically include “listen and choose the meaning” exercises, and this page lists every recorded
            word.
          </p>
          <p className="mt-2">
            In the meantime, use the pronunciation guide in <Link to="/lesson/l0-sounds" className="font-semibold text-pine-700 underline">The sounds of
            Garhwali</Link> and listen to speakers around you.
          </p>
        </EmptyState>
      )}

      <section className="rounded-2xl bg-white p-5 ring-1 ring-stone-200" id="record">
        <h2 className="text-xl font-semibold">Can you help?</h2>
        <p className="mt-2 text-stone-600">
          If you are a Garhwali speaker, recordings of you (or an elder in your family, with their permission) saying the course’s words would make
          this course far better. Each recording is credited with the speaker’s name, home area and licence.
        </p>
        <ButtonLink to="/settings#contribute" variant="secondary" className="mt-4">
          How to contribute recordings
        </ButtonLink>
      </section>
    </div>
  );
}
