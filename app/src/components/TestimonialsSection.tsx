const TESTIMONIALS = [
  {
    quote:
      'I showed my client a rendered kitchen in their actual floor plan before we\'d even broken ground. She approved the palette on the spot. No revision. Absolutely game-changing.',
    name: 'Sarah M.',
    role: 'Colour Consultant',
    location: 'Melbourne, VIC',
    initials: 'SM',
    color: '#9a6043',
    rating: 5,
  },
  {
    quote:
      'I was outsourcing renders at $300 each and waiting 3 days. Now I generate 20 in an afternoon for less than the cost of my morning coffee. The ROI was immediate.',
    name: 'James K.',
    role: 'Interior Designer',
    location: 'Sydney, NSW',
    initials: 'JK',
    color: '#527f57',
    rating: 5,
  },
  {
    quote:
      'My clients used to take weeks to approve colours — too nervous to commit without seeing the finished result. With RoomViz, they approve in the same consultation session.',
    name: 'Louise T.',
    role: 'Colour Consultant',
    location: 'Auckland, NZ',
    initials: 'LT',
    color: '#2A4251',
    rating: 5,
  },
  {
    quote:
      'The Farrow & Ball colour accuracy is remarkable. Hague Blue renders exactly as it looks on a painted wall — clients trust it immediately. Worth every cent of the subscription.',
    name: 'Emma R.',
    role: 'Interior Design Director',
    location: 'Brisbane, QLD',
    initials: 'ER',
    color: '#7B8B8C',
    rating: 5,
  },
  {
    quote:
      'We spec for multi-brand colour palettes in every project. Being able to mix Dulux, Resene, and Farrow & Ball in one render — and actually see it — is something no other tool offers.',
    name: 'David W.',
    role: 'Principal Designer',
    location: 'Perth, WA',
    initials: 'DW',
    color: '#C09370',
    rating: 5,
  },
  {
    quote:
      'The client portal is incredibly professional. My brand logo, my studio name, my project. Clients don\'t even realise it\'s a third-party tool — it feels like my own platform.',
    name: 'Priya N.',
    role: 'Colour & Design Consultant',
    location: 'Adelaide, SA',
    initials: 'PN',
    color: '#857F77',
    rating: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B">
          <path d="M7 1l1.8 3.6 4 .6-2.9 2.8.7 4L7 10l-3.6 2 .7-4L1.2 5.2l4-.6L7 1z"/>
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-brand-600 text-sm font-semibold uppercase tracking-widest">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Designers who stopped
            <br />
            <span className="italic text-brand-700">losing clients to indecision</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 14 14" fill="#F59E0B">
                  <path d="M7 1l1.8 3.6 4 .6-2.9 2.8.7 4L7 10l-3.6 2 .7-4L1.2 5.2l4-.6L7 1z"/>
                </svg>
              ))}
            </div>
            <span className="text-gray-600 text-sm font-medium">4.9 / 5 from 200+ designers</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="relative p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all"
            >
              {/* Quote mark */}
              <div className="absolute top-4 right-5 text-5xl text-gray-100 font-display leading-none select-none">
                &ldquo;
              </div>

              <StarRating count={t.rating} />

              <blockquote className="mt-4 text-gray-700 text-sm leading-relaxed relative z-10">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">
                    {t.role} · {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
