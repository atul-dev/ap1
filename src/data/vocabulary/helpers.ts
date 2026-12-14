import type { Expression } from '../../types/content';

type Draft = Omit<Expression, 'verified' | 'kind' | 'native'> &
  Partial<Pick<Expression, 'verified' | 'kind' | 'native'>>;

/**
 * Small helper so data files stay readable. It only fills safe defaults:
 * `verified` defaults to false and `native` (Devanagari) to null.
 */
export function expr(d: Draft): Expression {
  return {
    kind: 'word',
    native: null,
    verified: false,
    ...d,
  };
}
