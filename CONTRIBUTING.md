# Contributing

These courses are only as good as their Garhwali and Nepali. The most valuable contribution is a **native
speaker’s review** of what is already here. Code changes are welcome too. The Nepali course lives entirely in
`src/data/nepali/`; every Nepali id starts with `ne-`, and its sources are listed in
`research/NEPALI_RESEARCH_NOTES.md`.

## 1. Reviewing or correcting content

All course content is plain TypeScript data in `src/data/`:

| Folder | What it holds |
| --- | --- |
| `sources.ts` | Every source the course cites, with an id |
| `vocabulary/` | Words, phrases and sentences (`Expression` objects) |
| `grammar/` | Grammar notes |
| `conversations/` | Dialogues, assembled from attested phrases |
| `dialects/` | Named varieties and regional comparisons |
| `curriculum/` | Levels and lessons, which refer to expressions by id |

The schema, with comments on every field, is in `src/types/content.ts`.

`research/CONTENT_VERIFICATION.md` lists the items that most need checking: low-confidence items,
items with open questions, and items that rest on a single source.

### Marking an item as verified

Only a native speaker (or someone working directly with one) should do this. In the item’s data file:

```ts
expr({
  id: 'g-namaskar',
  // …
  verified: true,
  review: { reviewer: 'Name or initials', region: 'Pauri, Kot block', date: '2027-01-15', notes: 'Used by everyone' },
}),
```

`verified: true` without a `review` record fails the content checks. If your area uses a different
form, do not overwrite the existing one: add a new expression with `label: 'region-specific'` (or
`'alternative'`) and a `dialect`, and link the two through `alternatives`.

### Adding new content

- Every Garhwali form must cite at least one source id from `src/data/sources.ts`. Add the source
  first if it is new. A native speaker’s review counts as a source: add it to `sources.ts` with
  `kind: 'native-speaker'` and `access: 'direct'`.
- Put Devanagari in `garhwali` **only** if a source prints it. Otherwise leave it `null`.
- Keep the source’s own spelling in `sourceSpellings` when you regularise the romanisation.
- Use `confidence: 'high'` only when two independent sources agree.
- Never add a Hindi word as Garhwali unless a Garhwali source gives it. If a word is shared with
  Hindi, say so in the note.
- To teach a new item, add its id to a lesson’s `newItems`. Exercises are generated automatically.

Run `npm test` after any change. It checks ids, sources, confidence rules, Devanagari, lesson order
and every generated exercise. Then run `npm run report` to refresh the verification report.

## 2. Adding audio

See `public/audio/README.md`.

## 3. Code

```bash
npm install
npm run dev        # development server
npm test           # unit and content tests
npm run test:e2e   # browser tests (builds the app first)
npm run lint
```
