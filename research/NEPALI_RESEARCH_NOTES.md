# Nepali Research Notes

_Last updated: 2026-12-14. Evidence base for every Nepali item in `src/data/nepali/`._

These notes follow the same rules as the Garhwali notes (`RESEARCH_NOTES.md`): record what
was consulted and what was found, label uncertainty, and never claim more than the
sources support.

---

## 0. How this research was carried out (and its limits)

- Pages were read in full this time (Wikipedia, Wikivoyage and Wiktionary were reachable).
  Omniglot served a bot-check page and could not be used.
- Every distinct Devanagari word in the course was looked up on English Wiktionary by
  `scripts/check-nepali-words.py`. The result, word by word, is in
  [`NEPALI_WORD_CHECK.md`](NEPALI_WORD_CHECK.md).
- **No native speaker has reviewed any Nepali content.** Every item has
  `verified: false` and the app says "Not yet reviewed".
- Nepali has a large standard written form, so certainty is higher than for Garhwali. Even so,
  the course only states what a source shows.

## 1. Sources

| ID | Source | Used for | Reliability |
|----|--------|----------|-------------|
| `wp-ne` | Wikipedia, "Nepali language" — https://en.wikipedia.org/wiki/Nepali_language | Facts (speakers, script, status, dialect names); the Universal Declaration of Human Rights, Article 1, used as the Level 8 reading | Medium. Community-edited, mostly cited. |
| `wp-ne-grammar` | Wikipedia, "Nepali grammar" — https://en.wikipedia.org/wiki/Nepali_grammar | Pronoun and respect levels, the copula हुनु / छ, verb endings, postpositions (-को, -लाई, -ले, -मा, -बाट, -सँग, भन्दा, तल, माथि), adjective agreement (सानो/सानी/साना), the perfect and obligation patterns | Medium–high for grammar patterns. |
| `voy-ne` | Wikivoyage, "Nepali phrasebook" — https://en.wikivoyage.org/wiki/Nepali_phrasebook | Everyday sentences (greetings, health, shopping, food, directions, transport) | Medium–low. Mostly romanised and inconsistent (e.g. "yes: हो hai"). See §2. |
| `wikt-ne` | English Wiktionary, Nepali entries — https://en.wiktionary.org/wiki/Category:Nepali_language | Spelling and meaning of single words | Medium–high where an entry exists; many common words have none. |

## 2. How sentences were written

Wikivoyage gives most phrases only in romanisation, often in a loose spelling (`ts'ha` for
छ, `ka'an` for कहाँ). For each phrase the course:

1. kept the source's own spelling in `sourceSpellings`, so anyone can compare;
2. wrote the sentence in standard Devanagari, using only words whose spelling is
   checked (Wiktionary) or shown in Devanagari by Wikipedia/Wikivoyage;
3. marked the result **medium** confidence. Only items with two sources are **high**.

Two sentences carry an explicit flag for a reviewer:

- `ne-s-cant-afford`: सक्दिनँ vs सक्दिन (both written by educated writers).
- `ne-s-show-map`: the source's "dekhunus" could be a typo or a spoken shortening of देखाउनुस्.

## 3. What the word check found

- 191 course words have a Nepali entry on Wiktionary, and 20 inflected forms were checked through
  their dictionary form.
- 22 could not be confirmed. Of these:
  - **Removed**, because no source used by the course shows them: कान "ear", थोरै "a little", हजुरबुबा "grandfather".
  - **Kept, citing the source that does show them, at medium confidence, with a note on the word page**:
    उकालो, ओरालो, दायाँ, बायाँ, सिधा, दाल, पेट, वर्ष (Wikivoyage) and तल, माथि, -बाट (Wikipedia grammar).
  - Every other word comes from the source text of a specific sentence (see the report).

## 4. Regional variation and register

From `wp-ne`: the named dialects (listed in full on the Regional variation page), and the
Karnali Khas Bhasa group in the west. The course teaches the standard language and does not
present dialect forms it cannot source.

From `wp-ne-grammar`, the four levels of "you" (तँ, तिमी, तपाईं, हजुर), each with its verb form.
The course defaults to तपाईं and explains the others.

## 5. Pronunciation and the computer voice

- Pronunciation hints are English-sound approximations written by the course. They are not
  IPA from a source, and are labelled "approx.".
- The 〰 button uses the browser's own text-to-speech. A Nepali (`ne`) voice is used when the
  device has one. Otherwise a Hindi (`hi`) voice reads the Devanagari, and the button is
  labelled "approx. · Hindi". The Hindi voice tends to keep or drop the inherent *a* the Hindi way.
- No recordings exist yet. A native speaker is always the model; the voice is a guide.

## 6. Songs (`src/data/songs.ts`)

Sources: Wikipedia articles on the national anthem (Sayaun Thunga Phulka), Resham Firiri, Dohori, Tamang Selo,
Hira Devi Waiba, Narayan Gopal and Music of Nepal (for Garhwali: Narendra Singh Negi, Jagar, Bedu Pako Baro Masa
and Music of Uttarakhand). Words explained without a course item were looked up on Wiktionary (सय, फूल, माला,
एउटै, एउटा, मान्छे, माया, त). Not found and therefore not translated: थुँगा, रेशम, फिरिरि, चुरा, अस्तुरा, यति.
Only titles or a single line are quoted; the validator rejects any phrase longer than 12 words.

## 7. Still needed

- A native-speaker review of every item (nothing is marked verified).
- Recordings, credited to each speaker.
- Sources for the removed words before they come back.
