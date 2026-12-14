import { Link, useParams } from 'react-router-dom';
import { GrammarTopicView } from '../../components/lessons/Blocks';
import { ConfidenceBadge, Notice, PageHeader } from '../../components/common/ui';
import { lessons } from '../../data/curriculum';
import { grammarById, grammarFor } from '../../data/grammar';
import { courseOfId } from '../../data/courses';
import { useCourse, useFollowCourse } from '../../progress/useCourse';
import { NotFoundPage } from '../NotFoundPage';

export function GrammarPage() {
  const course = useCourse();
  const grammarTopics = grammarFor(course.id);
  return (
    <div>
      <PageHeader eyebrow="Grammar" title={`How ${course.name} works`}>
        Short, example-led notes. Each one is built from sentences found in sources and says honestly what is not yet documented.
      </PageHeader>
      <div className="mb-6">
        {course.id === 'garhwali' ? (
          <Notice tone="info">
            Garhwali grammar is described here as <strong>patterns observed in sources</strong>, not as rules from a reference grammar. Published
            grammars (for example by Govind Chatak, the Benjwals, or Prem Mohan Dobhal) were not available for this edition.
          </Notice>
        ) : (
          <Notice tone="info">
            Nepali has a standard written form and published reference grammars. These notes follow the forms of standard Nepali as summarised in
            the sources cited on each topic; spoken Nepali, and the western dialects, can differ.
          </Notice>
        )}
      </div>
      <ol className="grid gap-3 md:grid-cols-2">
        {grammarTopics.map((g, i) => (
          <li key={g.id}>
            <Link to={`/grammar/${g.id}`} className="block h-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 hover:ring-pine-300">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-stone-400">{i + 1}</span>
                <h2 className="text-lg font-semibold">{g.title}</h2>
              </div>
              <p className="mt-2 text-sm text-stone-600">{g.summary}</p>
              <div className="mt-3">
                <ConfidenceBadge level={g.confidence} />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function GrammarTopicPage() {
  const { topicId = '' } = useParams();
  const topic = grammarById[topicId];
  useFollowCourse(topicId, !!topic);
  if (!topic) return <NotFoundPage />;
  const grammarTopics = grammarFor(courseOfId(topic.id));
  const idx = grammarTopics.indexOf(topic);
  const prev = grammarTopics[idx - 1];
  const next = grammarTopics[idx + 1];
  const usedIn = lessons.filter((l) => l.grammarTopicIds?.includes(topic.id));
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/grammar" className="text-sm font-semibold text-pine-700">
        ← All grammar notes
      </Link>
      <GrammarTopicView topic={topic} asPage />
      {usedIn.length > 0 && (
        <p className="text-sm text-stone-600">
          Practised in:{' '}
          {usedIn.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ', '}
              <Link to={`/lesson/${l.id}`} className="text-pine-700 underline">
                {l.title}
              </Link>
            </span>
          ))}
        </p>
      )}
      <nav className="flex justify-between gap-3 text-sm font-semibold" aria-label="Grammar topics">
        {prev ? <Link to={`/grammar/${prev.id}`} className="text-pine-700">← {prev.title}</Link> : <span />}
        {next ? <Link to={`/grammar/${next.id}`} className="text-right text-pine-700">{next.title} →</Link> : <span />}
      </nav>
    </div>
  );
}
