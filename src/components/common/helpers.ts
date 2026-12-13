import type { UsageLabel } from '../../types/content';

/** Joins class names, skipping falsy values. */
export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ');
}

export const labelText: Record<UsageLabel, string> = {
  common: 'Commonly understood',
  alternative: 'Alternative form',
  'region-specific': 'Region-specific',
  traditional: 'Traditional',
  informal: 'Informal',
  respectful: 'Respectful',
  loanword: 'Loanword',
};
