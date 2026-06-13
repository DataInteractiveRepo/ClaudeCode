import Link from 'next/link'

const LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Paint colour library', href: '/colours' },
  ],
  Resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'Case studies', href: '/case-studies' },
    { label: 'Colour guides', href: '/guides' },
    { label: 'Help centre', href: '/help' },
    { label: 'Book a demo', href: '/demo' },
  ],
  Compare: [
    { label: 'vs. Sherwin-Williams ColorSnap', href: '/compare/vs-sherwin-williams' },
    { label: 'vs. Houzz Pro', href: '/compare/vs-houzz-pro' },
    { label: 'vs. RoomGPT', href: '/compare/vs-roomgpt' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top: Logo + tagline + links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-gray-800">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-sage-600 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="1" width="6" height="6" rx="1" fill="white" opacity="0.9"/>
                  <rect x="9" y="1" width="6" height="6" rx="1" fill="white" opacity="0.7"/>
                  <rect x="1" y="9" width="6" height="6" rx="1" fill="white" opacity="0.7"/>
                  <rect x="9" y="9" width="6" height="6" rx="1" fill="white" opacity="0.5"/>
                </svg>
              </div>
              <span className="font-display font-semibold text-white">
                RoomViz <span className="text-brand-400">AI</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              The colour visualization platform built for how designers actually work — from floor plan to client approval.
            </p>
            <div className="flex gap-3">
              {['Instagram', 'Pinterest', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                  aria-label={social}
                >
                  <span className="text-[10px] font-bold text-gray-400">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <h4 className="text-white font-semibold text-sm">{category}</h4>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm hover:text-brand-400 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom: Copyright + paint brands */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">© 2026 RoomViz AI. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs">
            <span>Paint libraries:</span>
            {['Dulux', 'Taubmans', 'Resene', 'Haymes', 'Farrow & Ball'].map((brand) => (
              <span key={brand} className="px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
