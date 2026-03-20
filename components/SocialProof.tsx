'use client';

import { useEffect, useRef, useState } from 'react';

/* ---- Fictional data — clearly marked as illustrative ---- */

const STATS = [
  { value: '500+', label: 'Companies audited', sublabel: 'and counting' },
  { value: '32%', label: 'Avg. ROI improvement', sublabel: 'within 90 days' },
  { value: '4.8', label: 'Customer rating', sublabel: 'out of 5 stars' },
  { value: '$140K', label: 'Avg. waste identified', sublabel: 'per diagnostic' },
];

const TESTIMONIALS = [
  {
    quote:
      "GrowthPulse found $140K in wasted ad spend we didn't even know about. We thought our paid media was fine — the diagnostic proved otherwise within 20 minutes of connecting our accounts.",
    name: 'Rachel Torres',
    role: 'VP Marketing',
    company: 'NovaSpark (fictional)',
    initials: 'RT',
    color: '#6366F1',
  },
  {
    quote:
      "We had 6 tools and zero visibility. GrowthPulse gave us the unified view our team was missing and the action plan our CEO actually read. First time we've had a real growth strategy.",
    name: 'Marcus Webb',
    role: 'Head of Growth',
    company: 'Orbit SaaS (fictional)',
    initials: 'MW',
    color: '#8B5CF6',
  },
  {
    quote:
      "I was skeptical about another analytics tool. But the 7-dimension score made it immediately obvious why we were stuck at the same revenue number for 8 months. Retention was bleeding us dry.",
    name: 'Priya Nair',
    role: 'CEO & Co-founder',
    company: 'Stackr Labs (fictional)',
    initials: 'PN',
    color: '#06B6D4',
  },
];

// Fictional logo placeholders (abstract wordmarks — no real company IP)
const LOGOS = [
  { name: 'NovaSpark', color: '#6366F1' },
  { name: 'OrbitSaaS', color: '#8B5CF6' },
  { name: 'Stackr', color: '#06B6D4' },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function StatCard({ stat, index }: { stat: typeof STATS[0]; index: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold text-gradient mb-1">{stat.value}</div>
      <div className="text-sm font-medium text-white mb-0.5">{stat.label}</div>
      <div className="text-xs text-slate-500">{stat.sublabel}</div>
    </div>
  );
}

function TestimonialCard({ t, index }: { t: typeof TESTIMONIALS[0]; index: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-indigo-500/20 transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-slate-300 leading-relaxed mb-5 italic">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ background: `${t.color}30`, border: `1px solid ${t.color}40` }}
        >
          {t.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
        </div>
      </div>
    </div>
  );
}

export default function SocialProof() {
  const { ref: headerRef, inView: headerIn } = useInView();

  return (
    <section id="proof" className="relative pt-12 pb-12 md:py-32 overflow-hidden">
      {/* Soft glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-violet-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium mb-4">
            Real results (fictional companies — for illustration)
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            The numbers don&apos;t{' '}
            <span className="text-gradient">lie to your face.</span>
          </h2>
          <p className="text-lg text-slate-400">
            Marketing teams using GrowthPulse stop guessing and start making decisions they can defend.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 py-10 px-6 rounded-2xl bg-white/2 border border-white/6">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>

        {/* Logo row */}
        <div className="text-center">
          <p className="text-xs text-slate-600 uppercase tracking-wider mb-6">
            Fictional company logos — for illustration only
          </p>
          <div className="grid grid-cols-3 place-items-center gap-4 sm:flex sm:items-center sm:justify-center sm:gap-10">
            {LOGOS.map((logo) => (
              <div key={logo.name} className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: logo.color }} />
                <span className="text-sm font-semibold text-slate-300 tracking-tight">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
