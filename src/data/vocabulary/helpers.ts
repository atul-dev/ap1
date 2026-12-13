import type { Expression } from '../../types/content';

type Draft = Omit<Expression, 'verified' | 'kind' | 'garhwali'> &
  Partial<Pick<Expression, 'verified' | 'kind' | 'garhwali'>>;

/**
 * Small helper so data files stay readable. It only fills safe defaults:
 * `verified` defaults to false and `garhwali` (Devanagari) to null.
 */
export function expr(d: Draft): Expression {
  return {
    kind: 'word',
    garhwali: null,
    verified: false,
    ...d,
  };
}
