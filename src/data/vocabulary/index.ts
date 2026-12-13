import type { Category, Expression } from '../../types/content';
import { basics } from './basics';
import { sentences } from './sentences';
import { topics } from './topics';

export const expressions: Expression[] = [...basics, ...topics, ...sentences];

export const expressionById: Record<string, Expression> = Object.fromEntries(
  expressions.map((e) => [e.id, e]),
);

export function getExpression(id: string): Expression {
  const e = expressionById[id];
  if (!e) throw new Error(`Unknown expression id: ${id}`);
  return e;
}

export const categoryLabels: Record<Category, string> = {
  greetings: 'Greetings',
  courtesy: 'Courtesy',
  questions: 'Questions & places',
  pronouns: 'Pronouns',
  family: 'Family',
  numbers: 'Numbers',
  time: 'Time',
  days: 'Days of the week',
  colours: 'Colours',
  body: 'Body',
  animals: 'Animals',
  nature: 'Nature',
  food: 'Food',
  people: 'People',
  describing: 'Describing',
  directions: 'Directions',
  verbs: 'Verbs',
  'grammar-words': 'Grammar words',
  everyday: 'Everyday sentences',
  culture: 'Culture',
  proverbs: 'Proverbs',
};
