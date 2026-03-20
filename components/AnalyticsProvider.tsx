'use client';

import { useEffect } from 'react';
import { captureUTMParams, initScrollDepthTracking } from '@/lib/analytics';

/**
 * Client component that initialises analytics on mount.
 * Placed in the root layout so it runs on every page.
 */
export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 1. Capture UTM params from the URL and persist to session
    captureUTMParams();

    // 2. Start scroll-depth tracking
    const cleanup = initScrollDepthTracking();

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return <>{children}</>;
}
