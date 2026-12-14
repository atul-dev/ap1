import { useRef, useState, type ReactNode } from 'react';
import { Button, Card, Notice, PageHeader } from '../../components/common/ui';
import { useProgress } from '../../progress/ProgressContext';
import { MAX_IMPORT_BYTES } from '../../services/progress';
import { toSimpleRoman } from '../../utils/romanization';
import { useSpeech } from '../../components/audio/SpeechContext';
import { courseList } from '../../data/courses';
import { expressionById } from '../../data/vocabulary';
import { languageName, MAX_RATE, MIN_RATE } from '../../services/speech';
import { useCourse } from '../../progress/useCourse';

/** Which computer voice each course would use on this device, with a test button. */
function VoiceStatus() {
  const { supported, ready, matchFor, speak } = useSpeech();
  // Test phrases are course items (attested), never ad-hoc text.
  const sampleIds = { garhwali: ['g-namaskar', 'g-semanya'], nepali: ['ne-g-namaste', 'ne-p-your-name'] };
  const sample = (id: keyof typeof sampleIds) => sampleIds[id].map((x) => expressionById[x]?.native).filter(Boolean).join('। ');
  if (!supported) return <p className="text-sm text-stone-600">This browser does not support a computer voice.</p>;
  if (!ready) return <p className="text-sm text-stone-500">Looking for voices…</p>;
  return (
    <ul className="space-y-2 text-sm" data-testid="voice-status">
      {courseList.map((c) => {
        const m = matchFor(c.id);
        return (
          <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2">
            <span>
              <strong>{c.name}:</strong>{' '}
              {!m
                ? 'no suitable voice on this device'
                : m.exact
                  ? `${m.voice.name} (${languageName(m.lang)} voice)`
                  : `${m.voice.name} — a ${languageName(m.lang)} voice, approximate for ${c.name}`}
              {m && !m.voice.localService ? ' · online voice' : ''}
            </span>
            {m && (
              <Button variant="secondary" onClick={() => void speak(sample(c.id), c.id)}>
                Test
              </Button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Row({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-stone-100 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold">{title}</p>
        {description && <p className="text-sm text-stone-500">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={'relative h-7 w-12 rounded-full transition ' + (checked ? 'bg-pine-600' : 'bg-stone-300')}
    >
      <span className={'absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ' + (checked ? 'left-6' : 'left-1')} />
    </button>
  );
}

export function SettingsPage() {
  const { state, updateSettings, reset, exportData, importData, storageAvailable } = useProgress();
  const course = useCourse();
  const s = state.settings;
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'language-course-progress.json';
    a.click();
    // Revoke after the download has started; revoking at once can cancel it in some browsers.
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader eyebrow="Settings" title="Settings" />

      {!storageAvailable && (
        <Notice tone="caution">Your browser is blocking local storage, so progress will be lost when you close this tab.</Notice>
      )}

      <Card>
        <h2 className="text-xl font-semibold">Display</h2>
        <Row title="Romanisation style" description={`Example: ${'nauṁ'} → ${toSimpleRoman('nauṁ')}, pāṇī → ${toSimpleRoman('pāṇī')}`}>
          <select
            value={s.romanization}
            onChange={(e) => updateSettings({ romanization: e.target.value as 'diacritics' | 'simple' })}
            className="rounded-lg bg-white px-3 py-2 ring-1 ring-stone-200"
            aria-label="Romanisation style"
          >
            <option value="diacritics">Precise (ā ṭ ṇ ḷ …)</option>
            <option value="simple">Simple (aa t n l …)</option>
          </select>
        </Row>
        <Row title="Show Devanagari" description="Show words in Devanagari script (for Garhwali, only where a source printed it).">
          <Toggle checked={s.showDevanagari} onChange={(v) => updateSettings({ showDevanagari: v })} label="Show Devanagari" />
        </Row>
        <Row title="Explanation language" description="Hindi explanations are planned; the course structure already supports them.">
          <select
            value={s.explanationLanguage}
            onChange={(e) => updateSettings({ explanationLanguage: e.target.value as 'en' | 'hi' })}
            className="rounded-lg bg-white px-3 py-2 ring-1 ring-stone-200"
            aria-label="Explanation language"
          >
            <option value="en">English</option>
            <option value="hi" disabled>
              हिन्दी (coming later)
            </option>
          </select>
        </Row>
        <Row title="Reduce motion" description="Turn off animations.">
          <Toggle checked={s.reduceMotion} onChange={(v) => updateSettings({ reduceMotion: v })} label="Reduce motion" />
        </Row>
      </Card>

      <Card id="voice">
        <h2 className="text-xl font-semibold">Computer voice</h2>
        <p className="mt-1 text-sm text-stone-600">
          The <strong>〰</strong> button reads a word aloud with a voice built into your device or browser. It is synthetic speech, not a recording
          of a person. Some devices and browsers include a Nepali voice; none has a Garhwali voice, so Garhwali is read by a Hindi voice and marked
          “approximate”. Native-speaker recordings, when added, always take priority.
        </p>
        <Row title="Show the computer voice button" description="Turn off if you prefer to learn only from the written pronunciation hints.">
          <Toggle checked={s.speech} onChange={(v) => updateSettings({ speech: v })} label="Show the computer voice button" />
        </Row>
        <Row title="Speaking speed" description={`${Math.round(s.speechRate * 100)}% of normal speed. Slower is easier to follow.`}>
          <input
            type="range"
            min={MIN_RATE}
            max={MAX_RATE}
            step={0.05}
            value={s.speechRate}
            onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })}
            aria-label="Speaking speed"
            className="w-48 accent-pine-600"
          />
        </Row>
        <div className="pt-2">
          <VoiceStatus />
          <p className="mt-2 text-xs text-stone-500">
            Voices marked “online voice” are run by your browser’s maker: the word being read is sent to their speech service. Only course text is
            ever read aloud — never anything you type. On-device voices are used whenever one exists.
          </p>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold">Learning</h2>
        <Row title="Daily goal" description="XP you aim to earn each day.">
          <select
            value={s.dailyGoalXp}
            onChange={(e) => updateSettings({ dailyGoalXp: Number(e.target.value) })}
            className="rounded-lg bg-white px-3 py-2 ring-1 ring-stone-200"
            aria-label="Daily goal"
          >
            {[10, 20, 30, 50, 80].map((n) => (
              <option key={n} value={n}>
                {n} XP
              </option>
            ))}
          </select>
        </Row>
        <Row
          title="Open all levels"
          description={`For learners who already understand some ${course.name}. Lets you start anywhere, in both courses; tests still record your scores.`}
        >
          <Toggle checked={s.unlockAll} onChange={(v) => updateSettings({ unlockAll: v })} label="Open all levels" />
        </Row>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold">Your data</h2>
        <p className="mt-1 text-sm text-stone-600">
          Progress for both courses is stored only in this browser. There is no account and your progress is never sent anywhere. Export a
          backup to move it to another device.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={download}>
            Export progress
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            Import progress
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (!f) return;
              if (f.size > MAX_IMPORT_BYTES) {
                setMessage('That file is too large to be a progress backup.');
                return;
              }
              if (!confirm('Replace the progress on this device with the progress in this file?')) return;
              setMessage(importData(await f.text()) ? 'Progress imported.' : 'That file is not a valid progress backup.');
            }}
          />
          <Button
            variant="danger"
            onClick={() => {
              if (confirm('Erase all progress on this device? This cannot be undone.')) {
                reset();
                setMessage('Progress reset.');
              }
            }}
          >
            Reset progress
          </Button>
        </div>
        {message && (
          <p className="mt-3 text-sm font-semibold text-pine-700" role="status">
            {message}
          </p>
        )}
      </Card>

      <Card>
        <h2 id="contribute" className="scroll-mt-24 text-xl font-semibold">
          Contribute corrections and recordings
        </h2>
        <div className="mt-2 space-y-3 text-sm text-stone-700">
          <p>
            All course content lives in plain data files, so corrections never require changing the app. If you speak Garhwali or Nepali you can help in three
            ways:
          </p>
          <ol className="ml-5 list-decimal space-y-2">
            <li>
              <strong>Review items.</strong> Open any word’s “Sources & notes”. Each one lists open questions. Tell us whether the form, meaning and
              label are right for your area.
            </li>
            <li>
              <strong>Record audio.</strong> Record one word or sentence per file (MP3/OGG/M4A), say where you are from, and choose a licence (CC BY
              4.0 is ideal). Recordings are added to <code>public/audio/</code> and listed in <code>public/audio/manifest.json</code>.
            </li>
            <li>
              <strong>Add material.</strong> Everyday sentences for the planned topics (shown on each level page) are especially welcome.
            </li>
          </ol>
          <p>
            Details for maintainers are in the project’s <code>CONTRIBUTING.md</code> and <code>public/audio/README.md</code>.
          </p>
        </div>
      </Card>
    </div>
  );
}
