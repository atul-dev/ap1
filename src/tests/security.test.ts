import { describe, expect, it } from 'vitest';
import { MAX_IMPORT_BYTES, hydrate, initialState, parseBackup } from '../services/progress';

describe('progress data is treated as untrusted', () => {
  it('rejects non-backups', () => {
    for (const t of ['', 'null', '[]', '"x"', '42', '{', '{"version":2}', '<script>alert(1)</script>']) {
      expect(parseBackup(t), t).toBeNull();
    }
  });

  it('rejects oversized files', () => {
    expect(parseBackup(' '.repeat(MAX_IMPORT_BYTES + 1))).toBeNull();
  });

  it('does not pollute prototypes or keep unknown keys', () => {
    const evil = '{"version":1,"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},' +
      '"lessons":{"__proto__":{"completed":true},"l0-what":{"completed":true,"bestScore":1,"attempts":1}},' +
      '"cards":{"toString":{"box":3}},"extra":"<img src=x onerror=alert(1)>"}';
    const s = parseBackup(evil)!;
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.keys(s.lessons)).toEqual(['l0-what']);
    expect(Object.keys(s.cards)).toEqual([]);
    expect('extra' in s).toBe(false);
    expect(Object.keys(s).sort()).toEqual(Object.keys(initialState()).sort());
  });

  it('coerces wrong types and clamps values', () => {
    const s = hydrate({
      version: 1,
      xp: 'lots',
      lessons: { 'l0-what': { bestScore: 99, completed: 'yes', attempts: -5 } },
      levels: [],
      cards: { 'g-namaskar': { box: 999, due: 'soon', lapses: NaN } },
      activity: { '2026-01-01': 5, 'not-a-date': 10, '2026-01-02': 'x' },
      streak: { current: 'x', lastDate: '<b>' },
      badges: ['first-lesson', 'made-up', 7],
      settings: { romanization: 'javascript:alert(1)', dailyGoalXp: 0, unlockAll: 'true' },
    });
    expect(s.xp).toBe(0);
    expect(s.lessons['l0-what']).toMatchObject({ bestScore: 1, completed: false, attempts: 0 });
    expect(s.levels).toEqual({});
    expect(s.cards['g-namaskar']).toMatchObject({ box: 6, due: 0, lapses: 0 });
    expect(s.activity).toEqual({ '2026-01-01': 5, '2026-01-02': 0 });
    expect(s.streak).toMatchObject({ current: 0, lastDate: undefined });
    expect(s.badges.every((b) => typeof b === 'string' && b !== 'made-up')).toBe(true);
    expect(s.settings.romanization).toBe('diacritics');
    expect(s.settings.dailyGoalXp).toBe(5);
    expect(s.settings.unlockAll).toBe(false);
  });

  it('round-trips a real export', () => {
    const s = initialState();
    s.xp = 42;
    s.lessons['l0-what'] = { bestScore: 0.9, completed: true, attempts: 2, completedAt: 1 };
    expect(parseBackup(JSON.stringify(s))).toEqual(hydrate(s));
    expect(parseBackup(JSON.stringify(s))!.xp).toBe(42);
  });
});

describe('URL safety', async () => {
  const { safeAudioPath, safeExternalUrl } = await import('../utils/safeUrl');
  const { sources } = await import('../data/sources');

  it('only allows https external links', () => {
    expect(safeExternalUrl('https://example.org/a?b=c')).toBe('https://example.org/a?b=c');
    for (const bad of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,<script>', 'http://example.org', '//evil.example', 'vbscript:x', 'https://user:pw@example.org', ' ', '']) {
      expect(safeExternalUrl(bad), bad).toBeNull();
    }
  });

  it('every cited source URL is https', () => {
    for (const s of sources) if (s.url) expect(safeExternalUrl(s.url), s.id).not.toBeNull();
  });

  it('audio paths stay inside the audio folder', () => {
    expect(safeAudioPath('audio/greetings/g-namaskar.mp3')).not.toBeNull();
    for (const bad of ['../secret.mp3', 'audio/../index.html', '/audio/x.mp3', 'https://evil.example/x.mp3', 'audio/x.js', 'audio/x.mp3?x', 'javascript:alert(1)', 42]) {
      expect(safeAudioPath(bad), String(bad)).toBeNull();
    }
  });
});

describe('Trusted Types policy', async () => {
  const { isAllowedScriptUrl } = await import('../security/trustedTypes');
  const base = 'https://example.github.io/repo/#/learn';
  it('approves only same-origin JavaScript URLs', () => {
    expect(isAllowedScriptUrl('./sw.js', base)).toBe(true);
    expect(isAllowedScriptUrl('https://example.github.io/repo/sw.js', base)).toBe(true);
    for (const bad of ['https://evil.example/sw.js', 'javascript:alert(1)', 'data:text/javascript,alert(1)', './sw.html', '//evil.example/x.js']) {
      expect(isAllowedScriptUrl(bad, base), bad).toBe(false);
    }
  });
});
