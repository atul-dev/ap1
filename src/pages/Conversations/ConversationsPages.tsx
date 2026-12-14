import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, PageHeader } from '../../components/common/ui';
import { AssembledNotice, DialogueView } from '../../components/lessons/Blocks';
import { NativeText } from '../../components/lessons/ExpressionCard';
import { conversationById, conversationsFor } from '../../data/conversations';
import { courses, courseOfId } from '../../data/courses';
import { useCourse, useFollowCourse } from '../../progress/useCourse';
import { lessons } from '../../data/curriculum';
import { expressionById } from '../../data/vocabulary';
import { NotFoundPage } from '../NotFoundPage';

export function ConversationsPage() {
  const course = useCourse();
  const conversations = conversationsFor(course.id);
  return (
    <div>
      <PageHeader eyebrow="Conversations" title="Dialogues to study">
        Short exchanges for everyday situations. Read them, then practise taking each part.
      </PageHeader>
      <div className="mb-6">
        <AssembledNotice />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {conversations.map((c) => {
          const lesson = lessons.find((l) => l.conversationId === c.id);
          return (
            <Link key={c.id} to={`/conversations/${c.id}`} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 hover:ring-pine-300">
              <h2 className="text-xl font-semibold">{c.title}</h2>
              <p className="mt-1 text-sm text-stone-600">{c.situation}</p>
              <p className="mt-3 text-xs text-stone-500">
                {c.turns.length} lines{lesson ? ` · practised in “${lesson.title}”` : ''}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Study one dialogue: read it, or play one role while the other is shown. */
export function ConversationPage() {
  const { conversationId = '' } = useParams();
  const conv = conversationById[conversationId];
  useFollowCourse(conversationId, !!conv);
  const [role, setRole] = useState<'A' | 'B' | null>(null);
  const [revealed, setRevealed] = useState<number[]>([]);
  if (!conv) return <NotFoundPage />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/conversations" className="text-sm font-semibold text-pine-700">
        ← All conversations
      </Link>
      <PageHeader eyebrow="Conversation" title={conv.title} />
      <AssembledNotice />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Study mode">
        <Button variant={role === null ? 'primary' : 'secondary'} onClick={() => setRole(null)}>
          Read the dialogue
        </Button>
        <Button variant={role === 'A' ? 'primary' : 'secondary'} onClick={() => { setRole('A'); setRevealed([]); }}>
          Play {conv.speakers.A}
        </Button>
        <Button variant={role === 'B' ? 'primary' : 'secondary'} onClick={() => { setRole('B'); setRevealed([]); }}>
          Play {conv.speakers.B}
        </Button>
      </div>

      {role === null ? (
        <DialogueView conversationId={conv.id} />
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-stone-600">
            Say your line aloud in {courses[courseOfId(conv.id)].name} from the English prompt, then tap to check.
          </p>
          <ol className="space-y-3">
            {conv.turns.map((t, i) => {
              const e = expressionById[t.expressionId];
              const mine = t.speaker === role;
              const show = !mine || revealed.includes(i);
              return (
                <li key={i} className={mine ? 'flex justify-end' : 'flex justify-start'}>
                  <div className={'max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ' + (mine ? 'bg-marigold-50 ring-1 ring-marigold-200' : 'bg-white ring-1 ring-stone-200')}>
                    <p className="mb-1 text-xs font-semibold text-stone-500">{mine ? `You (${conv.speakers[t.speaker]})` : conv.speakers[t.speaker]}</p>
                    {show ? (
                      <>
                        <NativeText expr={e} />
                        <p className="text-sm text-stone-600">{e.english}</p>
                      </>
                    ) : (
                      <button type="button" onClick={() => setRevealed((r) => [...r, i])} className="text-left">
                        <p className="text-stone-800">“{e.english}”</p>
                        <p className="mt-1 text-sm font-semibold text-pine-700">Tap to check your answer</p>
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
