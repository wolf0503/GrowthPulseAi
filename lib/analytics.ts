/**
 * Analytics module for GrowthPulse AI
 * Handles custom event tracking, UTM capture, and GA4 integration.
 *
 * Events tracked:
 *  - cta_click      : Any primary CTA button clicked (with location context)
 *  - form_start     : User focuses the lead capture form for the first time
 *  - form_submit    : Successful form submission
 *  - scroll_depth   : 25 / 50 / 75 / 100 % page scroll milestones
 *  - ab_variant_seen: Which A/B variant was served to this visitor
 *  - pricing_click  : Specific pricing tier clicked
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    _gp_events?: AnalyticsEvent[];
  }
}

export interface AnalyticsEvent {
  name: string;
  properties: Record<string, string | number | boolean>;
  timestamp: number;
}

/** Capture UTM parameters from the current URL and persist to sessionStorage */
export function captureUTMParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const utmValues: Record<string, string> = {};

  utmKeys.forEach((key) => {
    const value = params.get(key);
    if (value) {
      utmValues[key] = value;
      try {
        sessionStorage.setItem(key, value);
      } catch {
        // Storage blocked in private browsing
      }
    }
  });

  // Also load previously stored UTMs (e.g., if user navigated)
  utmKeys.forEach((key) => {
    if (!utmValues[key]) {
      try {
        const stored = sessionStorage.getItem(key);
        if (stored) utmValues[key] = stored;
      } catch {
        // ignore
      }
    }
  });

  return utmValues;
}

/** Get stored UTM params from session */
export function getStoredUTMs(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const result: Record<string, string> = {};
  utmKeys.forEach((key) => {
    try {
      const val = sessionStorage.getItem(key);
      if (val) result[key] = val;
    } catch {
      // ignore
    }
  });
  return result;
}

/** Send an event to GA4 (if loaded) and store in local buffer */
export function trackEvent(
  name: string,
  properties: Record<string, string | number | boolean> = {}
) {
  if (typeof window === 'undefined') return;

  const event: AnalyticsEvent = {
    name,
    properties: { ...properties, ...getStoredUTMs() },
    timestamp: Date.now(),
  };

  // Buffer events locally (useful for debugging / offline)
  if (!window._gp_events) window._gp_events = [];
  window._gp_events.push(event);

  // Forward to GA4 via gtag if available
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, properties);
  }

  // Console in dev
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', name, properties);
  }
}

/** Set up scroll-depth tracking (25 / 50 / 75 / 100) */
export function initScrollDepthTracking() {
  if (typeof window === 'undefined') return;

  const milestones = [25, 50, 75, 100];
  const fired = new Set<number>();

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;

    const pct = Math.round((scrollTop / docHeight) * 100);

    milestones.forEach((milestone) => {
      if (pct >= milestone && !fired.has(milestone)) {
        fired.add(milestone);
        trackEvent('scroll_depth', { depth: milestone, page: window.location.pathname });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}
