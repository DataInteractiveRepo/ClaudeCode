const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 17l4-4 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="1" y="1" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Works from plans, not photos',
    description:
      'Upload any PDF or image floor plan. Our AI identifies rooms, extracts boundaries, and generates renders — before a space is built or painted. The only tool that works at the design stage.',
    tag: 'Industry first',
    tagColor: 'brand',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11 1v3M11 18v3M1 11h3M18 11h3M4.2 4.2l2.1 2.1M15.7 15.7l2.1 2.1M4.2 17.8l2.1-2.1M15.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Brand-accurate paint colours',
    description:
      'Every colour rendered to its exact hex value and LRV. Works across Dulux, Taubmans, Resene, Haymes, and Farrow & Ball. Specify different brands in the same room — just like you do in real life.',
    tag: '2,500+ colours',
    tagColor: 'sage',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M18 8h1a2 2 0 010 4h-1M2 8h16v9a2 2 0 01-2 2H4a2 2 0 01-2-2V8zM6 1v3M10 1v3M14 1v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Day & evening lighting modes',
    description:
      'See exactly how your colour selections change under natural daylight vs. evening artificial light. LRV-calibrated rendering accounts for room orientation and light source type.',
    tag: 'Lighting simulation',
    tagColor: 'brand',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'White-labelled client portal',
    description:
      'Share a professional link — branded with your business name and logo. Clients view renders, approve rooms, leave comments, and sign off — without creating an account.',
    tag: 'Your brand, your portal',
    tagColor: 'sage',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Contractor-ready spec export',
    description:
      'When your client approves, export a professional PDF spec sheet: every room, every surface, every paint code, LRV, finish, and quantity estimate. Ready for the builder, painter, or quantity surveyor.',
    tag: 'One-click export',
    tagColor: 'brand',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="1" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 8h12M5 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Colour story — all rooms, one view',
    description:
      'See the entire floor plan with all room palettes at a glance. Check transitions between rooms, open-plan flow, and palette coherence — not just individual rooms in isolation.',
    tag: 'Whole-home view',
    tagColor: 'sage',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-brand-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-brand-600 text-sm font-semibold uppercase tracking-widest">Features</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Built for how colour consultants
            <br />
            <span className="italic text-brand-700">actually work</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Every feature addresses a real pain point in the professional colour consultation workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-brand-100 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors border border-brand-100">
                {feature.icon}
              </div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 text-base leading-snug flex-1 pr-2">
                  {feature.title}
                </h3>
                <span
                  className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    feature.tagColor === 'brand'
                      ? 'bg-brand-100 text-brand-700'
                      : 'bg-sage-100 text-sage-700'
                  }`}
                >
                  {feature.tag}
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
