'use client'

import { useState } from 'react'
import Link from 'next/link'

const PLANS = [
  {
    name: 'Starter',
    price: { monthly: 49, annual: 39 },
    description: 'Perfect for independent colour consultants starting out.',
    renders: '50 renders/mo',
    projects: '5 active projects',
    highlight: false,
    features: [
      '50 AI renders per month',
      '5 active projects',
      'All 5 paint brands',
      'Daylight + evening lighting',
      'White-labelled client portal',
      'PDF spec export',
      'Email support',
    ],
    notIncluded: ['Excel spec export', 'Multi-user access', 'API access', 'Custom portal domain'],
    cta: 'Start free trial',
    ctaStyle: 'outline',
  },
  {
    name: 'Professional',
    price: { monthly: 99, annual: 79 },
    description: 'The complete tool for busy colour consultants and interior designers.',
    renders: '200 renders/mo',
    projects: 'Unlimited projects',
    highlight: true,
    badge: 'Most popular',
    features: [
      '200 AI renders per month',
      'Unlimited projects',
      'All 5 paint brands',
      'Daylight + evening lighting',
      'White-labelled client portal',
      'PDF + Excel spec export',
      'Colour story multi-room view',
      'Priority email support',
      'Overage renders at $0.40/each',
    ],
    notIncluded: ['Multi-user access', 'API access', 'Custom portal domain'],
    cta: 'Start free trial',
    ctaStyle: 'filled',
  },
  {
    name: 'Studio',
    price: { monthly: 199, annual: 159 },
    description: 'For design studios and multi-designer firms.',
    renders: 'Unlimited renders',
    projects: 'Unlimited projects',
    highlight: false,
    features: [
      'Unlimited AI renders',
      'Unlimited projects',
      'All 5 paint brands + custom brands',
      'All lighting modes',
      'White-labelled portal with custom domain',
      'PDF + Excel spec export',
      'Colour story multi-room view',
      '3 user seats included',
      'API access',
      'Priority phone + email support',
      'Quarterly strategy call',
    ],
    notIncluded: [],
    cta: 'Start free trial',
    ctaStyle: 'outline',
  },
]

export default function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Simple, transparent pricing.
            <br />
            <span className="text-brand-400 italic">Try free for 14 days.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            No credit card required. Cancel anytime. One saved revision cycle pays for the whole year.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                annual ? 'bg-brand-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  annual ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-gray-500'}`}>
              Annual
              <span className="ml-1.5 text-[10px] bg-brand-700 text-brand-200 px-1.5 py-0.5 rounded-full font-semibold">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 border transition-all ${
                plan.highlight
                  ? 'bg-brand-700 border-brand-600 shadow-2xl shadow-brand-900/50 scale-105'
                  : 'bg-gray-800 border-gray-700 hover:border-gray-600'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-400 text-brand-900">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className={`text-sm ${plan.highlight ? 'text-brand-200' : 'text-gray-400'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold text-white">
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-brand-200' : 'text-gray-400'}`}>/mo</span>
                </div>
                {annual && (
                  <p className={`text-xs mt-1 ${plan.highlight ? 'text-brand-300' : 'text-gray-500'}`}>
                    Billed annually (${annual ? plan.price.annual * 12 : ''}/yr)
                  </p>
                )}
                <div className="flex gap-2 mt-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    plan.highlight ? 'bg-brand-600 text-brand-100' : 'bg-gray-700 text-gray-300'
                  }`}>
                    {plan.renders}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    plan.highlight ? 'bg-brand-600 text-brand-100' : 'bg-gray-700 text-gray-300'
                  }`}>
                    {plan.projects}
                  </span>
                </div>
              </div>

              <Link
                href="/app/signup"
                className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${
                  plan.ctaStyle === 'filled'
                    ? 'bg-white text-brand-800 hover:bg-brand-50 shadow-lg'
                    : plan.highlight
                    ? 'border border-brand-400 text-brand-100 hover:bg-brand-600'
                    : 'border border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white'
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0">
                      <path d="M2.5 7l2.5 2.5 6-6" stroke={plan.highlight ? '#86efac' : '#4ade80'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className={plan.highlight ? 'text-brand-100' : 'text-gray-300'}>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm opacity-40">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0">
                      <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span className={plan.highlight ? 'text-brand-200' : 'text-gray-500'}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-xl font-display font-semibold text-white text-center mb-8">
            Frequently asked questions
          </h3>
          <div className="space-y-4">
            {[
              {
                q: 'Do I need to be technical to use RoomViz AI?',
                a: 'Not at all. If you can upload a PDF and click colours, you can use RoomViz AI. No design software experience required.',
              },
              {
                q: 'How accurate are the colours to the actual paint?',
                a: 'We calibrate every colour to the brand\'s official hex values and LRV. Results are highly accurate — we always recommend confirming with a physical swatch before final specification.',
              },
              {
                q: 'Can I use it for existing rooms, not just new builds?',
                a: 'Yes — you can also upload a photo of an existing room as your input. The plan-based workflow is our unique feature, but photo-based input is also supported.',
              },
              {
                q: 'What happens if I need more renders than my plan allows?',
                a: 'Additional renders are available at $0.40 each, auto-billed at the end of your billing period. You\'ll receive an in-app warning before you exceed your limit.',
              },
              {
                q: 'Can my clients see the renders without logging in?',
                a: 'Yes. Clients receive a unique link and need no account to view renders, approve rooms, or leave comments. Completely frictionless for your clients.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-xl bg-gray-800 border border-gray-700 p-5">
                <p className="font-semibold text-white text-sm mb-2">{q}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
