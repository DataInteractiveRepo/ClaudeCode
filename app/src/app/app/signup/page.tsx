import Link from 'next/link'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-sage-50 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-sage-600 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="6" height="6" rx="1" fill="white" opacity="0.9"/>
              <rect x="9" y="1" width="6" height="6" rx="1" fill="white" opacity="0.7"/>
              <rect x="1" y="9" width="6" height="6" rx="1" fill="white" opacity="0.7"/>
              <rect x="9" y="9" width="6" height="6" rx="1" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <span className="font-display font-semibold text-lg text-gray-900">
            RoomViz <span className="text-brand-600">AI</span>
          </span>
        </Link>
        <p className="text-sm text-gray-500">
          Already have an account?{' '}
          <Link href="/app" className="text-brand-700 font-semibold hover:text-brand-800">
            Sign in
          </Link>
        </p>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Trial badge */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-brand-700 text-xs font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
              14-DAY FREE TRIAL — NO CREDIT CARD
            </div>
            <h1 className="text-2xl font-display font-bold text-gray-900">
              Start your free trial
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Set up takes 2 minutes. Generate your first render today.
            </p>
          </div>

          {/* Google OAuth */}
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm text-sm font-medium text-gray-700 mb-4">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Email form */}
          <form className="space-y-4" action="/app/dashboard">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  First name
                </label>
                <input
                  type="text"
                  placeholder="Sarah"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Last name
                </label>
                <input
                  type="text"
                  placeholder="Mitchell"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Work email
              </label>
              <input
                type="email"
                placeholder="sarah@studiomitchell.com.au"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password (8+ characters)"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                What best describes you?
              </label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all bg-white">
                <option value="">Select your role...</option>
                <option>Colour Consultant</option>
                <option>Interior Designer</option>
                <option>Interior Design Firm</option>
                <option>Architect</option>
                <option>Builder / Developer</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 transition-all shadow-lg shadow-brand-700/20 hover:-translate-y-0.5 mt-2"
            >
              Start free 14-day trial
            </button>

            <p className="text-xs text-gray-400 text-center leading-relaxed">
              By creating an account, you agree to our{' '}
              <Link href="/terms" className="text-brand-600 hover:underline">Terms of Service</Link>
              {' '}and{' '}
              <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>.
              No credit card required.
            </p>
          </form>
        </div>
      </main>

      {/* Trust bar */}
      <div className="border-t border-gray-100 py-4 bg-white/80">
        <div className="max-w-md mx-auto px-6 flex justify-center gap-8 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1L1 3.5v4C1 9.93 3.27 11.76 6 12c2.73-.24 5-2.07 5-4.5v-4L6 1z" stroke="#9a6043" strokeWidth="1" strokeLinejoin="round"/></svg>
            Secure & encrypted
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5 5-5" stroke="#9a6043" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>
            No credit card
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5 5-5" stroke="#9a6043" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Cancel anytime
          </div>
        </div>
      </div>
    </div>
  )
}
