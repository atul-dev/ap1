import { Link } from 'react-router-dom';
import { ButtonLink, Card, Notice, PageHeader } from '../../components/common/ui';
import { DataTable } from '../../components/lessons/Blocks';
import { SourceList } from '../../components/lessons/ExpressionCard';
import { grammarById } from '../../data/grammar';
import { sources as allSources } from '../../data/sources';
import { expressionsFor } from '../../data/vocabulary';
import type { Block } from '../../types/content';
import { useCourse } from '../../progress/useCourse';
import { courses } from '../../data/courses';
import { lessonsFor } from '../../data/curriculum';

export function AboutPage() {
  const course = useCourse();
  return course.id === 'nepali' ? <NepaliAbout /> : <GarhwaliAbout />;
}

function NepaliAbout() {
  const sounds = grammarById['ne-gr-sounds'].blocks.find((b): b is Extract<Block, { type: 'table' }> => b.type === 'table');
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader eyebrow="About" title="About Nepali">
        Nepali (नेपाली) is the official language of Nepal and a shared language across the central and eastern Himalaya.
      </PageHeader>
      <section className="space-y-3 text-stone-700">
        <p>
          Nepali is an Indo-Aryan language of the Eastern Pahari group — a relative of Garhwali and Kumaoni to the west, and of Hindi to the south.
          About 19 million people speak it as a first language and another 13.5 million as a second language. It is the sole official language of
          Nepal, one of the scheduled languages of India, and an official language of Sikkim and the Darjeeling hills.
        </p>
        <p>
          Unlike Garhwali, Nepali has a standard written form, regulated by the Nepal Academy, and it is the language of schools and media across
          Nepal. Its grammar is notable for verbs that change with the respect you show the person you are talking to or about.
        </p>
        <p>
          Dialects in the far west and in Karnali can be very different from the standard. See{' '}
          <Link to="/dialects" className="font-semibold text-pine-700 underline">Regional variation</Link>.
        </p>
      </section>
      <section id="romanisation" className="scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Reading the course romanisation</h2>
        <p className="text-stone-700">
          Every word is shown in Devanagari and in one consistent Roman spelling. Switch to a simpler style without accents in{' '}
          <Link to="/settings" className="font-semibold text-pine-700 underline">Settings</Link>.
        </p>
        {sounds && <DataTable table={sounds.table} />}
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">How reliable is this course?</h2>
        <Notice tone="caution">
          No native speaker has yet reviewed the Nepali course, so every item is labelled <strong>Not yet verified</strong>. Each word was checked
          against Wiktionary, sentences come from the Wikivoyage phrasebook and from Wikipedia’s grammar of Nepali, and every item links to its sources.
        </Notice>
      </section>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to={`/lesson/${lessonsFor('nepali')[0].id}`}>Start with Level 0</ButtonLink>
        <ButtonLink to="/sources" variant="secondary">Sources & verification</ButtonLink>
      </div>
    </div>
  );
}

function GarhwaliAbout() {
  const sounds = grammarById['gr-sounds'].blocks.find((b): b is Extract<Block, { type: 'table' }> => b.type === 'table');
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader eyebrow="About" title="About Garhwali">
        Garhwali (गढ़वाली) is the language of the Garhwal region of Uttarakhand, in the Indian Himalayas.
      </PageHeader>

      <section className="space-y-3 text-stone-700">
        <p>
          Garhwali belongs to the Central Pahari (“hill”) group of the Indo-Aryan languages, alongside its closest relative, Kumaoni. It shares a lot
          with Hindi — word order, many words, the Devanagari script — but it has its own sounds (such as the retroflex ḷ), its own everyday words
          (kakh “where”, ho “yes”, pāṇī “water”) and its own grammar.
        </p>
        <p>
          The 2011 Census of India recorded about 2.48 million speakers. UNESCO’s atlas lists the language as “vulnerable”, and many younger people
          in Garhwali families — especially those who grew up in cities — understand some Garhwali but do not speak it.
        </p>
        <p>
          Speech varies across the region. The variety around Srinagar (Pauri district), called Srinagaria, is usually described as the standard
          literary form. See <Link to="/dialects" className="font-semibold text-pine-700 underline">Regional variation</Link>.
        </p>
      </section>

      <section id="romanisation" className="scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Reading the course romanisation</h2>
        <p className="text-stone-700">
          Garhwali spelling is not standardised, and sources write the same word in different ways. The course uses one consistent Roman spelling.
          You can switch to a simpler style without accents in <Link to="/settings" className="font-semibold text-pine-700 underline">Settings</Link>.
        </p>
        {sounds && <DataTable table={sounds.table} />}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">How reliable is this course?</h2>
        <Notice tone="caution">
          No native speaker has yet reviewed this edition. Every item is labelled <strong>Not yet verified</strong> until one does. The content is
          drawn from published word lists, phrasebooks, encyclopaedias and lessons by Garhwali writers, and each item links to its sources.
        </Notice>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card>
            <p className="font-semibold text-pine-700">Well attested</p>
            <p className="text-sm text-stone-600">Two or more independent sources agree, at least one of them a reference-quality source.</p>
          </Card>
          <Card>
            <p className="font-semibold text-marigold-600">Attested</p>
            <p className="text-sm text-stone-600">One reasonably reliable source, or several weaker ones agree.</p>
          </Card>
          <Card>
            <p className="font-semibold text-buransh-600">Needs checking</p>
            <p className="text-sm text-stone-600">A single weaker source. Use with care and confirm with a speaker.</p>
          </Card>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/lesson/l0-what">Start with Level 0</ButtonLink>
        <ButtonLink to="/sources" variant="secondary">
          Sources & verification
        </ButtonLink>
      </div>
    </div>
  );
}

export function SourcesPage() {
  const course = useCourse();
  const expressions = expressionsFor(course.id);
  const sources = allSources.filter((s) => (s.course ?? 'garhwali') === course.id);
  const counts = {
    total: expressions.length,
    high: expressions.filter((e) => e.confidence === 'high').length,
    medium: expressions.filter((e) => e.confidence === 'medium').length,
    low: expressions.filter((e) => e.confidence === 'low').length,
    verified: expressions.filter((e) => e.verified).length,
    deva: expressions.filter((e) => e.native).length,
  };
  const used = (id: string) => expressions.filter((e) => e.sources.includes(id)).length;
  const groups: [string, typeof sources][] = course.id === 'nepali' ? [['Sources', sources]] : [
    ['Reference works and databases', sources.filter((s) => ['encyclopedia', 'wordlist', 'database', 'academic', 'census'].includes(s.kind))],
    ['Lessons by Garhwali writers', sources.filter((s) => s.kind === 'lesson-series' || s.id === 'emag-kukreti')],
    [
      'Phrasebooks, dictionaries and websites',
      sources.filter((s) => ['phrasebook', 'dictionary', 'website', 'blog'].includes(s.kind) && s.id !== 'emag-kukreti'),
    ],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <PageHeader eyebrow="Transparency" title="Sources and verification">
        Where every {course.name} word in this course comes from, and how far it can be trusted.
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ['Items', counts.total],
          ['Well attested', counts.high],
          ['Attested', counts.medium],
          ['Needs checking', counts.low],
          ['With Devanagari', counts.deva],
          ['Speaker-verified', counts.verified],
        ].map(([k, v]) => (
          <Card key={k as string} className="p-4">
            <p className="text-xs text-stone-500">{k}</p>
            <p className="text-2xl font-semibold text-pine-700">{v}</p>
          </Card>
        ))}
      </div>

      {course.id === 'nepali' ? (
        <Notice tone="caution">
          <strong>Limitations of this edition.</strong> The Nepali course was built from openly available references: Wikipedia’s articles on the
          language and its grammar (which summarise published grammars), the Wikivoyage phrasebook, and Wiktionary, against which every word was
          checked (see <code>research/NEPALI_WORD_CHECK.md</code>). Printed textbooks were not consulted and no native speaker has reviewed it yet.
          Where the phrasebook printed only Roman letters, the course wrote the standard Devanagari spelling and marks those items “medium”
          confidence. Nothing was machine-translated. Dialogues are assembled from attested lines and labelled as such.
        </Notice>
      ) : (
      <Notice tone="caution">
        <strong>Limitations of this edition.</strong> Research could read search-engine extracts of most online sources but not always full pages,
        and printed grammars and dictionaries were not available. No native speaker has reviewed the content. Nothing has been machine-translated,
        and no Garhwali sentence was composed by the course: sentences appear exactly as found in sources, with spelling regularised only for long
        vowels. Dialogues are assembled from those sentences and labelled as such.
      </Notice>
      )}

      {groups.map(([title, list]) => (
        <section key={title}>
          <h2 className="text-2xl font-semibold">{title}</h2>
          <ul className="mt-3 space-y-2">
            {list.map((s) => (
              <li key={s.id} className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
                <SourceList ids={[s.id]} />
                <p className="mt-1 text-xs text-stone-500">
                  Used for {used(s.id)} item{used(s.id) === 1 ? '' : 's'} ·{' '}
                  {s.access === 'search-extract' ? 'read via search extracts' : s.access === 'bibliographic-only' ? 'cited, not consulted directly' : 'read in full'}
                  {s.notes ? ` · ${s.notes}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {course.id === 'garhwali' && (
      <section>
        <h2 className="text-2xl font-semibold">Not used</h2>
        <p className="mt-2 text-sm text-stone-600">
          Some resources were examined and deliberately excluded: an online Python “Garhwali language library” claiming millions of generated word
          forms without documented verification, AI-generated encyclopaedia articles, and automatic “Garhwali translators”. The full research notes,
          including conflicts between sources, are in <code>research/RESEARCH_NOTES.md</code> in the project.
        </p>
      </section>
      )}
    </div>
  );
}

export function MorePage() {
  const course = useCourse();
  const name = courses[course.id].name;
  const links = [
    { to: '/grammar', t: 'Grammar', d: `How ${name} sentences work`, i: '🧩' },
    { to: '/conversations', t: 'Conversations', d: 'Dialogues to study and role-play', i: '💬' },
    { to: '/listening', t: 'Listening', d: 'Computer voice, recordings and pronunciation', i: '🎧' },
    { to: '/songs', t: 'Songs', d: 'Well-loved songs and what their phrases mean', i: '🎶' },
    { to: '/dialects', t: course.variationTitle, d: course.id === 'nepali' ? 'Dialects and the ladder of respect' : 'Srinagaria, Tehriyali, Rathwali…', i: '🏔️' },
    { to: '/progress', t: 'Progress', d: 'XP, streaks and badges', i: '📈' },
    { to: '/about', t: `About ${name}`, d: 'The language and this course', i: 'ℹ️' },
    { to: '/sources', t: 'Sources & verification', d: 'Where every word comes from', i: '📚' },
    { to: '/settings', t: 'Settings', d: 'Display, data, contributing', i: '⚙️' },
  ];
  return (
    <div>
      <PageHeader title="More" />
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-stone-200 hover:ring-pine-300">
            <span className="text-2xl" aria-hidden>
              {l.i}
            </span>
            <span>
              <span className="block font-semibold">{l.t}</span>
              <span className="block text-sm text-stone-500">{l.d}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
