'use client';

import { useEffect, useRef, useState } from 'react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  highlight?: string;
}

const FEATURES: Feature[] = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    title: 'One-Click Stack Integration',
    description:
      'Connects to HubSpot, Google Analytics, Meta Ads, Klaviyo, Salesforce, and 30+ tools via API in under 5 minutes. No engineers required — if you can click, you can integrate.',
    badge: '30+ integrations',
    highlight: '5-minute setup',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: '7-Dimension Growth Score',
    description:
      "Proprietary scoring algorithm rates acquisition, activation, retention, revenue, referral, SEO health, and paid media efficiency on a 0–100 scale — benchmarked against your industry peers, not some generic average.",
    badge: 'Proprietary algorithm',
    highlight: 'Industry benchmarks',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'AI-Generated Action Plan',
    description:
      'Produces a prioritized 90-day roadmap with specific recommendations ranked by expected impact and effort. No vague advice — each action links directly to a gap in your diagnostic score.',
    badge: '90-day roadmap',
    highlight: 'Impact-ranked actions',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Executive Summary Report',
    description:
      'Auto-generates a board-ready PDF with key findings, visualized scores, and strategic recommendations. Walk into your next leadership meeting with something that looks like you hired a fractional CMO.',
    badge: 'Board-ready PDF',
    highlight: 'Auto-generated',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
      </svg>
    ),
    title: 'Live Dashboard',
    description:
      'Real-time monitoring of all 7 dimensions with alerts when performance dips below benchmarks. Stop flying blind between monthly reports — know when something breaks the moment it breaks.',
    badge: 'Real-time alerts',
    highlight: 'Always-on monitoring',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`group relative p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-indigo-500/30 hover:bg-white/5 transition-all duration-500 cursor-default ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/15 group-hover:border-indigo-500/30 transition-all duration-300">
        {feature.icon}
      </div>

      {/* Content */}
      <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-4">{feature.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {feature.badge && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/15">
            {feature.badge}
          </span>
        )}
        {feature.highlight && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/15">
            {feature.highlight}
          </span>
        )}
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 60%)' }} />
    </div>
  );
}

export default function FeaturesSection() {
  const { ref, inView } = useInView();

  return (
    <section id="features" className="relative pt-24 pb-12 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium mb-4">
            Everything you need
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Stop living in{' '}
            <span className="text-gradient">five separate tabs.</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            GrowthPulse connects to your existing tools and surfaces what matters — so your
            2–8 person team can act like they have a dedicated growth strategist on staff.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.slice(0, 3).map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
          {/* Bottom row: 2 cards centered */}
          <div className="sm:col-span-2 lg:col-span-3 grid sm:grid-cols-2 gap-5 lg:px-24">
            {FEATURES.slice(3).map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i + 3} />
            ))}
          </div>
        </div>

        {/* Integration logos strip */}
        <div className="mt-16 text-center">
          <p className="text-xs text-slate-600 uppercase tracking-wider mb-6">Connects to your entire stack</p>
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-50">
            {['HubSpot', 'Salesforce', 'Google Analytics', 'Meta Ads', 'Klaviyo', 'Stripe', 'Mixpanel', 'Intercom'].map((tool) => (
              <span key={tool} className="text-sm font-medium text-slate-400 px-3 py-1.5 rounded-lg border border-white/8">
                {tool}
              </span>
            ))}
            <span className="text-sm text-slate-600">+22 more</span>
          </div>
        </div>
      </div>
    </section>
  );
}
