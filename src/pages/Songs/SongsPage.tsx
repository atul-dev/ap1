import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { SpeakButton } from '../../components/audio/SpeakButton';
import { Card, Notice, PageHeader } from '../../components/common/ui';
import { SourceList } from '../../components/lessons/ExpressionCard';
import { useRoman } from '../../components/lessons/useRoman';
import { songsFor } from '../../data/songs';
import { useProgress } from '../../progress/ProgressContext';
import { useCourse } from '../../progress/useCourse';
import type { Song, SongPhrase } from '../../types/content';

const kindLabel: Record<Song['kind'], string> = {
  'folk song': 'Folk song',
  'national anthem': 'National anthem',
  'song tradition': 'Song tradition',
  singer: 'Singer',
  genre: 'Kind of song',
};

export function SongsPage() {
  const course = useCourse();
  const list = songsFor(course.id);
  return (
    <div>
      <PageHeader eyebrow="Songs" title="Songs and their phrases">
        Well-loved {course.name} songs and song traditions, with the meaning of short phrases from them. Tap 〰 to hear a phrase, then
        listen to the song itself and see if you can catch it.
      </PageHeader>
      <div className="mb-6 space-y-3">
        <Notice tone="info">
          Songs keep their copyright, so this page quotes only a title or a line and explains it; it never prints whole lyrics. Every fact
          and translation comes from the source listed with it. Where a source gives no translation, the course explains only the words it
          can confirm and says what is still unknown — ask a speaker for the rest.
        </Notice>
      </div>

      <nav aria-label="Songs on this page" className="mb-6 flex flex-wrap gap-2">
        {list.map((s) => (
          <a key={s.id} href={`#/songs#${s.id}`} onClick={(e) => jump(e, s.id)} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-stone-200 hover:ring-pine-300">
            {s.title}
          </a>
        ))}
      </nav>

      <div className="space-y-6">
        {list.map((s) => (
          <SongCard key={s.id} song={s} courseLang={course.langCode} />
        ))}
      </div>
    </div>
  );
}

/** In-page jump that keeps the hash router's route. */
function jump(e: MouseEvent, id: string) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SongCard({ song, courseLang }: { song: Song; courseLang: string }) {
  const lang = song.langCode ?? courseLang;
  return (
    <Card id={song.id}>
      <article data-testid="song" data-song={song.id} className="space-y-4">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="rounded-full bg-pine-50 px-2 py-0.5 text-pine-800">{kindLabel[song.kind]}</span>
            {song.language && (
              <span className="rounded-full bg-marigold-50 px-2 py-0.5 normal-case tracking-normal text-marigold-800" data-testid="song-language">
                {song.language}
              </span>
            )}
          </div>
          <h2 className="mt-2 text-2xl font-semibold">{song.title}</h2>
          {song.nativeTitle && (
            <p className="deva text-xl text-stone-600" lang={`${lang}-Deva`}>
              {song.nativeTitle}
            </p>
          )}
          {song.englishTitle && <p className="text-stone-600">“{song.englishTitle}”</p>}
          {song.credits && <p className="mt-1 text-sm text-stone-500">{song.credits}</p>}
        </header>

        <div className="space-y-2 text-stone-700">
          {song.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <section>
          <h3 className="text-lg font-semibold">Phrases and what they mean</h3>
          <ul className="mt-2 space-y-3">
            {song.phrases.map((p, i) => (
              <Phrase key={i} songId={song.id} phrase={p} lang={lang} />
            ))}
          </ul>
        </section>

        {song.alsoKnown && (
          <section>
            <h3 className="text-lg font-semibold">Also by this singer</h3>
            <p className="text-sm text-stone-500">Titles as the source gives them, in Roman letters; it does not translate them.</p>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
              {song.alsoKnown.map((a) => (
                <li key={a.title} className="rounded-lg bg-stone-50 px-2 py-1 ring-1 ring-stone-200">
                  <span className="font-medium">{a.title}</span>
                  {a.note && <span className="text-stone-500"> — {a.note}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <details className="text-sm">
          <summary className="cursor-pointer text-stone-600">Sources</summary>
          <div className="mt-2">
            <SourceList ids={song.sources} />
          </div>
        </details>
      </article>
    </Card>
  );
}

function Phrase({ songId, phrase, lang }: { songId: string; phrase: SongPhrase; lang: string }) {
  const roman = useRoman();
  const { state } = useProgress();
  const showDeva = state.settings.showDevanagari && phrase.native;
  return (
    <li className="rounded-xl bg-stone-50 p-4 ring-1 ring-stone-200" data-testid="song-phrase">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1" lang={lang}>
          {showDeva && (
            <p className="deva text-xl font-semibold text-pine-800" lang={`${lang}-Deva`}>
              {phrase.native}
            </p>
          )}
          <p className={showDeva ? 'text-stone-600' : 'text-lg font-semibold text-pine-800'} lang={`${lang}-Latn`}>
            {roman(phrase.romanization)}
          </p>
        </div>
        {phrase.native && <SpeakButton expressionId={songId} text={phrase.native.replace(/…/g, ' ')} size="sm" />}
      </div>
      <p className="mt-2">
        <span className="font-medium">{phrase.english}</span>
      </p>
      <p className="mt-1 text-xs text-stone-500" data-testid="phrase-translation" data-translation={phrase.translation}>
        {phrase.translation === 'source' ? 'Translation from the source' : 'Word-by-word reading by the course, not a translation from the source'}
      </p>
      {phrase.words && phrase.words.length > 0 && (
        <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
          {phrase.words.map((w) => (
            <div key={w.native} className="contents">
              <dt className="font-medium" lang={lang}>
                <span className="deva" lang={`${lang}-Deva`}>
                  {w.native}
                </span>{' '}
                <span className="text-stone-500" lang={`${lang}-Latn`}>
                  {roman(w.romanization)}
                </span>
              </dt>
              <dd className="text-stone-700">
                {w.english}
                {w.expressionId && (
                  <>
                    {' · '}
                    <Link to={`/word/${w.expressionId}`} className="text-pine-700 underline decoration-pine-300">
                      in the course
                    </Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {phrase.note && <p className="mt-2 text-sm text-stone-600">{phrase.note}</p>}
    </li>
  );
}
