#!/usr/bin/env python3
"""
Looks up every word of the Nepali course on English Wiktionary and writes
research/NEPALI_WORD_CHECK.md.

    npx tsx scripts/nepali-words.ts > /tmp/nepali-words.tsv
    python3 -I scripts/check-nepali-words.py /tmp/nepali-words.tsv /tmp/wikt-cache.json research/NEPALI_WORD_CHECK.md

For each word it records whether Wiktionary has a "Nepali" section and the
first definitions. Inflected forms (गर्नुहोस्, लाग्यो …) often have no entry
of their own; the report lists them with the lemma the course explains them
by (LEMMAS below), and the lemma is looked up instead.

Requests are sequential, identified, and spaced out to respect Wikimedia's
rate limits; results are cached so re-runs only fetch what is missing.
"""
import json
import os
import re
import subprocess
import sys
import time
import urllib.parse

UA = 'language-course-content-check/1.0 (static educational site; low volume)'

# Inflected or compound forms used in course sentences -> the dictionary
# entry that explains them (stem + ending taught in the grammar notes).
LEMMAS = {
    'हुनुहुन्छ': 'हुनु', 'छु': 'हुनु', 'हुन्': 'हुनु', 'भयो': 'हुनु', 'थिएँ': 'हुनु',
    'लाग्यो': 'लाग्नु', 'भेटेर': 'भेट्नु', 'भेटौँला': 'भेट्नु', 'गर्नुहोस्': 'गर्नु', 'गरेको': 'गर्नु',
    'गर्नुपर्छ': 'गर्नु', 'गर्न': 'गर्नु', 'चाहियो': 'चाहिनु', 'चाहिँदैन': 'चाहिनु', 'हरायो': 'हराउनु',
    'पर्छ': 'पर्नु', 'लिन्छु': 'लिनु', 'किन्न': 'किन्नु', 'सक्दिनँ': 'सक्नु', 'दिनुस्': 'दिनु',
    'जान्छ': 'जानु', 'जानुस्': 'जानु', 'देखाउनुस्': 'देखाउनु', 'गएको': 'जानु',
    'तपाईंलाई': 'तपाईं', 'तपाईंको': 'तपाईं', 'मलाई': 'म', 'मैले': 'म', 'यसको': 'यो', 'नक्सामा': 'नक्सा',
    'रामकहाँ': 'कहाँ', 'व्यक्तिहरू': 'व्यक्ति', 'सबैको': 'सबै', 'सञ्चै': 'सञ्चो',
}


# How the words Wiktionary could not confirm were handled (kept in step with
# NOT_IN_WIKTIONARY in src/data/nepali/vocabulary.ts).
RESOLUTION = """## What was done about the ⚠️ words

English Wiktionary is thin for everyday Nepali: many common words have only a Hindi section or no page.
Nothing was kept on Wiktionary's authority unless Wiktionary actually has it.

- **Removed** (no source the course uses shows them): कान "ear", थोरै "a little", हजुरबुबा "grandfather".
- **Kept, citing the source that does show them, at medium confidence, with a note on the word page**
  that the Devanagari is the course's standard spelling of a romanised source form:
  उकालो, ओरालो, दायाँ, बायाँ, सिधा, दाल, पेट, वर्ष (Wikivoyage Nepali phrasebook);
  तल, माथि, -बाट (Wikipedia, Nepali grammar).
- **Sentence words**: कप, गिलास, गाडी, चोट, सञ्चै, सञ्चो appear in the Wikivoyage phrases the sentences come from
  (चोट, सञ्चै and सञ्चो in Devanagari there); सानी is in the Wikipedia grammar example; जन्मजात, व्यक्तिहरू, समान,
  महत्व are part of the Universal Declaration of Human Rights text quoted from Wikipedia.
"""


def fetch(word):
    url = 'https://en.wiktionary.org/w/index.php?title=' + urllib.parse.quote(word) + '&action=raw'
    r = subprocess.run(['curl', '-sS', '-m', '30', '-A', UA, '-w', '\n%{http_code}', url], capture_output=True, text=True)
    body, _, code = r.stdout.rpartition('\n')
    if code == '404':
        return {'status': 'missing'}
    if code != '200':
        return {'status': 'error', 'code': code}
    m = re.search(r'^==Nepali==\s*$(.*?)(?=^==[^=]|\Z)', body, re.M | re.S)
    if not m:
        return {'status': 'no-nepali'}
    sec = m.group(1)
    defs = [re.sub(r'\s+', ' ', d).strip() for d in re.findall(r'^#\s*([^:*#].*)$', sec, re.M)]
    return {'status': 'ok', 'defs': defs[:5], 'sec': sec[:5000]}


def clean(d):
    d = re.sub(r'\{\{(?:lb|lbl|q|qualifier|gloss|n-g|cln)\|[^}]*\}\}', '', d)
    d = re.sub(r'\{\{inflection of\|ne\|([^|}]*)[^}]*\}\}', r'inflection of \1', d)
    d = re.sub(r'\{\{[^|}]*\|(?:ne\|)?([^|}]*)[^}]*\}\}', r'\1', d)
    d = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', d)
    return d.replace("''", '').strip(' ;')


def main(words_tsv, cache_path, report_path):
    rows = [l.split('\t') for l in open(words_tsv, encoding='utf-8').read().splitlines() if l.strip()]
    cache = json.load(open(cache_path, encoding='utf-8')) if os.path.exists(cache_path) else {}
    wanted = []
    for w, _ids in rows:
        wanted.append(w)
        if w in LEMMAS:
            wanted.append(LEMMAS[w])
    for w in dict.fromkeys(wanted):
        if w in cache and cache[w].get('status') in ('ok', 'missing', 'no-nepali'):
            continue
        cache[w] = fetch(w)
        json.dump(cache, open(cache_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        time.sleep(1.5 if cache[w]['status'] != 'error' else 15)

    ok = via_lemma = problems = 0
    lines = []
    for w, ids in rows:
        c = cache.get(w, {'status': 'not fetched'})
        if c['status'] == 'ok':
            ok += 1
            verdict = '✅ entry'
            gloss = '; '.join(clean(d) for d in c.get('defs', [])[:3])
        elif w in LEMMAS and cache.get(LEMMAS[w], {}).get('status') == 'ok':
            via_lemma += 1
            lem = cache[LEMMAS[w]]
            verdict = f'✅ via {LEMMAS[w]}'
            gloss = '; '.join(clean(d) for d in lem.get('defs', [])[:2])
        else:
            problems += 1
            verdict = f"⚠️ {c['status']}"
            gloss = ''
        lines.append(f'| {w} | {verdict} | {gloss[:140]} | {ids.replace(",", ", ")} |')

    out = [
        '# Nepali word check (Wiktionary)',
        '',
        'Generated by `scripts/check-nepali-words.py`. Every distinct Devanagari word in the Nepali course was looked up on',
        'English Wiktionary. Inflected forms are checked through the dictionary form the grammar notes explain them by.',
        '',
        f'- Words with their own Nepali entry: **{ok}**',
        f'- Inflected forms checked via their dictionary form: **{via_lemma}**',
        f'- Not found (need a reviewer): **{problems}**',
        '',
        'A ✅ means the spelling exists as Nepali with a compatible meaning in Wiktionary. It is not a native-speaker review;',
        'every item still shows "Not yet reviewed" in the app.',
        '',
        '| Word | Result | Wiktionary definitions (first) | Used in |',
        '| --- | --- | --- | --- |',
        *lines,
        '',
        RESOLUTION,
    ]
    open(report_path, 'w', encoding='utf-8').write('\n'.join(out))
    print(f'ok={ok} via_lemma={via_lemma} problems={problems}')


if __name__ == '__main__':
    main(*sys.argv[1:4])
