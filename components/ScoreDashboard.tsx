'use client';

import { useEffect, useState } from 'react';

interface Dimension {
  label: string;
  score: number;
  benchmark: number;
  color: string;
  icon: string;
}

const DIMENSIONS: Dimension[] = [
  { label: 'Acquisition', score: 78, benchmark: 62, color: '#6366F1', icon: '↗' },
  { label: 'Activation',  score: 54, benchmark: 58, color: '#8B5CF6', icon: '⚡' },
  { label: 'Retention',   score: 41, benchmark: 65, color: '#EC4899', icon: '♻' },
  { label: 'Revenue',     score: 83, benchmark: 70, color: '#10B981', icon: '$' },
  { label: 'Referral',    score: 29, benchmark: 45, color: '#F59E0B', icon: '★' },
  { label: 'SEO Health',  score: 66, benchmark: 60, color: '#06B6D4', icon: '🔍' },
  { label: 'Paid Media',  score: 47, benchmark: 55, color: '#F97316', icon: '◈' },
];

function ScoreRing({ score, color, size = 56 }: { score: number; color: string; size?: number }) {
  const [animated, setAnimated] = useState(0);
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 200);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rotate-[-90deg]">
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5"
      />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke={color} strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)' }}
      />
    </svg>
  );
}

export default function ScoreDashboard() {
  const overallScore = Math.round(DIMENSIONS.reduce((s, d) => s + d.score, 0) / DIMENSIONS.length);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const getStatus = (score: number, benchmark: number) => {
    if (score >= benchmark + 10) return { label: 'Outperforming', color: 'text-emerald-400' };
    if (score >= benchmark - 5) return { label: 'On Track', color: 'text-blue-400' };
    return { label: 'Below Benchmark', color: 'text-amber-400' };
  };

  return (
    <div
      className={`relative w-full max-w-md transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Main card */}
      <div className="relative glow-border rounded-2xl bg-white/3 backdrop-blur-sm p-6 overflow-hidden">
        {/* Shimmer overlay */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none shimmer" />

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Overall Growth Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-white">{overallScore}</span>
              <span className="text-slate-400 text-lg">/100</span>
            </div>
          </div>
          <div className="relative">
            <ScoreRing score={overallScore} color="#6366F1" size={72} />
            <div className="absolute inset-0 flex items-center justify-center rotate-90">
              <span className="text-sm font-bold text-indigo-400">{overallScore}</span>
            </div>
          </div>
        </div>

        {/* Alert banner */}
        <div className="mb-4 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center gap-2">
          <span className="text-amber-400 text-xs">⚠</span>
          <p className="text-xs text-amber-300">
            <strong>3 dimensions below benchmark.</strong> AI action plan ready.
          </p>
        </div>

        {/* Dimension list */}
        <div className="space-y-2.5">
          {DIMENSIONS.map((dim) => {
            const status = getStatus(dim.score, dim.benchmark);
            return (
              <div key={dim.label} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs"
                  style={{ backgroundColor: `${dim.color}20`, color: dim.color }}>
                  {dim.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-300 font-medium">{dim.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs ${status.color}`}>{dim.score}</span>
                      <span className="text-xs text-slate-600">/ {dim.benchmark} avg</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: visible ? `${dim.score}%` : '0%',
                        backgroundColor: dim.color,
                        transitionDelay: `${DIMENSIONS.indexOf(dim) * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-white/8 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            <span className="text-xs text-slate-500">Live dashboard</span>
          </div>
          <span className="text-xs text-slate-600">Updated just now</span>
        </div>
      </div>

      {/* Floating mini card */}
      <div className="absolute -bottom-4 -right-4 glow-border rounded-xl bg-[#0D0D2B] p-3 shadow-xl float">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <p className="text-white text-xs font-semibold">+32% ROI</p>
            <p className="text-slate-500 text-xs">avg. 90-day lift</p>
          </div>
        </div>
      </div>
    </div>
  );
}
