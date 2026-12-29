# Garhwali and Nepali — free courses in two Himalayan languages

Structured, offline-capable courses for learning **Garhwali (गढ़वाली)** and **Nepali (नेपाली)**, from
first sounds to everyday conversation. Both use the same ten levels, lesson format and practice. They
need no account and no paid services. Every word shows where it comes from and how well it is attested.
Switch course with the Garhwali / Nepali buttons in the header; progress is kept separately for each course.

> **Before you rely on it:** none of the content has yet been reviewed by a native speaker, and there are
> no recordings yet. Everything is drawn from published sources and labelled with its confidence.
> The pronunciation button uses the device's own computer voice, which is clearly labelled (see below).
> See [`research/CONTENT_VERIFICATION.md`](research/CONTENT_VERIFICATION.md),
> [`research/NEPALI_RESEARCH_NOTES.md`](research/NEPALI_RESEARCH_NOTES.md) and
> [`CONTRIBUTING.md`](CONTRIBUTING.md) if you can help.

## What is in it

- **Two courses, Garhwali and Nepali**, each with Levels 0–9. The Nepali course has 47 lessons, about 210 words, phrases and
  sentences, 9 grammar topics, 5 dialogues, and pages on regional variation and the four ways to say "you".
- **Hear the pronunciation:** every word with a Devanagari spelling has a 〰 button that reads it with the
  browser's built-in text-to-speech (Web Speech API). Nepali uses a Nepali voice when the device has one;
  otherwise, and always for Garhwali (no device has a Garhwali voice), it uses a Hindi voice and the
  button says **"approx. · Hindi"**. Native-speaker recordings, once added, always replace the computer voice.
  The Listening page has a listen-and-repeat drill; Settings has an on/off switch, a speed control and a
  test button for each course.
- **Songs and their phrases** (More → Songs), for both courses: well-loved songs, singers and song traditions
  (for Nepali: the national anthem, "Resham Firiri", dohori, Tamang Selo, Narayan Gopal; for Garhwali: Narendra Singh Negi,
  Jagar, and the Kumaoni "Bedu Pako Baro Masa", labelled as Kumaoni). Each explains short phrases word by word with the
  computer voice. Songs keep their copyright, so only a title or a line is quoted, never whole lyrics, and every
  translation says whether it is the source's or the course's word-by-word reading. Data: `src/data/songs.ts`.
- **Garhwali: 10 levels, 50 lessons** (Level 0 Introduction → Level 9 Learning with speakers). Each lesson has an
  objective, new words with romanisation, Devanagari (where a source prints it) and meaning,
  explanations, practice and a revision summary, plus regional alternatives, a dialogue, a cultural
  note and a listening step wherever the sources support them.
- **Practice:** multiple choice in both directions, matching, fill-in-the-blank, word order, spot the mistake,
  choosing the right reply in a dialogue, and listening (once recordings exist). Missed questions come
  back once at the end of a session.
- **Mastery-based progress:** 80% on first attempts completes a lesson, and a level test unlocks the
  next level. An “Open all levels” setting lets people who already speak some Garhwali skip ahead.
- **Spaced review** (Leitner boxes) of every word you have learned, plus a “weak words” mode.
- **XP, daily goal, streak and badges.** Progress is stored in the browser (`localStorage`) and can be
  exported and imported as a file.
- **Reference sections:** vocabulary with search and filters, grammar notes, dialogues, regional
  variation (named varieties and side-by-side forms), and a full source list.
- **Honest labelling:** *Commonly understood*, *Alternative*, *Region-specific*, *Traditional*,
  *Informal*, *Respectful*, *Loanword*; confidence *Well attested* / *Attested* / *Needs checking*;
  and *Not yet verified* until a native speaker signs off.
- **Works offline** as an installable web app (PWA) after the first visit.
- Responsive from phones up; keyboard shortcuts (1–4 to answer, Enter to continue); reduce-motion setting;
  romanisation with or without diacritics; Devanagari on/off.

## Running it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-checks and builds the static site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm test` | Unit tests, content integrity checks and exercise checks (Vitest) |
| `npm run test:e2e` | Browser tests: every page, lesson flow, mastery, persistence, phone layout, offline (Playwright) |
| `npm run report` | Regenerates `research/CONTENT_VERIFICATION.md` from the data |
| `npm run lint` | Lints with oxlint |

For the browser tests, install a browser once with `npx playwright install chromium` (or point
`PW_CHROMIUM` at an existing Chromium).

## Deploying

The build is a plain static site: `dist/` can be served by any static host. It uses relative paths and
hash-based URLs (`/#/lesson/l1-greetings`), so it works from a sub-folder and needs no server rewrites.

**GitHub Pages (set up in this repository).** `.github/workflows/deploy.yml` runs on every push to the default
branch. It installs from the lockfile, runs the dependency audit, lint, type-check, unit tests and browser
tests, builds the site, and then deploys it with GitHub's official Pages actions. Pull requests are verified but
never deployed. Pages must be enabled once by the repository owner: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.

Other hosts (Netlify, Vercel, Cloudflare Pages, any web server): build with `npm run build` and publish `dist/`.
Set `SITE_BASE_PATH` (for example `/my-folder/`) if the site does not live at the domain root, so that
`404.html` redirects to the right place. Serve it over HTTPS so the service worker can install.

## Security

See [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md) and [`DEPLOYMENT_READINESS.md`](DEPLOYMENT_READINESS.md). In short:
no accounts, no server, no third-party scripts or trackers; a strict Content Security Policy with Trusted Types
in production builds; all stored and imported data is validated; CI runs `npm audit`, signature checks, CodeQL
and Dependency Review.

## How it is built

React 19, TypeScript, Vite, Tailwind CSS v4, React Router (hash router), `vite-plugin-pwa` (Workbox).
Fonts are self-hosted (Inter, Fraunces, Noto Sans Devanagari), so nothing is loaded from third parties.

```
src/
  types/content.ts         Content schema (Expression, Lesson, Level, GrammarTopic, …)
  data/                    All course content, separate from the UI
    courses.ts             The two courses; an id starting "ne-" belongs to Nepali
    sources.ts             Bibliography; every form cites ids from here
    vocabulary/            Garhwali words, phrases, sentences
    nepali/                The whole Nepali course (vocabulary, grammar, dialogues, curriculum, variation)
    grammar/  conversations/  dialects/  curriculum/
  services/
    validateContent.ts     Integrity rules for the content
    exercises.ts           Generates exercises from lesson data (deterministic per attempt)
    srs.ts                 Spaced repetition
    progress.ts            XP, streaks, unlocking, mastery, badges
    speech.ts              Picks a computer voice and speaks course text
  progress/                React context that persists progress to localStorage
  components/  pages/      UI
  tests/                   Vitest tests
e2e/                       Playwright tests
public/audio/              Audio manifest (empty) and how to add recordings
research/                  Research notes, the content verification report and the Nepali word check
scripts/                   Report generator; Nepali word list and Wiktionary check
```

Exercises are generated from the content, so adding a word to a lesson’s `newItems` is enough for it to
be taught, practised, reviewed and tested. Words marked as near-synonyms (the `group` field) are never offered as wrong answers for each other.

## Content and sources

- [`research/RESEARCH_NOTES.md`](research/RESEARCH_NOTES.md) — the sources used and rejected, linguistic
  findings, regional variation, conflicts between sources, and the limits of the research.
- [`research/CONTENT_VERIFICATION.md`](research/CONTENT_VERIFICATION.md) — generated counts by confidence and
  label, and lists of the items that most need a native speaker.
- [`research/NEPALI_RESEARCH_NOTES.md`](research/NEPALI_RESEARCH_NOTES.md) and
  [`research/NEPALI_WORD_CHECK.md`](research/NEPALI_WORD_CHECK.md) — the Nepali sources, and every Nepali word
  looked up on Wiktionary (regenerate with `scripts/check-nepali-words.py`). Words no source shows were removed.
- The in-app **Sources** page lists every reference for the course you are on.

Rules the content follows: no invented translations or grammar; no Hindi presented as Garhwali without a
Garhwali source; Devanagari only where a source prints it; regional forms are labelled with their area;
dialogues are assembled only from attested phrases and say so; nothing is marked verified without a
recorded review. These rules are enforced by `npm test`.

## Contributing

Corrections, regional forms and recordings from Garhwali and Nepali speakers are the most useful contributions. See
[`CONTRIBUTING.md`](CONTRIBUTING.md) and [`public/audio/README.md`](public/audio/README.md).
