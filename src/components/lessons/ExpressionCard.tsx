import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sourceById } from '../../data/sources';
import { expressionById } from '../../data/vocabulary';
import { useProgress } from '../../progress/ProgressContext';
import type { Expression } from '../../types/content';
import { displayRoman } from '../../utils/romanization';
import { safeExternalUrl } from '../../utils/safeUrl';
import { useRoman } from './useRoman';
import { Pronounce } from '../audio/AudioButton';
import { courseOfId } from '../../data/courses';
import { ConfidenceBadge, LabelBadge, VerifiedBadge } from '../common/ui';
import { cx } from '../common/helpers';


/** Large target-language display: Devanagari (if attested and enabled) plus romanisation. */
export function NativeText({ expr, size = 'md' }: { expr: Expression; size?: 'md' | 'lg' | 'xl' }) {
  const { state } = useProgress();
  const roman = displayRoman(expr.romanization, state.settings.romanization);
  const showDeva = state.settings.showDevanagari && expr.native;
  const romanSize = size === 'xl' ? 'text-3xl sm:text-4xl' : size === 'lg' ? 'text-2xl' : 'text-lg';
  const lang = courseOfId(expr.id) === 'nepali' ? 'ne' : 'gbm';
  return (
    <div lang={lang}>
      <div className={cx('font-semibold text-pine-800', romanSize)} lang={`${lang}-Latn`}>
        {roman}
      </div>
      {showDeva && (
        <div className={cx('deva text-stone-600', size === 'md' ? 'text-base' : 'text-xl')} lang={`${lang}-Deva`}>
          {expr.native}
        </div>
      )}
    </div>
  );
}

export function SourceList({ ids }: { ids: string[] }) {
  return (
    <ul className="space-y-1 text-xs text-stone-600">
      {ids.map((id) => {
        const s = sourceById[id];
        if (!s) return null;
        return (
          <li key={id}>
            {safeExternalUrl(s.url) ? (
              <a href={safeExternalUrl(s.url)!} target="_blank" rel="noopener noreferrer" className="underline decoration-stone-300 hover:text-pine-700">
                {s.author ? `${s.author}, ` : ''}
                {s.title}
              </a>
            ) : (
              <span>
                {s.author ? `${s.author}, ` : ''}
                {s.title}
              </span>
            )}
            {s.publisher ? ` — ${s.publisher}` : ''}
            {s.year ? ` (${s.year})` : ''}
            <span className="ml-1 text-stone-400">· reliability: {s.reliability}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** The standard presentation of a course item: text, meaning, labels and provenance. */
export function ExpressionCard({ expr, compact = false }: { expr: Expression; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const roman = useRoman();
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70 sm:p-5" data-testid="expression-card">
      <div className="flex items-start gap-3">
        <Pronounce expressionId={expr.id} text={expr.native} />
        <div className="min-w-0 flex-1">
          <NativeText expr={expr} size={compact ? 'md' : 'lg'} />
          <p className="mt-1 text-stone-800">{expr.english}</p>
          {expr.literal && expr.kind === 'sentence' && (
            <p className="mt-0.5 text-sm italic text-stone-500">Literally: {roman(expr.literal)}</p>
          )}
          {expr.pronunciation && !compact && <p className="mt-1 text-sm text-stone-500" title="Approximate English respelling based on the romanisation, not on a recording">🗣 <span className="sr-only">Approximate pronunciation: </span>{expr.pronunciation} <span className="text-xs text-stone-400">(approx.)</span></p>}
        </div>
      </div>

      {!compact && expr.usage && <p className="mt-3 text-sm text-stone-600">{expr.usage}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <LabelBadge label={expr.label} dialect={expr.dialect} />
        <ConfidenceBadge level={expr.confidence} />
        <VerifiedBadge verified={expr.verified} />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="ml-auto text-xs font-semibold text-pine-700 hover:underline"
          aria-expanded={open}
        >
          {open ? 'Hide details' : 'Sources & notes'}
        </button>
      </div>

      {open && (
        <div className="animate-pop mt-3 space-y-3 rounded-xl bg-stone-50 p-3 text-sm">
          {expr.sourceSpellings?.length ? (
            <p>
              <span className="font-semibold">As written in sources: </span>
              <span className="text-stone-600">{expr.sourceSpellings.join(' · ')}</span>
            </p>
          ) : null}
          {!expr.native && (
            <p className="text-stone-500">No source consulted printed this in Devanagari, so none is shown.</p>
          )}
          {expr.alternatives?.length ? (
            <p>
              <span className="font-semibold">Other forms: </span>
              {expr.alternatives.map((id, i) => (
                <span key={id}>
                  {i > 0 && ', '}
                  <Link to={`/word/${id}`} className="text-pine-700 underline">
                    {roman(expressionById[id]?.romanization ?? id)}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
          {expr.flags?.length ? (
            <div>
              <p className="font-semibold">Open questions for native speakers</p>
              <ul className="ml-4 list-disc text-stone-600">
                {expr.flags.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <p className="font-semibold">Sources</p>
            <SourceList ids={expr.sources} />
          </div>
          <Link to={`/word/${expr.id}`} className="inline-block text-xs font-semibold text-pine-700 underline">
            Open word page
          </Link>
        </div>
      )}
    </article>
  );
}
