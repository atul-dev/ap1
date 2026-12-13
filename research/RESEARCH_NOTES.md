# Garhwali Research Notes

_Last updated: 2026-12-13. Compiled for the Garhwali Learning Platform (this repository)._

These notes record what was consulted, what was found, what conflicts, and what still
needs a native speaker. They are the evidence base behind every Garhwali item in
`src/data/`. Nothing in the curriculum should claim more certainty than these notes support.

---

## 0. How this research was carried out (and its limits)

**Read this first.** The research environment used to build version 1 could run web
searches but could **not open most pages directly**: Wikipedia, Wiktionary, Omniglot,
Wikitravel, archive.org and Wikiwand were all blocked by the sandbox's network policy.
In practice that means:

- Evidence was gathered from **search-result extracts** of those pages (quoted text and
  tables surfaced by the search engine), not from a full reading of each page.
- Where an extract was cut off (for example the past/future tense tables on Wikipedia's
  *Garhwali language* article), the missing part was **not** reconstructed from memory.
- No printed grammar or dictionary (Grierson, Chatak, Benjwal, Dobhal, Chandola) was
  available. They are listed below as *known references, not consulted*.
- **No native speaker reviewed any content.** Every item in the app therefore carries
  `verified: false`. The app separates *source-attested* (found in one or more published
  sources) from *verified* (checked by a native speaker), and never conflates the two.

This is the single most important limitation of the project, and it is shown to learners
on the About page, in every lesson's reliability badge, and in the verification report
(`research/CONTENT_VERIFICATION.md`).

---

## 1. Sources consulted

Source IDs below match `src/data/sources.ts`. "Reliability" is my assessment of the
source *type*, not a judgement of any individual author.

### Reference / encyclopaedic
| ID | Source | What it contributed | Reliability |
|----|--------|--------------------|-------------|
| `wp-garhwali` | Wikipedia, "Garhwali language". https://en.wikipedia.org/wiki/Garhwali_language (also mirrored at wiki2.org and wikiwand.com) | ISO/Glottolog codes; Central Pahari classification; speaker numbers; pronoun table (मी, मिखण/मिथै, म्यारू, आमि, तु, तीमी); present-tense table for "to see" (मि दॆखु); example *tyār nãũ kya ch?* "What is your name?"; /ɭ/ and /j/ noted as distinctive (tagged *citation needed*) | Medium. Community-edited; some claims uncited. |
| `wp-tehriyali` | Wikipedia, "Tehriyali dialect". https://en.wikipedia.org/wiki/Tehriyali_dialect | Comparison table Srinagaria / Rathwali / Tehriyali for "I beat"; kinship rows (baba, dada, bhuli, didi, bain) | Medium |
| `wp-srinagaria` | Wikipedia, "Srinagaria dialect". https://en.wikipedia.org/wiki/Srinagaria_dialect | Srinagaria = standard/literary variety around Srinagar (Pauri); past tense "main maare" vs Rathwali "mi la maara" | Medium |
| `wp-rathwali` | Wikipedia, "Rathwali dialect". https://en.wikipedia.org/wiki/Rathwali_dialect | Rathi/Rathwali classification after Grierson | Medium |
| `wp-salani` | Wikipedia, "Salani dialect". https://en.wikipedia.org/wiki/Salani_dialect | Grierson: "practically the same as Srinagaria" | Medium |
| `wp-people` | Wikipedia, "Garhwali people". https://en.wikipedia.org/wiki/Garhwali_people | List of named dialects | Medium |
| `wikt-swadesh` | Wiktionary, "Appendix:Garhwali Swadesh list". https://en.wiktionary.org/wiki/Appendix:Garhwali_Swadesh_list | Pronouns, demonstratives, here/there/where, question words, body parts, animals, water, salt, near/far, big/small, woman/man/person/child. Many rows blank; some marked "(?)". | Medium–high for basic words (Devanagari + romanisation given; several alternants listed) |
| `wikt-pahari` | Wiktionary, "Appendix:Pahari Swadesh lists". https://en.wiktionary.org/wiki/Appendix:Pahari_Swadesh_lists | Cross-check: *kukur / chaulu* "dog" | Medium |
| `glottolog` | Glottolog, languoid garh1243. https://glottolog.org/resource/languoid/id/garh1243 | Classification (Central Pahari) | High |
| `unesco-wal` | UNESCO World Atlas of Languages, Garhwali in India. https://ar.wal.unesco.org/countries/india/languages/garhwali | Speaker figure (Census 2011), "vulnerable" status | High |
| `census-2011` | Census of India 2011, language tables (as reported by Wikipedia/UNESCO) | 2,482,089 speakers | High (figure); not consulted directly |
| `hock-dialectology` | "The dialectology of Indic", in Sims-Williams, N. (ed.) 2002, *Indo-Iranian Languages and Peoples*, Oxford University Press (PDF hosted by Univ. of Washington: https://asian.washington.edu/sites/asian/files/documents/research/the_dialectology_of_indic.pdf) | Example: Skt. *śarada* → Tehri Garhwali *sarad* (vs. West Pahari Bangani *śared*) | High (academic) |

### Phrasebooks and learner materials
| ID | Source | What it contributed | Reliability |
|----|--------|--------------------|-------------|
| `wikitravel` | Wikitravel, "Garhwali phrasebook". https://wikitravel.org/en/Garhwali_phrasebook | Devanagari forms: हो "yes", ना/नी "no", छमा करा "sorry", सिवासौँळी/ढकुली "hello/goodbye", अच्छी बात "goodbye", days of week, colours, अज्ज/ब्याळि/भोळ, बिनसरि, रुमुक, मथैं/मुड़ि/तळतीर | Medium. Community travel guide; gives regional alternants. |
| `omniglot-phrases` | Omniglot, "Useful phrases in Garhwali". https://www.omniglot.com/language/phrases/garhwali.htm | Greetings सिवासौँळी (siwāsāṅlī), ढकुली (ḍhakulī), सेमन्या (semanyā), नमस्कार; reply मी भल्लु छो (mī bhallu cho) | Medium |
| `omniglot-numbers` | Omniglot, "Numbers in Garhwali". https://www.omniglot.com/language/numbers/garhwali.htm | 1–10: yak, dui, tīn, cār, pāñc, chau, sāt, āṭh, na(u)?, das | Medium (single source; "9" truncated in extract) |
| `gg-rawat` | Khushal Singh Rawat, "Learn and Teach Garhwali / गढ़वळि सीखा अर सिखावा" lesson series, Google Group *uttranchalkalasangam* (days 1–33). e.g. https://groups.google.com/g/uttranchalkalasangam/c/g2lJs1tOpbE , https://groups.google.com/g/uttranchalkalasangam/c/ZUm66_0Gexg , https://groups.google.com/g/uttranchalkalasangam/c/55vCVXvAQw0 | Many complete sentences by a Garhwali writer: *Me Garhwali chhoun*, *Me ek clerk chhaun*, *Kukreti ji tumara teacher chhan*, *Wa Srinagar ni chhai*, *Wu me se chalak cha*, *Kan chha tum?*, *Mi thik chhoun*, *mi tai pataa ni cha*, *me ni kairi sakdu*, *mi jaa ni saaku*, *me ni jaanund* | Medium–high: written by a native-speaker community educator, but informal spelling |
| `gg-kukreti` | Bhishma Kukreti, "Let us learn Garhwali" lesson series (Google Group *uttranchalkalasangam*; e.g. https://groups.google.com/g/uttranchalkalasangam/c/5hyNUXuksM8). Lesson 23 (past tense). | तुम अपण ममाकोट गे छ्या / छयाई ? "Did you go to your mamakot?" | Medium–high (prolific Garhwali author); only fragments seen |
| `emag-kukreti` | Bhishma Kukreti, proverb essays on *उत्तराखंडी ई-पत्रिका* (e-magazineofuttarakhand.blogspot.com), 2013–2014. e.g. http://e-magazineofuttarakhand.blogspot.com/2013/11/anger-management-lesion-in-garhwali.html , http://e-magazineofuttarakhand.blogspot.com/2013/12/a-garhwali-proverb-suggesting-for.html | Proverbs with literal English glosses | Medium |
| `languageshome` | LanguagesHome, "Learn Garhwali". https://www.languageshome.com/English-Garhwali.htm | *Tyar naam kya cha*, *Tumari bhain kakh cha?*, *Tum kiley aao?*, *Tum kan ke aao?*, *Wu syara raati siyu rai*, infinitives *khanu, pinu, jaanu, aanu*, *We tai ku pachhyand?* | Low–medium (anonymous; inconsistent spelling) |
| `namaste-dehradun` | Namaste Dehradun, "Learn Garhwali Part 1" (2015). https://namastedehradun.in/2015/11/learn-garhwali-part-1/ | *Myar naam Kamal cha* "My name is Kamal" | Low–medium |
| `glosbe` | Glosbe English–Garhwali dictionary. https://glosbe.com/en/gbm/how%20are%20you | *kan cha* "how are you" (informal) | Low–medium (crowd-sourced) |
| `polyglotclub` | Polyglot Club, "Garhwali Vocabulary – Greetings". https://polyglotclub.com/wiki/Language/Garhwali/Vocabulary/Greetings | *mī ṭhīka chauṁ* "I am fine" | Low–medium |
| `ghughuti` | Ghughuti.org, "Garhwali & Kumaoni Word Finder". https://ghughuti.org/pahadi-dictionary-garhwali-kumaoni/ | ब्वे "mother", बाबा "father", Pailag / Jee raya custom; *Bhal chha?* | Low–medium |
| `pahadibhula` | "Greetings (अभिवादन) in Garhwali Language", pahadibhula.blogspot.com (2020). https://pahadibhula.blogspot.com/2020/09/greetings-in-garhwali-language.html | स्यवा लगाना "to greet"; सेमन्या; note that it is now uncommon | Low–medium |
| `scribd-phrases` | "Common Garhwali Phrases and Translations", Scribd doc 738557348 | *Tyaar naam kyaa cha?*, *Myaar naam Kamal cha*, *Me theek choun*, *Tu kakh rehndi?* | Low (anonymous upload) — used only as corroboration |
| `uk-culture` | uttarakhandculture.vercel.app/languages/garhwali | *Kakh jani chha?*; proverbs *Jakh devi, wakh devta*, *Ghar ka jogi jogda…* | Low (unattributed website) |
| `travelsetu` | TravelSetu blog, "Essential Garhwali Phrases for Travelers" | Dhanyavaad, Kripya, Maaf karo | Low |
| `uttarakhandi` | Uttarakhandi.com, "Garhwali Language" | *Tero naam ke cha?*, *Mero naam … chu*, *Main badhiya chun* — see conflicts §5 | Low |
| `food-articles` | Food writing on Garhwali cuisine (BW Businessworld "Soul Food: Garhwali Cuisine"; GOYA "A Taste of Tehri"; 30stades.com) | dal-bhaat, jhangora, mandua/koda, chhaas | Low–medium for food names (cultural, not linguistic) |

### Institutional context (consulted for programme information only)
- Uttarakhand Open University, *Certificate in Garhwali Language (CGL-21)*, module "गढ़वाली भाषा, व्याकरण एवं शब्दावली". https://uou.ac.in/progdetail?pid=CGL-21
- HNB Garhwal University lists "Garhwali Language" as a regional language option in NEP syllabi (e.g. B.Com four-year programme syllabus, 2025). https://hnbgu.ac.in/
- Doon University, Centre for Uttarakhand Languages, Folk Performing Arts and Culture (syllabus PDF, 2022).

These confirm that formal Garhwali instruction exists; a natural next step for this project
is to ask these institutions for review or for permission to align with their syllabi.

### Known references NOT consulted (should be used in the next research pass)
- Grierson, G. A. (1916). *Linguistic Survey of India*, Vol. IX, Part IV: *Pahāṛī languages and Gujurī*. Calcutta. (Dialect list: Srinagari, Tehri/Gangapariya, Badhani, Dasaulya, Majh-Kumaiya, Nagpuriya, Salani, Rathi, Lohbya…)
- Chatak, Govind (1959). *Garhwali Bhasha* (linguistic & grammatical study).
- Chandola, Anoop Chandra — work on Garhwali phonology/syntax (cited by Wikipedia for a 13-vowel analysis).
- Benjwal, Ramakant & Benjwal, Bina (2018). *Learner Hindi–Garhwali–English Dictionary: Garhwali Vyakaran evam Shabd Sampada*.
- Dobhal, Prem Mohan (2021). *Sonhgo Garhwali Grammar (स्हँऽगो गढ़वाल़ी व्याकरण)*. ISBN 939074377X.
- *Dictionary: English–Garhwali–Hindi* (catalogued at LBSNAA library).

### Consulted and deliberately NOT used as evidence
- **PyPI package `garhwali` / GitHub `garhwali-language-library`** — advertises "2.39M inflections" and "3,619 verified lemmas" across five dialects. No method of verification, sources or native-speaker review is documented, and the inflection count indicates machine generation. Not used.
- **Grokipedia** "Garhwali language" — AI-generated encyclopedia. Not used.
- **Automated "Garhwali translator" sites** (e.g. translatormind.com) — machine output. Not used.
- **Nepali vocabulary pages** that surfaced for *dudh/paani* — a different language. Not used.

---

## 2. Linguistic foundations — findings

### 2.1 Identity
- Indo-Aryan, **Central Pahari** group, with Kumaoni as closest relative (`glottolog`, `wp-garhwali`).
- ISO 639-3 `gbm`; Glottolog `garh1243`.
- ~2.48 million speakers (Census 2011); 2.27 million in 2001 (`wp-garhwali`, `unesco-wal`).
- UNESCO: *vulnerable*. Ethnologue (reported): *vigorous*. The two classifications differ — present both.
- Written in **Devanagari**; spelling is **not standardised** (every source spells differently).

### 2.2 Sounds
Attested points:
- A **retroflex lateral /ɭ/** (written ळ) contrasting with /l/ is repeatedly mentioned as a
  feature distinguishing Garhwali from Hindi (`wp-garhwali`; `wikitravel` forms ब्याळि, भोळ, काळु, कपाळ).
  The Wikipedia sentence carries a *citation needed* tag, but the many ळ spellings in independent sources support it.
- **Retroflex nasal ṇ** in very common words: पाणी *pāṇī* "water", लूण *lūṇ* "salt",
  infinitive-like forms with -ṇ (कज्याण *kajyāṇ*). Hindi speakers tend to replace it with *n*.
- **Nasalised vowels** are frequent (*nãũ* "name", सौँळी) (`wp-garhwali`, `omniglot-phrases`).
- **Gemination** (double consonants) is common: हत्थ *hatth*, खुट्टु *khuṭṭu*, ठुल्लु *ṭhullu*, छ्वट्टु *chvaṭṭu*, अज्ज *ajj*.
- Glide clusters **"ya-/wa-"** after consonants: म्यारू *myārū*, त्यार *tyār*, ब्वे *bwe*, छ्वट्टु *chvaṭṭu*.
- Vowel inventory: sources disagree (13 vowels per a Chandola-attributed analysis vs. 11
  "standard Devanagari vowels"). The difference is probably phonemic vs. orthographic. **Unresolved.**
- Tone: no source found. Not taught.

Sounds English speakers are likely to struggle with (teaching inference, not a linguistic claim):
retroflex ṭ ḍ ṇ ḷ vs dental t d n l; aspirated vs unaspirated stops (kh/k, ch/c, th/t);
nasal vowels; geminates; the glides in *myar*, *bwe*.

### 2.3 Pronouns (attested forms)
| Meaning | Forms found | Sources |
|---|---|---|
| I | मि *mi*, मी *mī*; written "me" in Rawat's lessons | `wikt-swadesh`, `wp-garhwali`, `gg-rawat` |
| you (informal sg.) | तू / तु *tū/tu*; त्वे *tve* (listed by Wiktionary for "you"; the grammar blog gives it as an oblique) | `wikt-swadesh`, `wp-garhwali` |
| you (plural / polite) | तुम *tum*; Wikipedia also gives तीमी | sentences in `gg-rawat`, `gg-kukreti`, `languageshome` |
| he / she / that | वु *vu* (written "wu"), वा *wā* (in "Wa Srinagar ni chhai" — *she*) | `wikt-swadesh`, `gg-rawat` |
| this | यू *yū*, या *yā* | `wikt-swadesh` |
| we | हम *ham*; Wikipedia lists आमि *āmi* | `wikt-swadesh`, `wp-garhwali` — **conflict, see §5** |
| my | म्यारू *myārū*, म्यर *myar*, "myar/myaar" in sentences | `wp-garhwali`, grammar blog, `namaste-dehradun` |
| your (informal) | त्यार *tyār* | `wp-garhwali`, `languageshome` |
| your (plural/polite) | "tumari", "tumara" (agreeing with the noun) | `gg-rawat`, `languageshome` |
| to me (dative) | मिथै *mithai* / मिखण *mikhaṇ*; sentence "mi tai pataa ni cha" | `wp-garhwali`, `gg-rawat` |

### 2.4 The verb "to be" (copula)
Attested in complete sentences:
- **cha / ch** — "is" (3rd person singular): *Tyar naun kya ch?*, *Wu me se chalak cha*, *Myar naam Kamal cha*.
- **chhaun / chhoun / chauṁ** — "am" (1st singular): *Me Garhwali chhoun*, *Me ek clerk chhaun*, *Mi thik chhoun*.
- **chhan** — "is/are" with an honorific (respected) or plural subject: *Kukreti ji tumara teacher chhan*.
- **chhai** — "was" (with a female subject in the attested sentence): *Wa Srinagar ni chhai*.
- **chhyā / chhayāī** — past auxiliary with *tum*: तुम … गे छ्या / छयाई ?
- A grammar blog states that the copula derives from the root *ach-* (as in Rajasthani/Kashmiri) and that the
  Pahari present is participial and agrees with the subject's gender. Gender agreement of the copula is
  **not** demonstrated by our attested examples and is marked *needs verification*.

### 2.5 Verbs
- Dictionary/infinitive forms in *-ṇu / -nu*: *khānu* "to eat", *pīnu* "to drink", *jānu* "to go", *ānu* "to come" (`languageshome`).
- Habitual/present participle in *-du / -da*: Tehriyali *mārdu* "I beat", Srinagaria *mai mārdā* (`wp-tehriyali`); *sakdu* "can" (`gg-rawat`); *jaanund* "know" (`gg-rawat`).
- Past: Srinagaria *main māre*, Rathwali *mi la māra*, Tehriyali *mai-na mare* "I beat (past)"; *ge* "gone" in *ge chhyā*; *siyu rai* "kept sleeping/slept" (`languageshome`).
- Wikipedia's present table shows मि दॆखु *mi dekhu* "I look"; its past/future tables could **not** be read.
- **Future tense: no reliable attested form found.** Not taught as a rule; listed as a research gap.

### 2.6 Postpositions & case
- *tai / thai* "to" (dative/experiencer): *mi tai pataa ni cha* "to me knowledge isn't" = "I don't know"; *We tai ku pachhyand?* "Who recognises him?".
- *se* "than/from": *Wu me se chalak cha* "He is cleverer than me".
- *la / na* marking the agent in the past (Rathwali *mi la*, Tehriyali *mai-na*) — parallel to Hindi *ne*. Observed in tables only.
- No systematic inventory of postpositions was found. **Research gap.**

### 2.7 Negation
- **ni** before the verb/copula: *Wa Srinagar ni chhai*, *pataa ni cha*, *me ni jaanund*, *me ni kairi sakdu*.
- With a modal it can follow the main verb stem: *mi jaa ni saaku* "I could not go".
- Wikitravel gives ना / नी as "no".

### 2.8 Questions
- Question word stays in place (no movement): *Tyar naun kya ch?*, *Tumari bhain kakh cha?*, *Tum kiley aao?*
- Question words: क्या *kyā* / कि *ki* "what"; कु *ku* "who"; कख *kakh* "where" (alt. कनै, कखम); कब *kab* "when" (alt. कब्बि, कैबेर); *kiley* "why"; *kan* "how / what kind" (`wikt-swadesh`, `languageshome`).
- Note the series **yakh / vakh / kakh** "here / there / where" — a regular pattern worth teaching.

### 2.9 Gender & number
Sources show agreement (*tumari bhain* vs *tumara teacher*; *bhula* "younger brother" / *bhuli* "younger sister";
*cakhul/cakhuli/cakhulu* "bird" alternants; adjective *-u* endings *ṭhullu*, *chvaṭṭu*, *kāḷu*) but **no source
consulted states the rules explicitly**. Taught as observations, not rules.

---

## 3. Regional variation

### 3.1 What the sources say
- Grierson's LSI (1916) named roughly a dozen varieties: Srinagariya, Tehriyali (Gangapariya), Badhani,
  Dasaulya, Majh-Kumaiya, Nagpuriya, Salani, Rathi (Rathwali), Lohbya, and others (`wp-garhwali`, `wp-people`).
- That classification was largely by **administrative unit (pargana)**, not linguistic analysis — a point made
  by later commentators (D. Jakhmola, blog "Garhwal and Garhwali – A bird's eye view"). Treat it as historical.
- **Srinagariya** (around Srinagar, Pauri district) is described as the standard/literary variety (`wp-srinagaria`).
- **Salani** (Pauri) — "practically the same as Srinagaria" (Grierson via `wp-salani`).
- **Tehriyali** — Tehri Garhwal; "very similar to standard Srinagaria" (`wp-tehriyali`).
- **Rathwali** — Rath area (eastern Pauri) (`wp-rathwali`).
- **Badhani** — Badhan pargana (Chamoli). **Nagpuriya** — associated with Chamoli/Rudraprayag. Descriptions are thin.
- Mutual intelligibility: a secondary source states that varieties differ mostly in vocabulary and pronunciation,
  not basic grammar. Plausible but **not independently verified**.

### 3.2 Concrete attested differences
| Meaning | Srinagaria | Rathwali | Tehriyali | Source |
|---|---|---|---|---|
| I beat (present) | mai mārdā | mai mannu | mārdu | `wp-tehriyali` |
| I beat (past) | main māre | mi la māra | mai-na mare | `wp-srinagaria`, `wp-tehriyali` |
| autumn (< Skt. śarada) | — | — | sarad | `hock-dialectology` |

### 3.3 About the districts named in the brief
Tehri, Pauri, Chamoli, Rudraprayag, Uttarkashi and Dehradun are **districts**, not dialects. The sources tie
some named varieties loosely to areas (Srinagariya/Salani/Rathwali → Pauri; Tehriyali → Tehri; Badhani/Nagpuriya →
Chamoli/Rudraprayag), but no source consulted gives dialect boundaries, and nothing reliable was found specifically
for Uttarkashi or for Dehradun's Garhwali-speaking communities (Jaunsari, spoken in Dehradun's Jaunsar-Bawar,
is usually treated as a separate Western Pahari language). The app therefore **never maps a word to a district**
unless a source does, and uses these labels instead: *Commonly understood*, *Alternative form*,
*Region-specific (named variety)*, *Traditional*, *Loanword (Hindi/Sanskrit)*, *Informal*.

### 3.4 Alternants without a known region
Many sources list two or three words for the same meaning (e.g. "dog" कुकुर/छौलु; "ear" कन्दूड़/कन्याल;
"nose" नक्वड़ी/नाक; "tomorrow" भोळ/परबात; "white" सफ्येद/चिट्टु). These are almost certainly regional or
stylistic, but **sources do not say which region uses which**. The app shows them as *Alternative form*
with the note "region not documented".

---

## 4. Audio research
- No openly licensed, attributed, native-speaker word-level recordings of Garhwali were found during this pass.
- Known candidate sources for the future: the **VAANI** speech dataset (IISc/ARTPARK with Google), which includes
  Garhwali audio (referenced by the GitHub project `soodashima91/Garhwali-ASR`) — licence and suitability for
  word-level teaching must be checked; **Wikitongues** (`wikitongues.org/languages/gbm`) videos of native speakers
  (licence per video); community recordings by Garhwali families (best route; see `public/audio/README.md`).
- Decision: **ship no audio** rather than synthetic audio. No TTS is used anywhere. Every item shows "Audio not yet
  available" until a recording with speaker, region and licence metadata is added to `public/audio/manifest.json`.

---

## 5. Conflicts and uncertainties

1. **"We"**: Wiktionary हम *ham* vs Wikipedia आमि *āmi*. Possibly regional; teach *ham* (more sources), note *āmi*.
2. **"My/your" spellings**: म्यारू / म्यर / myaar; त्यार / tyaar. Normalised in the app to *myār* / *tyār* in
   romanisation; source spellings preserved in each item's `sourceSpellings`.
3. **Uttarakhandi.com forms** *Mero naam … chu*, *Tero naam ke cha?*, *Main badhiya chun*: these differ sharply from
   every other Garhwali source (which use *myar/tyar* and *chhaun*). *Mero/tero* and *-chu* resemble **Kumaoni**
   (and Nepali). Not taught; recorded as a probable Kumaoni-influenced or mislabelled form.
4. **Name**: *nāũ/naun* (Wikipedia, Wikitravel नौं) vs *naam* (Hindi-like, in several learner sites). Both shown;
   *naun* as the more distinctively Garhwali form, *naam* as *commonly understood*.
5. **"How are you"**: *Kan chha?* (several sources) vs *Bhal chha?* "are you well?" (ghughuti) vs Omniglot's reply
   *mī bhallu cho*. All taught with labels.
6. **Number 9** (Omniglot extract truncated: "na"). Shown as *nau* with a *needs verification* flag.
7. **Days of the week**: Wikitravel's Friday "सुक्वारबार" looks like a typo (doubling *-bār*). Shown as attested, flagged.
8. **"Night"**: Wikitravel glosses रुमुक as "night"; it may mean "dusk". Flagged.
9. **Thank you / please**: only *dhanyavād* / *kripyā* (Sanskrit-derived, pan-Indian) were found. Labelled as
   loanwords; no native expression is claimed.
10. **Copula gender agreement** (`chhai` with a female subject; grammar-blog claim of gender agreement) — not enough data.
11. **Future tense** — no attested paradigm. Gap.
12. **Grierson's dialect list** — administrative rather than linguistic; boundaries unknown.

---

## 6. Areas requiring native-speaker verification (priority order)
1. All Level 1 phrases (greetings, name, how-are-you) — highest learner exposure.
2. The copula forms *cha / chhaun / chhan / chhai / chhyā* and when each is used.
3. Pronoun set (*mi, tu, tum, vu/wā, ham/āmi*) and possessives (*myār, tyār, tumar, hamar*).
4. Romanisation of every item (recorded audio would settle most questions).
5. Dialect labels for every *Alternative form*.
6. Days of the week, colours and numbers.
7. Future tense, postposition inventory, gender rules — to unlock new grammar lessons.

---

## 7. Curriculum decisions taken from this research
- The suggested Level 0–9 framework is kept, but **content volume follows evidence**: Levels 0–5 are the core;
  Levels 6–9 use only attested sentences, attested proverbs and documented dialect contrasts. Where the evidence
  runs out, the level shows a clearly labelled **"Planned — needs native-speaker input"** roadmap rather than
  invented lessons.
- Dialogues are **assembled from attested lines** and labelled as such. No conversation in the app is presented as
  a recording or transcript of natural speech.
- Grammar is taught as **patterns observed in sources**, each with its examples and a confidence level, not as
  rules from a reference grammar.
