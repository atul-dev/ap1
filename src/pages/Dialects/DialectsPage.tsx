import { Link } from 'react-router-dom';
import { Notice, PageHeader } from '../../components/common/ui';
import { SourceList } from '../../components/lessons/ExpressionCard';
import { useRoman } from '../../components/lessons/useRoman';
import { alternativeSets, comparisons, districtNotes, varieties } from '../../data/dialects';
import { expressionById } from '../../data/vocabulary';
import { useCourse } from '../../progress/useCourse';
import { NepaliVariation } from './NepaliVariation';

export function DialectsPage() {
  const course = useCourse();
  return course.id === 'nepali' ? <NepaliVariation /> : <GarhwaliDialects />;
}

function GarhwaliDialects() {
  const roman = useRoman();
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Regional variation" title="One language, many valleys">
        Garhwali changes from valley to valley. This page shows what the sources actually document — and is clear about what they don’t.
      </PageHeader>

      <Notice tone="info">
        The districts of Garhwal are not the same thing as dialects. The well-known list of Garhwali dialects comes from George Grierson’s Linguistic
        Survey of India (1916), which grouped speech largely by administrative area. One secondary source says speakers of different
        varieties generally understand each other, and that the differences lie mostly in vocabulary, pronunciation and some verb forms.
      </Notice>

      <section>
        <h2 className="text-2xl font-semibold">Named varieties</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {varieties.map((v) => (
            <article key={v.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <h3 className="text-lg font-semibold">{v.name}</h3>
              {v.alsoCalled && <p className="text-xs text-stone-500">Also: {v.alsoCalled.join(', ')}</p>}
              <p className="mt-1 text-sm font-medium text-pine-700">{v.area}</p>
              <p className="mt-2 text-sm text-stone-600">{v.notes}</p>
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer text-xs font-semibold text-pine-700">Sources</summary>
                <SourceList ids={v.sources} />
              </details>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">The same sentence in three varieties</h2>
        <p className="mt-1 text-sm text-stone-600">These are the only side-by-side comparisons found in the sources consulted.</p>
        <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-stone-200">
          <table className="w-full min-w-[32rem] bg-white text-left text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3">Meaning</th>
                {['srinagaria', 'rathwali', 'tehriyali'].map((id) => (
                  <th key={id} className="px-4 py-3">
                    {varieties.find((v) => v.id === id)?.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisons.map((c) => (
                <tr key={c.id} className="border-t border-stone-100">
                  <td className="px-4 py-3 font-medium">{c.meaning}</td>
                  {['srinagaria', 'rathwali', 'tehriyali'].map((id) => (
                    <td key={id} className="px-4 py-3 font-semibold text-pine-800" lang="gbm-Latn">
                      {roman(c.forms.find((f) => f.varietyId === id)?.form ?? '—')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {comparisons.map((c) => c.notes && <p key={c.id} className="mt-2 text-sm text-stone-600">{c.notes}</p>)}
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Alternative words — region not documented</h2>
        <p className="mt-1 text-sm text-stone-600">
          Sources often list two or more words for one meaning without saying where each is used. The course shows both and labels the less common
          one “Alternative form”. If you know where a form is used, please tell us.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {alternativeSets.map((s) => (
            <li key={s.meaning} className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
              <p className="text-sm text-stone-500">{s.meaning}</p>
              <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-semibold text-pine-800">
                {s.ids.map((id) => (
                  <Link key={id} to={`/word/${id}`} className="underline decoration-pine-200">
                    {roman(expressionById[id].romanization)}
                  </Link>
                ))}
              </p>
              {s.note && <p className="mt-1 text-xs text-stone-500">{s.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">District by district</h2>
        <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-stone-200">
          {districtNotes.map((d) => (
            <div key={d.district} className="flex flex-col gap-1 border-b border-stone-100 bg-white px-4 py-3 last:border-0 sm:flex-row sm:gap-4">
              <p className="w-40 shrink-0 font-semibold">{d.district}</p>
              <p className="text-sm text-stone-600">{d.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
