export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/6 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M3 13L7 8L10 11L14 5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="14" cy="4" r="2" fill="#818CF8"/>
                </svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-400">
              GrowthPulse AI
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <a href="#features" className="hover:text-slate-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-slate-400 transition-colors">Pricing</a>
            <a href="#lead-capture" className="hover:text-slate-400 transition-colors">Get Started</a>
            <span className="text-slate-800">Privacy Policy</span>
            <span className="text-slate-800">Terms of Service</span>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-slate-700">
            © {year} GrowthPulse AI. All rights reserved.
          </p>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-center text-xs text-slate-800 leading-relaxed max-w-2xl mx-auto">
          Testimonials, company names, and statistics shown are fictional and used for illustrative purposes only.
          GrowthPulse AI is a prototype project built as part of a developer assessment.
        </p>
      </div>
    </footer>
  );
}
