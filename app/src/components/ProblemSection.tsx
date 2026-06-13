export default function ProblemSection() {
  const problems = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: '"I just can\'t picture it."',
      description:
        'Your clients can\'t visualise paint colours from a 5cm chip. They say yes, then change their mind when the first coat goes on — costing everyone time and money.',
      stat: '68% of colour decisions get revised at least once',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Every tool needs a finished room.',
      description:
        'Sherwin-Williams, Benjamin Moore, Houzz — every visualiser asks you to photograph an existing room. But you\'re hired to design the room before it\'s built.',
      stat: '0 professional tools work from architectural plans',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Renders take days and cost hundreds.',
      description:
        'Traditional CGI takes 4–8 hours per scene and outsourced renders cost $200–$2,000 per image. Most designers skip it — and pay for that decision later.',
      stat: 'AI reduces rendering time by 99% — from hours to seconds',
    },
  ]

  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest">The problem</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
            Your clients can&apos;t visualise from paint chips.
            <br />
            <span className="text-brand-400 italic">Neither can most software.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            The colour consultation process is broken at the most critical moment — when you need clients to commit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="relative p-6 rounded-2xl bg-gray-800/50 border border-gray-700/50 hover:border-brand-600/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-700/20 text-brand-400 flex items-center justify-center mb-4 group-hover:bg-brand-700/30 transition-colors">
                {problem.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-3">{problem.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-4">{problem.description}</p>
              <div className="pt-4 border-t border-gray-700">
                <p className="text-sm text-brand-400 font-medium">{problem.stat}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
