'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { trackEvent, getStoredUTMs } from '@/lib/analytics';
import { getAllVariants } from '@/lib/ab-test';

const ARR_OPTIONS = [
  'Under $500K',
  '$500K – $1M',
  '$1M – $5M',
  '$5M – $10M',
  '$10M – $20M',
  '$20M+',
];

const TEAM_OPTIONS = ['1–2 people', '3–5 people', '6–10 people', '11–20 people', '20+'];

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid work email'),
  company: z.string().min(1, 'Company name is required'),
  arr: z.string().min(1, 'Please select your ARR range'),
  team_size: z.string().optional(),
  plan_interest: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function LeadCaptureForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [formStarted, setFormStarted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const handleFirstFocus = () => {
    if (!formStarted) {
      setFormStarted(true);
      trackEvent('form_start', { form: 'lead_capture' });
    }
  };

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setServerError('');

    const utms = getStoredUTMs();
    const abVariants = getAllVariants();

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, ...utms, ab_variants: abVariants }),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerError(json.error || 'Something went wrong. Please try again.');
        setSubmitting(false);
        return;
      }

      trackEvent('form_submit', {
        form: 'lead_capture',
        plan_interest: data.plan_interest || 'none',
        arr: data.arr,
      });

      setSubmitted(true);
    } catch {
      setServerError('Network error. Please check your connection and try again.');
      setSubmitting(false);
    }
  };

  // Scroll into view when submitted
  useEffect(() => {
    if (submitted) {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  if (submitted) {
    return (
      <section id="lead-capture" className="relative py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div ref={formRef} className="p-10 rounded-2xl bg-white/3 border border-emerald-500/30 shadow-[0_0_60px_rgba(16,185,129,0.1)]">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">You&apos;re on the list.</h2>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              We&apos;ll reach out within one business day to set up your free diagnostic session.
              In the meantime, check your inbox for a confirmation email.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No credit card needed
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                First diagnostic is free
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="lead-capture" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[500px] bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: copy */}
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 pulse-dot inline-block" />
              Free diagnostic session
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
              Ready to see exactly what&apos;s{' '}
              <span className="text-gradient">costing you growth?</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              Connect your stack, get your score, and walk away with a prioritized plan — all in one session.
              No consultants, no wait, no fluff.
            </p>
            <div className="space-y-3">
              {[
                { icon: '⚡', text: 'Receive your diagnostic in minutes' },
                { icon: '📊', text: '7-dimension score vs. industry benchmarks' },
                { icon: '🗺', text: 'Personalized 90-day action plan' },
                { icon: '🔒', text: 'Your data is never shared or sold' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-base">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div ref={formRef} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="p-7 rounded-2xl bg-white/3 border border-white/8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Full Name <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jane Smith"
                    autoComplete="name"
                    {...register('name')}
                    onFocus={handleFirstFocus}
                    className={`w-full px-4 py-2.5 rounded-lg bg-white/5 border text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      errors.name ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 hover:border-white/20 focus:border-indigo-500/50'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Work Email <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    autoComplete="email"
                    {...register('email')}
                    onFocus={handleFirstFocus}
                    className={`w-full px-4 py-2.5 rounded-lg bg-white/5 border text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      errors.email ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 hover:border-white/20 focus:border-indigo-500/50'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                </div>
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-xs font-medium text-slate-400 mb-1.5">
                  Company Name <span className="text-indigo-400">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Corp"
                  autoComplete="organization"
                  {...register('company')}
                  onFocus={handleFirstFocus}
                  className={`w-full px-4 py-2.5 rounded-lg bg-white/5 border text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                    errors.company ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 hover:border-white/20 focus:border-indigo-500/50'
                  }`}
                />
                {errors.company && <p className="mt-1 text-xs text-red-400">{errors.company.message}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* ARR */}
                <div>
                  <label htmlFor="arr" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Annual Recurring Revenue <span className="text-indigo-400">*</span>
                  </label>
                  <select
                    id="arr"
                    {...register('arr')}
                    onFocus={handleFirstFocus}
                    className={`w-full px-4 py-2.5 rounded-lg bg-[#0D0D2B] border text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer ${
                      errors.arr ? 'border-red-500/50' : 'border-white/10 hover:border-white/20 focus:border-indigo-500/50'
                    }`}
                    defaultValue=""
                  >
                    <option value="" disabled className="text-slate-600">Select range</option>
                    {ARR_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0D0D2B]">{opt}</option>
                    ))}
                  </select>
                  {errors.arr && <p className="mt-1 text-xs text-red-400">{errors.arr.message}</p>}
                </div>

                {/* Team size */}
                <div>
                  <label htmlFor="team_size" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Marketing Team Size
                  </label>
                  <select
                    id="team_size"
                    {...register('team_size')}
                    onFocus={handleFirstFocus}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0D0D2B] border border-white/10 hover:border-white/20 focus:border-indigo-500/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" className="text-slate-600">Select size</option>
                    {TEAM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0D0D2B]">{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Plan interest */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Which plan are you interested in?
                </label>
                <div className="flex gap-2 flex-wrap">
                  {['Starter', 'Growth', 'Scale', 'Not sure yet'].map((plan) => (
                    <label key={plan} className="cursor-pointer">
                      <input
                        type="radio"
                        value={plan}
                        {...register('plan_interest')}
                        className="sr-only peer"
                      />
                      <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-slate-400 peer-checked:border-indigo-500/60 peer-checked:bg-indigo-500/10 peer-checked:text-indigo-300 hover:border-white/20 transition-all">
                        {plan}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-slate-400 mb-1.5">
                  Anything specific you want diagnosed? (optional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="e.g. Our paid media feels off but we can't pinpoint why..."
                  {...register('message')}
                  onFocus={handleFirstFocus}
                  className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-500/50 text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
                />
              </div>

              {/* Server error */}
              {serverError && (
                <div className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {serverError}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white transition-all duration-200 btn-glow cursor-pointer"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  'Get My Free Diagnostic →'
                )}
              </button>

              <p className="text-center text-xs text-slate-600">
                No credit card. No spam. We&apos;ll contact you within 1 business day.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
