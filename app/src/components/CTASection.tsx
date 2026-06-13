import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-24 bg-brand-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-brand-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-sage-200/20 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-brand-700 text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
          14-DAY FREE TRIAL — NO CREDIT CARD REQUIRED
        </div>

        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
          Start visualizing your first
          <br />
          project <span className="italic text-brand-700">today.</span>
        </h2>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Join 200+ colour consultants and interior designers who are winning more
          approvals, fewer revisions, and happier clients.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 py-4">
          {[
            { value: '200+', label: 'Designers using RoomViz' },
            { value: '28s', label: 'Average render time' },
            { value: '5', label: 'Paint brands supported' },
            { value: '4.9★', label: 'Average rating' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-display font-bold text-brand-700">{value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <Link
            href="/app/signup"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-brand-700 text-white font-semibold text-lg hover:bg-brand-800 transition-all shadow-lg hover:shadow-xl shadow-brand-700/25 hover:-translate-y-0.5"
          >
            Start free 14-day trial
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3.75 9h10.5M9 3.75L14.25 9 9 14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link
            href="/app/demo"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white border border-brand-200 text-gray-700 font-semibold text-lg hover:border-brand-400 hover:bg-brand-50 transition-all shadow-sm"
          >
            Book a demo call
          </Link>
        </div>

        <p className="text-sm text-gray-400">
          Setup takes 2 minutes. No credit card. Cancel anytime.
        </p>
      </div>
    </section>
  )
}
