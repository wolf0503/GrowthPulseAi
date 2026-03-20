'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { getVariant, getVariantContent, HERO_HEADLINE_TEST, HERO_SUBLINE_TEST } from '@/lib/ab-test';
import ScoreDashboard from './ScoreDashboard';

export default function HeroSection() {
  const [headline, setHeadline] = useState(HERO_HEADLINE_TEST.control);
  const [ctaLabel, setCtaLabel] = useState(HERO_SUBLINE_TEST.control);
  const [variant, setVariant] = useState<'control' | 'variant'>('control');

  useEffect(() => {
    const v = getVariant(HERO_HEADLINE_TEST);
    setVariant(v);
    setHeadline(getVariantContent(HERO_HEADLINE_TEST));
    setCtaLabel(getVariantContent(HERO_SUBLINE_TEST));
    trackEvent('ab_variant_seen', { test: HERO_HEADLINE_TEST.id, variant: v });
  }, []);

  const handleCTAClick = () => {
    trackEvent('cta_click', { location: 'hero', label: ctaLabel, variant });
    document.getElementById('lead-capture')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWatchDemo = () => {
    trackEvent('cta_click', { location: 'hero', label: 'Watch Demo' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden gradient-mesh grid-pattern">
      {/* Animated background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 pulse-dot inline-block" />
              AI-Powered Marketing Diagnostics
            </div>

            {/* Headline — A/B tested */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
              {variant === 'control' ? (
                <>
                  Your marketing stack,{' '}
                  <span className="text-gradient">diagnosed in minutes.</span>
                </>
              ) : (
                <>
                  Stop guessing.{' '}
                  <span className="text-gradient">Start growing with data.</span>
                </>
              )}
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              GrowthPulse AI connects to your entire marketing stack and generates a{' '}
              <strong className="text-slate-200">7-dimension diagnostic report</strong> — scoring
              acquisition, retention, revenue, SEO and more against industry benchmarks.
              Your personalized 90-day action plan is ready in minutes.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                onClick={handleCTAClick}
                className="group px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 btn-glow cursor-pointer"
              >
                {ctaLabel}
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <a
                href="#features"
                onClick={handleWatchDemo}
                className="px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer text-center"
              >
                See How It Works
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No credit card required
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                First report free
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Setup in 5 minutes
              </div>
            </div>
          </div>

          {/* Right: Score Dashboard visualization */}
          <div className="flex justify-center lg:justify-end">
            <ScoreDashboard />
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07071A] to-transparent pointer-events-none" />
    </section>
  );
}
