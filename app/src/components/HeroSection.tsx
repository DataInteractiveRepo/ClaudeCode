'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const DEMO_PALETTE = [
  { hex: '#F2EDE4', name: 'Lexicon Quarter', brand: 'Dulux', surface: 'Walls' },
  { hex: '#F8F5F0', name: 'Pure White', brand: 'Haymes', surface: 'Ceiling' },
  { hex: '#C4BDB0', name: "Elephant's Breath", brand: 'Farrow & Ball', surface: 'Trim' },
  { hex: '#8E9B7E', name: 'Sage', brand: 'Farrow & Ball', surface: 'Feature wall' },
]

const ROOM_TYPES = ['Living Room', 'Master Bedroom', 'Kitchen', 'Study']

export default function HeroSection() {
  const [activeRoom, setActiveRoom] = useState(0)
  const [activeSwatch, setActiveSwatch] = useState(0)

  useEffect(() => {
    const roomInterval = setInterval(() => {
      setActiveRoom((prev) => (prev + 1) % ROOM_TYPES.length)
    }, 3000)
    const swatchInterval = setInterval(() => {
      setActiveSwatch((prev) => (prev + 1) % DEMO_PALETTE.length)
    }, 1800)
    return () => {
      clearInterval(roomInterval)
      clearInterval(swatchInterval)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-sage-50 pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-sage-100/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-50/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-brand-700 text-xs font-semibold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
            NEW — AI COLOUR VISUALIZATION FOR PROFESSIONALS
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-display font-bold text-gray-900 leading-tight text-balance">
              From floor plan to{' '}
              <span className="italic text-brand-700">client-approved</span>{' '}
              colour palette
            </h1>
            <p className="text-xl md:text-2xl font-display text-brand-600 font-medium">
              — in minutes, not days.
            </p>
          </div>

          {/* Subheading */}
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
            RoomViz AI generates photorealistic room renders with your exact paint colours
            from architectural plans — before the first wall is painted. No existing room required.
          </p>

          {/* Rotating room type */}
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brand-500">
              <path d="M8 1.5L1.5 5v6L8 14.5l6.5-3.5V5L8 1.5z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/>
              <path d="M1.5 5L8 8.5l6.5-3.5M8 8.5V14.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
            </svg>
            <span>Currently visualizing:</span>
            <span className="font-semibold text-gray-900 min-w-[120px] transition-all">
              {ROOM_TYPES[activeRoom]}
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/app/signup"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand-700 text-white font-semibold hover:bg-brand-800 transition-all shadow-lg hover:shadow-xl shadow-brand-700/20 hover:-translate-y-0.5"
            >
              Start free 14-day trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <button className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white border border-brand-200 text-gray-700 font-semibold hover:border-brand-400 hover:bg-brand-50 transition-all shadow-sm">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.25"/>
                <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
              </svg>
              Watch 2-min demo
            </button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-green-500">
                <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              No credit card required
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-green-500">
                <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              5 paint brands included
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-green-500">
                <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Cancel anytime
            </div>
          </div>
        </div>

        {/* Right: Interactive Demo Preview */}
        <div className="relative">
          {/* Main visualization card */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/20 border border-white/50 bg-white">
            {/* Simulated room render */}
            <div
              className="aspect-[4/3] relative flex items-end"
              style={{
                background: `linear-gradient(135deg, ${DEMO_PALETTE[0].hex} 0%, ${DEMO_PALETTE[0].hex}cc 40%, #e8e0d8 100%)`,
              }}
            >
              {/* Room illustration */}
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <svg viewBox="0 0 400 280" className="w-full opacity-30">
                  {/* Floor */}
                  <path d="M20 220 L200 260 L380 220 L380 280 L20 280Z" fill="#8B7355" opacity="0.4"/>
                  {/* Back wall */}
                  <rect x="20" y="40" width="360" height="180" fill={DEMO_PALETTE[0].hex} opacity="0.6"/>
                  {/* Feature wall indicator */}
                  <rect x="20" y="40" width="80" height="180" fill={DEMO_PALETTE[3].hex} opacity="0.4"/>
                  {/* Window */}
                  <rect x="160" y="70" width="80" height="100" rx="2" fill="#C8DCE8" opacity="0.8"/>
                  <line x1="200" y1="70" x2="200" y2="170" stroke="#888" strokeWidth="2"/>
                  <line x1="160" y1="120" x2="240" y2="120" stroke="#888" strokeWidth="2"/>
                  {/* Ceiling */}
                  <rect x="20" y="40" width="360" height="20" fill={DEMO_PALETTE[1].hex} opacity="0.8"/>
                  {/* Skirting/trim */}
                  <rect x="20" y="210" width="360" height="10" fill={DEMO_PALETTE[2].hex} opacity="0.8"/>
                  {/* Sofa suggestion */}
                  <rect x="120" y="185" width="160" height="40" rx="4" fill="#6B5D4F" opacity="0.3"/>
                  <rect x="120" y="170" width="30" height="50" rx="3" fill="#6B5D4F" opacity="0.3"/>
                  <rect x="250" y="170" width="30" height="50" rx="3" fill="#6B5D4F" opacity="0.3"/>
                </svg>
              </div>

              {/* Render status badge */}
              <div className="absolute top-4 left-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  AI Render — Daylight
                </div>
              </div>

              {/* Lighting toggle */}
              <div className="absolute top-4 right-4 flex rounded-lg overflow-hidden border border-white/20">
                {['Day', 'Evening'].map((mode, i) => (
                  <button
                    key={mode}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      i === 0
                        ? 'bg-white/90 text-gray-800'
                        : 'bg-black/40 text-white/70 backdrop-blur-sm'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Active swatch highlight */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass rounded-xl p-3 space-y-2">
                  <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Colour Palette</p>
                  <div className="flex gap-2">
                    {DEMO_PALETTE.map((colour, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-lg overflow-hidden transition-all duration-300 ${
                          i === activeSwatch ? 'ring-2 ring-brand-600 ring-offset-1 scale-105' : ''
                        }`}
                      >
                        <div
                          className="h-8 w-full"
                          style={{ backgroundColor: colour.hex }}
                        />
                        <div className="bg-white px-1 py-0.5">
                          <p className="text-[9px] font-semibold text-gray-800 truncate">{colour.surface}</p>
                          <p className="text-[8px] text-gray-500 truncate">{colour.brand}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card footer */}
            <div className="px-4 py-3 bg-white flex items-center justify-between border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l2.5 2.5 5-5" stroke="#9a6043" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xs text-gray-600 font-medium">Render complete — 28 seconds</span>
              </div>
              <button className="text-xs text-brand-700 font-semibold hover:text-brand-800">
                Share with client →
              </button>
            </div>
          </div>

          {/* Floating cards */}
          <div className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 shadow-lg animate-float">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l2.5 2.5 5-5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Client approved</p>
                <p className="text-[10px] text-gray-500">Living Room palette</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 shadow-lg" style={{ animationDelay: '2s', animation: 'float 6s 2s ease-in-out infinite' }}>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {['#F2EDE4', '#8E9B7E', '#2A4251'].map((hex) => (
                  <div
                    key={hex}
                    className="w-5 h-5 rounded-full border-2 border-white"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">3 renders ready</p>
                <p className="text-[10px] text-gray-500">Master Bedroom</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 animate-bounce">
        <span className="text-xs">Scroll to explore</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
