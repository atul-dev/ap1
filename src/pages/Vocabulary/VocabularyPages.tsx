import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExpressionCard } from '../../components/lessons/ExpressionCard';
import { useRoman } from '../../components/lessons/useRoman';
import { PageHeader } from '../../components/common/ui';
import { cx } from '../../components/common/helpers';
import { lessons } from '../../data/curriculum';
import { categoryLabels, expressionById, expressionsFor } from '../../data/vocabulary';
import { useCourse, useFollowCourse } from '../../progress/useCourse';
import { useProgress } from '../../progress/ProgressContext';
import { strength } from '../../services/srs';
import type { Category, Confidence } from '../../types/content';
import { toSimpleRoman } from '../../utils/romanization';
import { NotFoundPage } from '../NotFoundPage';

const norm = (s: string) => toSimpleRoman(s.toLowerCase()).normalize('NFD').replace(/[̀-ͯ]/g, '');

export function VocabularyPage() {
  const { state } = useProgress();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [conf, setConf] = useState<Confidence | 'all'>('all');
  const [onlyLearned, setOnlyLearned] = useState(false);
  const course = useCourse();
  const expressions = useMemo(() => expressionsFor(course.id), [course.id]);

  const categories = useMemo(() => [...new Set(expressions.map((e) => e.category))], [expressions]);
  const filtered = useMemo(() => {
    const nq = norm(q.trim());
    return expressions.filter(
      (e) =>
        (cat === 'all' || e.category === cat) &&
        (conf === 'all' || e.confidence === conf) &&
        (!onlyLearned || state.cards[e.id]) &&
        (!nq || norm(e.english).includes(nq) || norm(e.romanization).includes(nq) || (e.native ?? '').includes(q.trim())),
    );
  }, [q, cat, conf, onlyLearned, state.cards, expressions]);

  return (
    <div>
      <PageHeader eyebrow="Vocabulary" title="Words and phrases">
        Every {course.name} item in the course, with its sources. Search in English, Roman letters (with or without accents) or Devanagari.
      </PageHeader>

      <div className="sticky top-16 z-20 -mx-4 mb-5 space-y-3 bg-stone-50/95 px-4 py-3 backdrop-blur">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={course.id === 'nepali' ? 'Search: water, pani, पानी…' : 'Search: water, pani, पाणी…'}
          className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-stone-200 focus:outline-none focus:ring-2 focus:ring-pine-400"
          aria-label="Search vocabulary"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(['all', ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cx(
                'shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ring-1',
                cat === c ? 'bg-pine-700 text-white ring-pine-700' : 'bg-white text-stone-600 ring-stone-200',
              )}
            >
              {c === 'all' ? 'All' : categoryLabels[c]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <label className="flex items-center gap-2">
            Confidence
            <select
              value={conf}
              onChange={(e) => setConf(e.target.value as Confidence | 'all')}
              className="rounded-lg bg-white px-2 py-1 ring-1 ring-stone-200"
            >
              <option value="all">Any</option>
              <option value="high">Well attested</option>
              <option value="medium">Attested</option>
              <option value="low">Needs checking</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={onlyLearned} onChange={(e) => setOnlyLearned(e.target.checked)} className="h-4 w-4 accent-pine-600" />
            Only words I have learned
          </label>
          <span className="ml-auto text-stone-500" data-testid="vocab-count">
            {filtered.length} item{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((e) => (
          <div key={e.id} className="relative">
            <ExpressionCard expr={e} compact />
            {state.cards[e.id] && (
              <span className="absolute right-3 top-3 rounded-full bg-pine-50 px-2 py-0.5 text-[11px] font-semibold text-pine-700">
                {strength(state.cards[e.id])}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function WordPage() {
  const { id = '' } = useParams();
  const roman = useRoman();
  const e = expressionById[id];
  useFollowCourse(id, !!e);
  if (!e) return <NotFoundPage />;
  const taughtIn = lessons.filter((l) => l.newItems.includes(id));
  const practisedIn = lessons.filter((l) => l.reviewItems?.includes(id));
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/vocabulary" className="text-sm font-semibold text-pine-700">
        ← Vocabulary
      </Link>
      <PageHeader eyebrow={categoryLabels[e.category]} title={roman(e.romanization)} />
      <ExpressionCard expr={e} />
      <dl className="grid gap-3 rounded-2xl bg-white p-5 text-sm ring-1 ring-stone-200 sm:grid-cols-2">
        <div>
          <dt className="font-semibold">Type</dt>
          <dd className="text-stone-600">{e.partOfSpeech ?? e.kind}</dd>
        </div>
        <div>
          <dt className="font-semibold">Devanagari</dt>
          <dd className="deva text-stone-600">{e.native ?? 'Not attested in the sources consulted'}</dd>
        </div>
        <div>
          <dt className="font-semibold">Taught in</dt>
          <dd className="text-stone-600">
            {taughtIn.length
              ? taughtIn.map((l) => (
                  <Link key={l.id} to={`/lesson/${l.id}`} className="text-pine-700 underline">
                    {l.title}
                  </Link>
                ))
              : 'Reference only'}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Practised again in</dt>
          <dd className="text-stone-600">{practisedIn.map((l) => l.title).join(', ') || '—'}</dd>
        </div>
      </dl>
      <p className="text-sm text-stone-500">
        Spotted a mistake or know a regional form? See <Link to="/settings#contribute" className="text-pine-700 underline">how to contribute</Link>.
      </p>
    </div>
  );
}
