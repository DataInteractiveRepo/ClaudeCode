'use client'

import { useState } from 'react'

const STEPS = [
  {
    number: '01',
    title: 'Upload your floor plan',
    description:
      'Import any PDF, JPG, or PNG floor plan. Our AI automatically detects and labels each room. No drawing or re-entry required.',
    detail: 'Supports single-storey and multi-storey plans. Room polygons are extracted automatically with one-click label correction.',
    visual: (
      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100">
        <div className="bg-gray-50 rounded-lg p-3">
          {/* Floor plan illustration */}
          <svg viewBox="0 0 300 200" className="w-full" fill="none">
            <rect x="10" y="10" width="280" height="180" rx="4" stroke="#D1C4B4" strokeWidth="2" strokeDasharray="6 3"/>
            {/* Rooms */}
            <rect x="10" y="10" width="140" height="100" fill="#F5F0E8" stroke="#B0A090" strokeWidth="1.5"/>
            <text x="80" y="65" textAnchor="middle" fontSize="9" fill="#7A6A5A" fontWeight="600">Living Room</text>
            <rect x="150" y="10" width="140" height="100" fill="#EAF0EA" stroke="#B0A090" strokeWidth="1.5"/>
            <text x="220" y="65" textAnchor="middle" fontSize="9" fill="#7A6A5A" fontWeight="600">Master Bedroom</text>
            <rect x="10" y="110" width="90" height="80" fill="#EAE8F0" stroke="#B0A090" strokeWidth="1.5"/>
            <text x="55" y="153" textAnchor="middle" fontSize="8" fill="#7A6A5A" fontWeight="600">Kitchen</text>
            <rect x="100" y="110" width="90" height="80" fill="#F0EAE8" stroke="#B0A090" strokeWidth="1.5"/>
            <text x="145" y="153" textAnchor="middle" fontSize="8" fill="#7A6A5A" fontWeight="600">Bathroom</text>
            <rect x="190" y="110" width="100" height="80" fill="#EAF0E8" stroke="#B0A090" strokeWidth="1.5"/>
            <text x="240" y="153" textAnchor="middle" fontSize="8" fill="#7A6A5A" fontWeight="600">Study</text>
            {/* Detected room badges */}
            <circle cx="80" cy="45" r="6" fill="#9a6043"/>
            <text x="80" y="48" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">AI</text>
          </svg>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5 5-5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          5 rooms detected automatically
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Select your colours',
    description:
      'Choose exact paint codes from Dulux, Taubmans, Resene, Haymes, or Farrow & Ball. Assign different colours to walls, ceiling, trim, and feature walls.',
    detail: 'Filter by brand, undertone, LRV, or colour family. Build and save custom palettes. Start from one of 15 curated professional schemes.',
    visual: (
      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100 space-y-3">
        <div className="flex gap-1.5 flex-wrap">
          {['Dulux', 'Taubmans', 'Resene', 'Haymes', 'F&B'].map((brand, i) => (
            <span
              key={brand}
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                i === 0
                  ? 'bg-brand-700 text-white border-brand-700'
                  : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {brand}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { hex: '#F2EDE4', name: 'Lexicon Quarter' },
            { hex: '#EDE3D3', name: 'Antique White' },
            { hex: '#DDD5C8', name: 'Hog Bristle' },
            { hex: '#C8D4D6', name: 'Tranquil Retreat' },
            { hex: '#F0EAE0', name: 'Natural White' },
            { hex: '#C4B99A', name: 'Worn Khaki' },
            { hex: '#7B8B8C', name: 'Woodland Grey' },
            { hex: '#3A3D3E', name: 'Dark Knight' },
          ].map(({ hex, name }) => (
            <div key={hex} className="group cursor-pointer">
              <div
                className="aspect-square rounded-md border-2 border-transparent group-hover:border-brand-600 transition-all"
                style={{ backgroundColor: hex }}
              />
              <p className="text-[8px] text-gray-500 mt-0.5 truncate">{name}</p>
            </div>
          ))}
        </div>
        <div className="bg-brand-50 rounded-lg p-2 text-xs">
          <p className="font-semibold text-brand-800">Walls: Lexicon Quarter (W14D2)</p>
          <p className="text-brand-600 text-[10px]">LRV 82 · Warm undertone · Dulux</p>
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'Generate photorealistic renders',
    description:
      'Click generate. Our AI produces three photorealistic renders per room — daylight, evening, and architectural perspective — in under 30 seconds.',
    detail: 'Renders are colour-calibrated to exact brand hex values with LRV-accurate lighting simulation. Download at 2K resolution.',
    visual: (
      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100">
        <div className="grid grid-cols-3 gap-1.5 mb-2">
          {['Day', 'Evening', 'Overview'].map((mode, i) => (
            <div key={mode} className="relative">
              <div
                className={`aspect-square rounded-lg ${i === 0 ? 'ring-2 ring-brand-600' : ''}`}
                style={{
                  background:
                    i === 0
                      ? 'linear-gradient(135deg, #F2EDE4 0%, #DDD5C8 100%)'
                      : i === 1
                      ? 'linear-gradient(135deg, #C4A882 0%, #6B4E3D 100%)'
                      : 'linear-gradient(135deg, #E8DFD0 0%, #B5A898 100%)',
                }}
              >
                <div className="absolute inset-0 flex items-end p-1">
                  <span className="text-[8px] font-semibold text-white/90 drop-shadow">{mode}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-green-50 rounded-lg px-2 py-1.5">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5 5-5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[10px] font-medium text-green-800">3 renders ready in 28 seconds</span>
        </div>
      </div>
    ),
  },
  {
    number: '04',
    title: 'Share & get client approval',
    description:
      'Share a white-labelled client portal with a single link. Clients view renders, approve rooms, and leave comments — no login required.',
    detail: 'Portal branded with your business name and logo. You receive instant email notifications on client actions. Approved colours export to a contractor-ready PDF spec sheet.',
    visual: (
      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-brand-700 flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">S</span>
          </div>
          <span className="text-xs font-semibold text-gray-700">Sarah M. Design Studio</span>
        </div>
        {['Living Room', 'Master Bedroom', 'Kitchen'].map((room, i) => (
          <div key={room} className="flex items-center justify-between py-1.5 border-b border-gray-50">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: ['#F2EDE4', '#C8D4D6', '#EDE3D3'][i] }}
              />
              <span className="text-xs text-gray-700">{room}</span>
            </div>
            <span
              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                i === 0
                  ? 'bg-green-100 text-green-700'
                  : i === 1
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {i === 0 ? 'Approved ✓' : i === 1 ? 'Review' : 'Pending'}
            </span>
          </div>
        ))}
        <button className="w-full mt-1 py-1.5 rounded-lg bg-brand-700 text-white text-[10px] font-semibold">
          Export Spec Sheet PDF
        </button>
      </div>
    ),
  },
]

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-brand-600 text-sm font-semibold uppercase tracking-widest">How it works</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Four steps from floor plan
            <br />
            to <span className="italic text-brand-700">client sign-off</span>
          </h2>
          <p className="text-gray-500 text-lg">
            The complete colour consultation workflow — in one platform.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Steps list */}
          <div className="space-y-3">
            {STEPS.map((step, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 rounded-2xl border transition-all ${
                  activeStep === i
                    ? 'bg-brand-50 border-brand-200 shadow-sm'
                    : 'bg-gray-50 border-transparent hover:bg-brand-50/50 hover:border-brand-100'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-2xl font-display font-bold transition-colors ${
                      activeStep === i ? 'text-brand-700' : 'text-gray-300'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-semibold text-base mb-1 transition-colors ${
                        activeStep === i ? 'text-gray-900' : 'text-gray-600'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className={`text-sm leading-relaxed transition-colors ${
                      activeStep === i ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {step.description}
                    </p>
                    {activeStep === i && (
                      <p className="text-xs text-brand-600 mt-2 leading-relaxed">{step.detail}</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Visual preview */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl bg-brand-50 border border-brand-100 p-6">
              <div className="mb-4">
                <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">
                  Step {STEPS[activeStep].number} — {STEPS[activeStep].title}
                </span>
              </div>
              {STEPS[activeStep].visual}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
