/**
 * A/B Testing module for GrowthPulse AI
 *
 * Current test: Hero headline variants
 *   Variant A (control) : "Your marketing stack, diagnosed in minutes."
 *   Variant B (variant) : "Stop guessing. Start growing with data."
 *
 * Assignment: 50/50 random split, persisted in localStorage so a user
 * always sees the same variant across sessions on the same device.
 *
 * Tracking: fires `ab_variant_seen` event on first exposure and stores
 * the assignment so it can be attached to lead submissions.
 */

export type ABVariant = 'control' | 'variant';

export interface ABTest {
  id: string;
  control: string;
  variant: string;
}

export const HERO_HEADLINE_TEST: ABTest = {
  id: 'hero_headline_v1',
  control: 'Your marketing stack, diagnosed in minutes.',
  variant: 'Stop guessing. Start growing with data.',
};

export const HERO_SUBLINE_TEST: ABTest = {
  id: 'hero_cta_v1',
  control: 'Get Your Free Diagnostic',
  variant: 'Diagnose My Marketing — Free',
};

const STORAGE_KEY_PREFIX = 'gp_ab_';

/** Deterministically assign or retrieve a variant for a given test */
export function getVariant(test: ABTest): ABVariant {
  if (typeof window === 'undefined') return 'control';

  const storageKey = STORAGE_KEY_PREFIX + test.id;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'control' || stored === 'variant') return stored;

    // Fresh assignment
    const assigned: ABVariant = Math.random() < 0.5 ? 'control' : 'variant';
    localStorage.setItem(storageKey, assigned);
    return assigned;
  } catch {
    // Private browsing / storage blocked → always return control
    return 'control';
  }
}

/** Get the content string for the active variant */
export function getVariantContent(test: ABTest): string {
  const variant = getVariant(test);
  return variant === 'control' ? test.control : test.variant;
}

/** Get all current variant assignments (for attaching to lead data) */
export function getAllVariants(): Record<string, ABVariant> {
  const tests = [HERO_HEADLINE_TEST, HERO_SUBLINE_TEST];
  const result: Record<string, ABVariant> = {};
  tests.forEach((test) => {
    result[test.id] = getVariant(test);
  });
  return result;
}
