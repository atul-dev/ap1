import type { Conversation } from '../../types/content';
import { courseOfId, type CourseId } from '../courses';
import { nepaliConversations } from '../nepali/conversations';

/**
 * Every line below is an attested expression. The dialogues themselves are
 * ASSEMBLED by the course to show how the lines fit together; they are not
 * transcripts of recorded speech. This is shown to learners on every dialogue.
 */
const garhwaliConversations: Conversation[] = [
  {
    id: 'cv-meeting',
    title: 'Meeting someone new',
    situation: 'Two people of similar age meet at a village gathering.',
    speakers: { A: 'Asha', B: 'Kamal' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'g-namaskar' },
      { speaker: 'B', expressionId: 'g-semanya' },
      { speaker: 'A', expressionId: 'p-kan-chha' },
      { speaker: 'B', expressionId: 'p-mi-thik-chhaun' },
      { speaker: 'A', expressionId: 'p-tyar-naun' },
      { speaker: 'B', expressionId: 'p-myar-naam' },
    ],
  },
  {
    id: 'cv-elders',
    title: 'Greeting an elder',
    situation: 'A young person visits their grandmother’s village and greets an elderly neighbour.',
    speakers: { A: 'Young visitor', B: 'Elder' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'g-pailag', note: 'bending to touch the elder’s feet' },
      { speaker: 'B', expressionId: 'g-ji-raya' },
      { speaker: 'B', expressionId: 'p-kan-chha-tum' },
      { speaker: 'A', expressionId: 'p-mi-thik-chhaun' },
      { speaker: 'B', expressionId: 's-mamakot' },
      { speaker: 'A', expressionId: 'c-ho' },
    ],
  },
  {
    id: 'cv-family',
    title: 'Asking about family',
    situation: 'A friend drops by and asks after your sister.',
    speakers: { A: 'Friend', B: 'You' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'p-kan-chha' },
      { speaker: 'B', expressionId: 'p-mi-thik-chhaun' },
      { speaker: 'A', expressionId: 's-tumari-bhain' },
      { speaker: 'B', expressionId: 's-pata-ni' },
      { speaker: 'A', expressionId: 'g-acchi-baat' },
    ],
  },
  {
    id: 'cv-introductions',
    title: 'Introducing yourself and others',
    situation: 'A new student is introduced to the class.',
    speakers: { A: 'New student', B: 'Classmate' },
    assembled: true,
    turns: [
      { speaker: 'B', expressionId: 'p-tyar-naun' },
      { speaker: 'A', expressionId: 'p-myar-naam' },
      { speaker: 'A', expressionId: 's-me-garhwali' },
      { speaker: 'B', expressionId: 's-kukreti-teacher' },
      { speaker: 'A', expressionId: 'g-acchi-baat' },
    ],
  },
];

export const conversations: Conversation[] = [...garhwaliConversations, ...nepaliConversations];

export function conversationsFor(course: CourseId): Conversation[] {
  return conversations.filter((c) => courseOfId(c.id) === course);
}

export const conversationById: Record<string, Conversation> = Object.fromEntries(
  conversations.map((c) => [c.id, c]),
);
