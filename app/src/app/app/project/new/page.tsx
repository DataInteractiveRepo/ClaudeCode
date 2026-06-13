'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppSidebar from '@/components/app/AppSidebar'

const STEPS = ['Project details', 'Upload floor plan', 'Review rooms']

export default function NewProjectPage() {
  const [step, setStep] = useState(0)
  const [dragOver, setDragOver] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [detecting, setDetecting] = useState(false)
  const [detected, setDetected] = useState(false)

  const simulateDetection = () => {
    setDetecting(true)
    setTimeout(() => {
      setDetecting(false)
      setDetected(true)
    }, 2000)
  }

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    setUploaded(true)
    simulateDetection()
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AppSidebar activePath="/app/dashboard" />

      <main className="flex-1 ml-56 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <Link href="/app/dashboard" className="text-gray-400 hover:text-gray-600">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L6 10l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <h1 className="text-xl font-display font-bold text-gray-900">New project</h1>
          </div>

          {/* Progress steps */}
          <div className="flex items-center gap-0 mb-8">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex items-center gap-2 shrink-0">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    i < step
                      ? 'bg-brand-700 border-brand-700 text-white'
                      : i === step
                      ? 'bg-white border-brand-700 text-brand-700'
                      : 'bg-white border-gray-200 text-gray-400'
                  }`}>
                    {i < step ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l2.5 2.5 5.5-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-brand-700' : 'text-gray-400'}`}>
                    {s}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-brand-400' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step content */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            {step === 0 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Project details</h2>
                  <p className="text-sm text-gray-500">Basic information about the property and client.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Project name</label>
                    <input
                      type="text"
                      placeholder="e.g. Smith Residence — New Build"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Client first name</label>
                    <input type="text" placeholder="Lisa" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Client last name</label>
                    <input type="text" placeholder="Johnson" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Client email</label>
                    <input type="email" placeholder="lisa@example.com" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Project type</label>
                    <select className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 bg-white">
                      <option>New build</option>
                      <option>Renovation</option>
                      <option>Commercial fitout</option>
                      <option>Rental property</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Property address</label>
                    <input type="text" placeholder="42 Wattle Ave, Mosman NSW 2088" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Upload floor plan</h2>
                  <p className="text-sm text-gray-500">Upload any PDF, JPG, or PNG. Our AI will detect the rooms automatically.</p>
                </div>

                {!uploaded ? (
                  <div
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleFileDrop}
                    className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer ${
                      dragOver ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-300 hover:bg-brand-50/50'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mx-auto mb-4">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M4 20v2a2 2 0 002 2h16a2 2 0 002-2v-2M20 10l-6-6-6 6M14 4v14" stroke="#9a6043" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="font-semibold text-gray-800 mb-1">Drop your floor plan here</p>
                    <p className="text-sm text-gray-500 mb-4">PDF, JPG, or PNG — up to 50MB</p>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-700 text-white text-sm font-semibold cursor-pointer hover:bg-brand-800 transition-colors">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={() => { setUploaded(true); simulateDetection() }}
                      />
                      Browse files
                    </label>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M3 9l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">floor-plan-level-1.pdf</p>
                        <p className="text-xs text-gray-500">2.4 MB · Uploaded</p>
                      </div>
                    </div>

                    {detecting && (
                      <div className="flex items-center gap-3 text-sm text-gray-600 bg-white rounded-xl p-3 border border-gray-100">
                        <div className="w-5 h-5 border-2 border-brand-600 border-t-transparent rounded-full animate-spin shrink-0" />
                        Detecting rooms with AI...
                      </div>
                    )}

                    {detected && (
                      <div className="bg-white rounded-xl p-3 border border-gray-100">
                        <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-[9px] font-bold">AI</span>
                          6 rooms detected automatically
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {['Living Room', 'Master Bedroom', 'Kitchen', 'Bathroom', 'Study', 'Laundry'].map(room => (
                            <div key={room} className="bg-brand-50 rounded-lg px-2 py-1.5 flex items-center gap-1">
                              <div className="w-2 h-2 rounded-sm bg-brand-400" />
                              <span className="text-[10px] font-medium text-brand-700 truncate">{room}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Review detected rooms</h2>
                  <p className="text-sm text-gray-500">Confirm room names and add any missed spaces. You can rename rooms at any time.</p>
                </div>
                <div className="space-y-2">
                  {['Living Room', 'Master Bedroom', 'Kitchen', 'Bathroom', 'Study', 'Laundry'].map((room, i) => (
                    <div key={room} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center text-white`}
                        style={{ backgroundColor: ['#9a6043', '#527f57', '#2A4251', '#7B8B8C', '#C09370', '#8E9B7E'][i] }}
                      >
                        {room[0]}
                      </div>
                      <input
                        defaultValue={room}
                        className="flex-1 text-sm font-medium text-gray-800 bg-transparent focus:outline-none focus:bg-white focus:border-b focus:border-brand-400 transition-all"
                      />
                      <span className="text-[10px] text-gray-400">{[38, 22, 18, 8, 12, 6][i]} m²</span>
                    </div>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-xs text-brand-700 font-semibold hover:text-brand-800 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Add missing room
                </button>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => step > 0 && setStep(step - 1)}
                className={`text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors ${step === 0 ? 'invisible' : ''}`}
              >
                ← Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-5 py-2.5 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition-colors shadow-sm"
                >
                  Continue →
                </button>
              ) : (
                <Link
                  href="/app/project/1"
                  className="px-5 py-2.5 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition-colors shadow-sm"
                >
                  Start adding colours →
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
