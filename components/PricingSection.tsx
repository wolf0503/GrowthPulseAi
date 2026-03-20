'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const PLANS = [
  {
    name: 'Starter',
    price: '$499',
    period: '/mo',
    description: 'Perfect for teams getting their first clear picture of marketing performance.',
    integrations: 'Up to 5',
    reports: 'Monthly diagnostic',
    action: 'Quarterly action plan',
    users: '2 seats',
    support: 'Email support',
    cta: 'Start with Starter',
    highlighted: false,
    badge: null,
  },
  {
    name: 'Growth',
    price: '$1,299',
    period: '/mo',
    description: 'The sweet spot for teams ready to move from diagnosis to consistent execution.',
    integrations: 'Up to 15',
    reports: 'Weekly diagnostic',
    action: 'Monthly action plan',
    users: '5 seats',
    support: 'Priority email + chat',
    cta: 'Start Growing',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Scale',
    price: '$2,999',
    period: '/mo',
    description: 'For teams that need real-time visibility and a dedicated partner in their corner.',
    integrations: 'Unlimited',
    reports: 'Daily diagnostic + alerts',
    action: 'Monthly + live dashboard',
    users: 'Unlimited seats',
    support: 'Dedicated success manager',
    cta: 'Talk to Sales',
    highlighted: false,
    badge: null,
  },
];

const FEATURE_ROWS = [
  { label: 'Integrations', key: 'integrations' },
  { label: 'Diagnostic Reports', key: 'reports' },
  { label: 'Action Plans', key: 'action' },
  { label: 'User Seats', key: 'users' },
  { label: 'Support', key: 'support' },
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

export default function PricingSection() {
  const { ref: headerRef, inView: headerIn } = useInView();
  const { ref: cardsRef, inView: cardsIn } = useInView();

  const handlePlanClick = (planName: string, cta: string) => {
    trackEvent('pricing_click', { plan: planName, cta });
    document.getElementById('lead-capture')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="relative pt-12 pb-24 md:py-32 overflow-hidden">
      {/* Background effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-4">
            Transparent pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Pick a plan and{' '}
            <span className="text-gradient">start seeing clearly.</span>
          </h2>
          <p className="text-lg text-slate-400">
            Every plan includes the full 7-dimension diagnostic. No hidden fees, no surprise invoices.
            Cancel any time.
          </p>
        </div>

        {/* Pricing cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 mb-14">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 transition-all duration-700 ${
                cardsIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                plan.highlighted
                  ? 'bg-indigo-600/10 border-2 border-indigo-500/50 shadow-[0_0_60px_rgba(99,102,241,0.15)]'
                  : 'bg-white/3 border border-white/8 hover:border-white/14'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-600 text-white shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name + price */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-500 text-sm">{plan.period}</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{plan.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-7">
                {FEATURE_ROWS.map(({ label, key }) => (
                  <div key={key} className="flex items-start gap-3">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-indigo-400' : 'text-slate-500'}`}
                      fill="currentColor" viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <span className="text-xs text-slate-500">{label}: </span>
                      <span className="text-sm text-slate-200">{plan[key as keyof typeof plan]}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => handlePlanClick(plan.name, plan.cta)}
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  plan.highlighted
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white btn-glow'
                    : 'bg-white/8 hover:bg-white/14 text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ line */}
        <div className="text-center">
          <p className="text-sm text-slate-500">
            All plans include a <strong className="text-slate-300">free initial diagnostic</strong>.
            No credit card required to start.{' '}
            <button
              onClick={() => handlePlanClick('enterprise', 'Custom plan inquiry')}
              className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors cursor-pointer"
            >
              Need a custom plan?
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
