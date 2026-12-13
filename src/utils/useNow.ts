import { useState } from 'react';

/** Timestamp captured once per mount, keeping render functions pure. */
export function useNow(): number {
  const [now] = useState(() => Date.now());
  return now;
}
