import { Link } from 'react-router-dom';
import { lessonsFor, levelById, levelsFor } from '../../data/curriculum';
import { courseList, courseOfId, type CourseId } from '../../data/courses';
import { expressionsFor } from '../../data/vocabulary';
import { sources } from '../../data/sources';
import { useCourse } from '../../progress/useCourse';
import { Mountains } from '../../components/common/Mountains';
import { ButtonLink, Card } from '../../components/common/ui';
import { useProgress } from '../../progress/ProgressContext';

const copy: Record<
  CourseId,
  { eyebrow: string; headline: string; outcomes: { icon: string; title: string; text: string }[]; audiences: string[]; honesty: string[] }
> = {
  garhwali: {
    eyebrow: 'गढ़वाली · the language of the Garhwal Himalaya',
    headline: 'Learn Garhwali, from your first word to real conversation.',
    outcomes: [
      { icon: '👋', title: 'Greet with respect', text: 'From namaskār and semanyā to greeting elders with pailāg.' },
      { icon: '🗣️', title: 'Hold simple conversations', text: 'Ask names, how people are, where things are — and say “I don’t know”.' },
      { icon: '🧩', title: 'Understand how sentences work', text: 'Verb-final word order, the forms of “to be”, negation and questions.' },
      { icon: '🏔️', title: 'Hear the valleys differ', text: 'See how Srinagaria, Tehriyali and Rathwali say the same thing differently.' },
    ],
    audiences: [
      'Born in Uttarakhand but never learned to speak Garhwali',
      'Garhwali families living outside the hills',
      'People from other states curious about the language',
      'Those who understand some Garhwali and want to speak it',
    ],
    honesty: [
      'Garhwali has no standard spelling and few modern teaching materials. Every word here comes from published sources — dictionaries, word lists, lessons by Garhwali writers — and each one shows them.',
      'No native speaker has reviewed this edition yet and there are no recordings yet. No device has a Garhwali computer voice, so the “hear it” button uses a Hindi voice and is labelled approximate: trust a speaker over it.',
    ],
  },
  nepali: {
    eyebrow: 'नेपाली · the language of Nepal and the eastern Himalaya',
    headline: 'Learn Nepali, from namaste to real conversation.',
    outcomes: [
      { icon: '🙏', title: 'Greet and be polite', text: 'Namaste, dhanyavād, and choosing between timī, tapāī̃ and hajur.' },
      { icon: '🗣️', title: 'Hold simple conversations', text: 'Ask names, how people are and where things are; order tea and dal bhat.' },
      { icon: '🧩', title: 'Understand how sentences work', text: 'Verb-last word order, the two verbs “to be” (ho and cha), postpositions and tense.' },
      { icon: '🏔️', title: 'Hear the hills differ', text: 'Standard Nepali, and the western dialects that differ from it.' },
    ],
    audiences: [
      'Children of Nepali families growing up abroad or in Indian cities',
      'Trekkers, volunteers and visitors to Nepal, Sikkim and Darjeeling',
      'Hindi speakers who want to understand their Nepali neighbours',
      'Anyone who understands some Nepali and wants to speak it',
    ],
    honesty: [
      'Nepali is standardised and well documented, so this course can be fuller than the Garhwali one. Every word still cites the dictionaries, phrasebooks and grammars it was checked against.',
      'No native speaker has reviewed this edition yet and there are no recordings yet. Where your device has a Nepali computer voice, the “hear it” button uses it; otherwise it falls back to a Hindi voice and says so.',
    ],
  },
};

export function HomePage() {
  const { state } = useProgress();
  const course = useCourse();
  const c = copy[course.id];
  const levels = levelsFor(course.id);
  const lessons = lessonsFor(course.id);
  const expressions = expressionsFor(course.id);
  const started = Object.keys(state.lessons).some((id) => courseOfId(id) === course.id);
  const sentenceCount = expressions.filter((e) => e.kind === 'sentence').length;
  const firstLesson = levelById[levels[0].id].lessonIds[0];
  const { outcomes, audiences } = c;

  return (
    <div className="-mx-4 -mt-6">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Mountains className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto max-w-6xl px-4 pb-40 pt-14 sm:pb-52 sm:pt-20">
          <p className="mb-3 inline-block rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-pine-700 ring-1 ring-pine-200">
            {c.eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">{c.headline}</h1>
          <p className="mt-4 max-w-xl text-lg text-stone-700">
            A structured, free course that works offline, needs no account, and shows you the source of every word it teaches.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={started ? '/learn' : `/lesson/${firstLesson}`} variant="accent" className="px-7 text-base">
              {started ? 'Continue learning' : 'Start learning — free'}
            </ButtonLink>
            <ButtonLink to="/about" variant="secondary" className="px-7 text-base">
              What is {course.name}?
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        {/* Courses */}
        <section aria-labelledby="choose-course">
          <h2 id="choose-course" className="text-3xl font-semibold">Two languages, one way of learning</h2>
          <p className="mt-2 text-stone-600">Switch at any time with the buttons at the top. Each language keeps its own levels and progress.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {courseList.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => course.setCourse(x.id)}
                aria-pressed={x.id === course.id}
                className={
                  'rounded-2xl bg-white p-5 text-left shadow-sm ring-2 transition ' +
                  (x.id === course.id ? 'ring-pine-500' : 'ring-stone-200 hover:ring-pine-300')
                }
              >
                <span className="deva block text-2xl text-stone-500">{x.nativeName}</span>
                <span className="mt-1 block text-xl font-semibold">{x.name}</span>
                <span className="mt-1 block text-sm text-stone-600">{x.tagline}</span>
                <span className="mt-3 block text-xs text-stone-500">
                  {levelsFor(x.id).length} levels · {lessonsFor(x.id).length} lessons · {expressionsFor(x.id).length} words &amp; phrases
                  {x.id === course.id ? ' · selected' : ''}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section>
          <h2 className="text-3xl font-semibold">What you will be able to do</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((o) => (
              <Card key={o.title}>
                <div className="text-3xl" aria-hidden>
                  {o.icon}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{o.title}</h3>
                <p className="mt-1 text-sm text-stone-600">{o.text}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Path preview */}
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">A path up the mountain</h2>
            <p className="mt-3 text-stone-600">
              {levels.length} levels and {lessons.length} lessons take you from the sounds of the language to proverbs and regional variation. Each
              lesson teaches a few items, explains how they work, then checks your understanding. Score 80% to move on; words you learn come back in
              spaced review.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <li className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
                <strong className="block text-2xl text-pine-700">{expressions.length}</strong>words & phrases
              </li>
              <li className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
                <strong className="block text-2xl text-pine-700">{sentenceCount}</strong>sourced sentences
              </li>
              <li className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
                <strong className="block text-2xl text-pine-700">{sources.filter((x) => (x.course ?? 'garhwali') === course.id).length}</strong>sources cited
              </li>
              <li className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
                <strong className="block text-2xl text-pine-700">0</strong>accounts needed
              </li>
            </ul>
          </div>
          <ol className="space-y-2">
            {levels.map((l) => (
              <li key={l.id} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-stone-200">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine-700 font-display font-semibold text-white">
                  {l.number}
                </span>
                <div>
                  <p className="font-semibold">{l.title}</p>
                  <p className="text-xs text-stone-500">{l.goal}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Honesty */}
        <section className="rounded-3xl bg-pine-700 p-8 text-white sm:p-10">
          <h2 className="text-3xl font-semibold text-white">Honest about what is known</h2>
          <div className="mt-4 grid gap-6 text-pine-50 md:grid-cols-3">
            <p>{c.honesty[0]}</p>
            <p>
              Each item carries a confidence level and a usage label such as <em>Commonly understood</em>, <em>Alternative form</em> or{' '}
              <em>Region-specific</em>. Nothing regional is presented as universal.
            </p>
            <p>{c.honesty[1]}</p>
          </div>
          <Link to="/sources" className="mt-6 inline-block font-semibold text-marigold-200 underline">
            See every source and the verification status →
          </Link>
        </section>

        {/* Audience */}
        <section>
          <h2 className="text-3xl font-semibold">Made for</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a} className="flex items-start gap-3 rounded-xl bg-white p-4 ring-1 ring-stone-200">
                <span className="text-pine-600" aria-hidden>
                  ✓
                </span>
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink to={started ? '/learn' : `/lesson/${firstLesson}`} className="px-7 text-base">
              {started ? 'Continue where you left off' : 'Begin Level 0'}
            </ButtonLink>
          </div>
        </section>
      </div>
    </div>
  );
}
