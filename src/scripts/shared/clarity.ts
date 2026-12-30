type ClarityFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

function getClarity(): ClarityFn | undefined {
  if (typeof window === 'undefined') return undefined;
  return typeof window.clarity === 'function' ? window.clarity : undefined;
}

/**
 * Record a named Clarity custom event (no-op if Clarity is disabled or blocked).
 */
export function trackClarityEvent(eventName: string): void {
  const clarity = getClarity();
  if (!clarity || !eventName) return;
  try {
    clarity('event', eventName);
  } catch {
    // Never let analytics interfere with user interactions
  }
}

/**
 * Attach a custom key/value tag to the current Clarity session for filtering recordings/heatmaps.
 */
export function setClarityTag(key: string, value: string | string[]): void {
  const clarity = getClarity();
  if (!clarity || !key) return;
  const cleaned = Array.isArray(value)
    ? value.map((v) => v.trim()).filter(Boolean)
    : value.trim();
  if (!cleaned || (Array.isArray(cleaned) && cleaned.length === 0)) return;
  try {
    clarity('set', key, cleaned);
  } catch {
    // ignore
  }
}

/**
 * Prioritize preserving the current session recording (useful for high-intent leads).
 */
export function upgradeClaritySession(reason: string): void {
  const clarity = getClarity();
  if (!clarity || !reason) return;
  try {
    clarity('upgrade', reason);
  } catch {
    // ignore
  }
}
