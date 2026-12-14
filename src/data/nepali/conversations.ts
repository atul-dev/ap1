import type { Conversation } from '../../types/content';

/**
 * Every line is a course item taken from a source. The dialogues are
 * ASSEMBLED by the course to show the lines in use; they are not transcripts.
 */
export const nepaliConversations: Conversation[] = [
  {
    id: 'ne-cv-meeting',
    title: 'Meeting someone new',
    situation: 'Two adults meet for the first time at a friend’s house in Kathmandu and use polite tapāī̃ forms.',
    speakers: { A: 'Sita', B: 'Prakash' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'ne-g-namaste' },
      { speaker: 'B', expressionId: 'ne-p-how-are-you' },
      { speaker: 'A', expressionId: 'ne-p-fine-thanks' },
      { speaker: 'A', expressionId: 'ne-p-and-you' },
      { speaker: 'B', expressionId: 'ne-p-your-name', note: 'after answering that he is fine too' },
      { speaker: 'A', expressionId: 'ne-p-my-name' },
      { speaker: 'B', expressionId: 'ne-p-nice-to-meet' },
      { speaker: 'A', expressionId: 'ne-g-pheri-bhetaunla', note: 'leaving' },
    ],
  },
  {
    id: 'ne-cv-tea-shop',
    title: 'At a tea shop',
    situation: 'A trekker stops at a tea house on the trail.',
    speakers: { A: 'Trekker', B: 'Owner' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'ne-g-namaste' },
      { speaker: 'B', expressionId: 'ne-g-namaste' },
      { speaker: 'A', expressionId: 'ne-s-tea-please' },
      { speaker: 'A', expressionId: 'ne-s-water-please' },
      { speaker: 'A', expressionId: 'ne-s-tasty', note: 'after drinking' },
      { speaker: 'A', expressionId: 'ne-c-dhanyavad' },
    ],
  },
  {
    id: 'ne-cv-shopping',
    title: 'Buying something at the market',
    situation: 'A customer asks the price of a bag at a stall.',
    speakers: { A: 'Customer', B: 'Shopkeeper' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'ne-g-namaste' },
      { speaker: 'A', expressionId: 'ne-s-how-much' },
      { speaker: 'A', expressionId: 'ne-s-too-expensive', note: 'after hearing the price' },
      { speaker: 'A', expressionId: 'ne-s-ill-take-it', note: 'after a lower price is offered' },
      { speaker: 'A', expressionId: 'ne-c-dhanyavad' },
    ],
  },
  {
    id: 'ne-cv-unwell',
    title: 'Feeling unwell',
    situation: 'A visitor tells a hotel worker that they are ill.',
    speakers: { A: 'Visitor', B: 'Hotel worker' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'ne-c-maaf-garnuhos' },
      { speaker: 'B', expressionId: 'ne-g-hajur' },
      { speaker: 'A', expressionId: 'ne-s-not-well' },
      { speaker: 'A', expressionId: 'ne-s-need-doctor' },
      { speaker: 'A', expressionId: 'ne-s-help-me' },
    ],
  },
  {
    id: 'ne-cv-directions',
    title: 'Finding the way',
    situation: 'A traveller at a bus park checks where a bus is going and asks for directions.',
    speakers: { A: 'Traveller', B: 'Local' },
    assembled: true,
    turns: [
      { speaker: 'A', expressionId: 'ne-c-maaf-garnuhos' },
      { speaker: 'A', expressionId: 'ne-s-where-bus-go' },
      { speaker: 'A', expressionId: 'ne-s-show-map' },
      { speaker: 'B', expressionId: 'ne-s-turn-left' },
      { speaker: 'A', expressionId: 'ne-c-dherai-dhanyavad' },
    ],
  },
];
