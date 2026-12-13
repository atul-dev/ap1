/**
 * Leitner-style spaced repetition. Each learned expression sits in a box
 * (1–6). A correct answer moves it up a box and schedules it further out;
 * a mistake sends it back to box 1, due again soon.
 */
export interface Card {
  id: string;
  box: number;
  due: number; // epoch ms
  lapses: number;
  reviews: number;
  lastReviewed?: number;
}

const DAY = 24 * 60 * 60 * 1000;
/** Interval after reaching each box (index = box). */
export const INTERVALS_DAYS = [0, 0, 1, 3, 7, 16, 35];
export const MAX_BOX = 6;

export function newCard(id: string, now: number): Card {
  // Due tomorrow: the lesson itself was the first exposure.
  return { id, box: 1, due: now + DAY, lapses: 0, reviews: 0 };
}

export function review(card: Card, correct: boolean, now: number): Card {
  if (correct) {
    const box = Math.min(card.box + 1, MAX_BOX);
    return { ...card, box, due: now + INTERVALS_DAYS[box] * DAY, reviews: card.reviews + 1, lastReviewed: now };
  }
  // Due again in ten minutes, so it reappears in the same day's review.
  return { ...card, box: 1, due: now + 10 * 60 * 1000, lapses: card.lapses + 1, reviews: card.reviews + 1, lastReviewed: now };
}

export function dueCards(cards: Record<string, Card>, now: number): Card[] {
  return Object.values(cards)
    .filter((c) => c.due <= now)
    .sort((a, b) => a.due - b.due);
}

/** Items the learner most often gets wrong. */
export function weakCards(cards: Record<string, Card>, limit = 12): Card[] {
  return Object.values(cards)
    .filter((c) => c.lapses > 0 || c.box <= 2)
    .sort((a, b) => b.lapses - a.lapses || a.box - b.box)
    .slice(0, limit);
}

export function strength(card: Card): 'new' | 'learning' | 'familiar' | 'strong' {
  if (card.reviews === 0) return 'new';
  if (card.box <= 2) return 'learning';
  if (card.box <= 4) return 'familiar';
  return 'strong';
}
