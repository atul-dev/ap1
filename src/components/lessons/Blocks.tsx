import { Link } from 'react-router-dom';
import { conversationById } from '../../data/conversations';
import { expressionById } from '../../data/vocabulary';
import type { Block, GrammarTopic, Table } from '../../types/content';
import { Pronounce } from '../audio/AudioButton';
import { ConfidenceBadge, Notice } from '../common/ui';
import { ExpressionCard, NativeText, SourceList } from './ExpressionCard';
import { useRoman } from './useRoman';

export function DataTable({ table }: { table: Table }) {
  const roman = useRoman();
  const hasHeader = table.headers.some((h) => h.trim());
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-stone-200">
      <table className="w-full min-w-[20rem] border-collapse bg-white text-left text-sm">
        {table.caption && <caption className="bg-stone-100 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">{table.caption}</caption>}
        {hasHeader && (
          <thead className="bg-stone-50 text-stone-600">
            <tr>
              {table.headers.map((h, i) => (
                <th key={i} scope="col" className="px-3 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-t border-stone-100">
              {row.map((cell, j) => (
                <td key={j} className={j === 0 ? 'px-3 py-2 font-medium text-pine-800' : 'px-3 py-2 text-stone-700'}>
                  {roman(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Breakdown({ expressionId, parts }: { expressionId: string; parts: { form: string; gloss: string }[] }) {
  const roman = useRoman();
  const e = expressionById[expressionId];
  return (
    <figure className="rounded-2xl bg-pine-700 p-5 text-white shadow-sm">
      <figcaption className="mb-3 text-xs font-semibold uppercase tracking-widest text-pine-200">How the sentence works</figcaption>
      <div className="flex flex-wrap gap-2" lang="gbm-Latn">
        {parts.map((p, i) => (
          <div key={i} className="rounded-xl bg-white/10 px-3 py-2 text-center">
            <div className="text-lg font-semibold">{roman(p.form)}</div>
            <div className="text-xs text-pine-100">{p.gloss}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-pine-100">= “{e.english}”</p>
    </figure>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <p className="leading-relaxed text-stone-700">{block.text}</p>;
    case 'tip':
      return <Notice tone="tip">{block.text}</Notice>;
    case 'caution':
      return <Notice tone="caution">{block.text}</Notice>;
    case 'table':
      return <DataTable table={block.table} />;
    case 'breakdown':
      return <Breakdown expressionId={block.expressionId} parts={block.parts} />;
    case 'examples':
      return (
        <div className="space-y-3">
          {block.title && <h3 className="text-lg font-semibold">{block.title}</h3>}
          <div className="grid gap-3 sm:grid-cols-2">
            {block.ids.map((id) => (
              <ExpressionCard key={id} expr={expressionById[id]} />
            ))}
          </div>
        </div>
      );
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

export function GrammarTopicView({
  topic,
  showLink = false,
  asPage = false,
}: {
  topic: GrammarTopic;
  showLink?: boolean;
  /** Render the title as the page's h1 (stand-alone grammar page). */
  asPage?: boolean;
}) {
  const Heading = asPage ? 'h1' : 'h2';
  return (
    <section className="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70">
      <div className="flex flex-wrap items-center gap-2">
        <Heading className="text-2xl font-semibold">{topic.title}</Heading>
        <ConfidenceBadge level={topic.confidence} />
      </div>
      <p className="text-stone-600">{topic.summary}</p>
      <Blocks blocks={topic.blocks} />
      {topic.openQuestions?.length ? (
        <div className="rounded-xl bg-stone-50 p-4 text-sm">
          <p className="font-semibold">Not yet documented</p>
          <ul className="ml-4 mt-1 list-disc text-stone-600">
            {topic.openQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <details className="text-sm">
        <summary className="cursor-pointer font-semibold text-pine-700">Sources for this topic</summary>
        <div className="mt-2">
          <SourceList ids={topic.sources} />
        </div>
      </details>
      {showLink && (
        <Link to={`/grammar/${topic.id}`} className="text-sm font-semibold text-pine-700 underline">
          Open in Grammar
        </Link>
      )}
    </section>
  );
}

export function AssembledNotice() {
  return (
    <Notice tone="info">
      This dialogue was <strong>assembled by the course</strong> from individually sourced phrases to show how they fit together. It is not a
      transcript of a real conversation.
    </Notice>
  );
}

export function DialogueView({ conversationId, upTo }: { conversationId: string; upTo?: number }) {
  const conv = conversationById[conversationId];
  const turns = upTo === undefined ? conv.turns : conv.turns.slice(0, upTo);
  return (
    <div className="space-y-3" data-testid="dialogue">
      <p className="text-sm text-stone-500">{conv.situation}</p>
      <ol className="space-y-3">
        {turns.map((t, i) => {
          const e = expressionById[t.expressionId];
          const isA = t.speaker === 'A';
          return (
            <li key={i} className={isA ? 'flex justify-start' : 'flex justify-end'}>
              <div
                className={
                  'max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ' +
                  (isA ? 'rounded-bl-sm bg-white ring-1 ring-stone-200' : 'rounded-br-sm bg-pine-50 ring-1 ring-pine-200')
                }
              >
                <div className="mb-1 text-xs font-semibold text-stone-500">
                  {conv.speakers[t.speaker]}
                  {t.note && <span className="font-normal italic"> — {t.note}</span>}
                </div>
                <div className="flex items-start gap-2">
                  <Pronounce expressionId={e.id} text={e.native} size="sm" />
                  <div>
                    <NativeText expr={e} />
                    <div className="text-sm text-stone-600">{e.english}</div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
