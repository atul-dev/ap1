# Audio recordings

The course ships with **no audio** and never uses computer-generated voices. Every
speaker button shows “Audio not yet available” until a real recording is added here.

## Adding a recording

1. Record one expression per file. Speak naturally, at normal speed, in a quiet room.
   Short files (under 5 seconds for words) in `.mp3`, `.m4a`, `.ogg` or `.opus` work best.
2. Save the file under `public/audio/`, for example `public/audio/greetings/g-namaskar.mp3`.
   Naming the file after the expression id keeps things tidy.
3. Add an entry to `public/audio/manifest.json`:

```json
{
  "version": 1,
  "recordings": [
    {
      "expressionId": "g-namaskar",
      "file": "audio/greetings/g-namaskar.mp3",
      "speaker": "Speaker's name or initials, as they wish to be credited",
      "region": "Village / block / district, as the speaker describes it",
      "license": "CC BY 4.0",
      "recordedOn": "2027-01-15",
      "verified": false,
      "notes": "Optional, e.g. 'Speaker says this is the form used by elders'"
    }
  ]
}
```

File paths must be inside `audio/` and use only letters, digits, `-` and `_` in folder and file names, with an
`.mp3`, `.m4a`, `.ogg`, `.opus` or `.wav` extension. Entries that break these rules are ignored by the app.

The expression ids are in `src/data/vocabulary/*.ts` and on each word page (the URL `#/word/<id>`).

## Rules

- **Consent and licence.** Only add recordings the speaker has agreed to publish under the stated
  licence. Record the licence in the manifest.
- **Say what you hear.** If the speaker says the word differently from the written form, do not
  “correct” the recording. Add a note, and raise the difference with the maintainers so the written
  form can be reviewed (see `CONTRIBUTING.md`).
- **`verified`** may be set to `true` only when a second Garhwali speaker has listened and confirmed
  that the recording matches the written form and meaning. Unverified recordings can be played on
  lesson pages, but only verified ones are used in listening exercises.
- Regional pronunciations are welcome. Record the speaker’s area in `region`.

`npm test` checks that every manifest entry points to an existing expression and has a speaker and licence.
Recordings are cached for offline use the first time they are played.
