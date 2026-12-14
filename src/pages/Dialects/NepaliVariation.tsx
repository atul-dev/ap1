import { Link } from 'react-router-dom';
import { Notice, PageHeader } from '../../components/common/ui';
import { SourceList } from '../../components/lessons/ExpressionCard';
import { useRoman } from '../../components/lessons/useRoman';
import { nepaliAlternativeSets, nepaliDialectGroups, nepaliRegisterTable } from '../../data/nepali/dialects';
import { expressionById } from '../../data/vocabulary';

export function NepaliVariation() {
  const roman = useRoman();
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Regional variation" title="Standard Nepali and its neighbours">
        This course teaches standard Nepali — the form used in schools, newspapers and broadcasting in Nepal, and by Nepali speakers in India. Here is
        how the language varies by place, and, just as important for learners, by politeness.
      </PageHeader>

      <Notice tone="info">
        Unlike Garhwali, Nepali has a standard written form, regulated in Nepal by the Nepal Academy. Speakers across Nepal, Sikkim, Darjeeling and
        the diaspora use and understand it. The western dialects listed below can be very different from it.
      </Notice>

      <section>
        <h2 className="text-2xl font-semibold">Dialects</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {nepaliDialectGroups.map((g) => (
            <article key={g.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <p className="mt-1 text-sm font-medium text-pine-700">{g.names.join(' · ')}</p>
              <p className="mt-2 text-sm text-stone-600">{g.notes}</p>
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer text-xs font-semibold text-pine-700">Sources</summary>
                <SourceList ids={g.sources} />
              </details>
            </article>
          ))}
        </div>
        <p className="mt-3 text-sm text-stone-600">
          The course does not teach dialect words: no source consulted gave reliable word lists for them. If you speak one of these dialects,
          contributions are welcome.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Variation by respect: four ways to say “you”</h2>
        <p className="mt-1 text-sm text-stone-600">
          In Nepali the biggest everyday variation is not by place but by who you are talking to. The pronoun and the verb ending both change.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-stone-200">
          <table className="w-full min-w-[34rem] bg-white text-left text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">“You”</th>
                <th className="px-4 py-3">“You are (fine)”</th>
                <th className="px-4 py-3">Used for</th>
              </tr>
            </thead>
            <tbody>
              {nepaliRegisterTable.rows.map((r) => (
                <tr key={r.level} className="border-t border-stone-100">
                  <td className="px-4 py-3 font-medium">{r.level}</td>
                  <td className="px-4 py-3 font-semibold text-pine-800">
                    <span className="deva" lang="ne-Deva">{r.pronoun}</span> <span lang="ne-Latn">{roman(r.pronounRoman)}</span>
                  </td>
                  <td className="px-4 py-3 text-pine-800">
                    <span className="deva" lang="ne-Deva">{r.verb}</span> <span lang="ne-Latn">{roman(r.verbRoman)}</span>
                  </td>
                  <td className="px-4 py-3 text-stone-600">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 text-xs text-stone-500">
          <SourceList ids={nepaliRegisterTable.sources} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Two words, one meaning</h2>
        <p className="mt-1 text-sm text-stone-600">Pairs you will meet in the course. Both are standard; the notes say how they differ.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {nepaliAlternativeSets.map((s) => (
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
    </div>
  );
}
