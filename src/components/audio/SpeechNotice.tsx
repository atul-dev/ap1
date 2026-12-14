import { Link } from 'react-router-dom';
import { courses, type CourseId } from '../../data/courses';
import { languageName } from '../../services/speech';
import { Notice } from '../common/ui';
import { useSpeech } from './SpeechContext';

/** Explains, for one course, what the "hear it" button will sound like on this device. */
export function SpeechNotice({ course: id }: { course: CourseId }) {
  const { supported, enabled, ready, matchFor } = useSpeech();
  const course = courses[id];
  if (!enabled) {
    return (
      <Notice tone="info">
        The computer voice is switched off. You can turn it on in <Link to="/settings#voice" className="font-semibold underline">Settings</Link>.
      </Notice>
    );
  }
  if (!ready) return null;
  const match = supported ? matchFor(id) : null;
  if (!match) {
    return (
      <Notice tone="caution">
        <span data-testid="speech-notice" data-state="none">
          This browser has no {course.name}, Hindi or Nepali computer voice, so words cannot be read aloud here. On Android, installing the Google
          speech engine’s Nepali or Hindi voice usually adds one. Use the pronunciation hints in the meantime.
        </span>
      </Notice>
    );
  }
  if (match.exact) {
    return (
      <Notice tone="info">
        <span data-testid="speech-notice" data-state="exact">
          Tap <strong>〰 computer voice</strong> on any word to hear it read by your device’s {course.name} voice ({match.voice.name}). It is
          synthetic speech: it gets the sounds of standard {course.name} broadly right, but a native speaker is always the better model.
        </span>
      </Notice>
    );
  }
  return (
    <Notice tone="caution">
      <span data-testid="speech-notice" data-state="approximate">
        Tap <strong>〰 approx.</strong> on any word to hear it, but listen critically: there is no {course.name} computer voice
        {course.id === 'garhwali' ? ' on any device' : ' on this device'}, so a {languageName(match.lang)} voice ({match.voice.name}) reads the
        Devanagari. It will say sounds the {languageName(match.lang)} way
        {course.id === 'garhwali' ? ' — for example the Garhwali ḷ (ळ) and some vowel endings come out wrong.' : '.'} Use it as a rough guide and
        check with a speaker.
      </span>
    </Notice>
  );
}
