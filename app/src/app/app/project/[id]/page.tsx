'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppSidebar from '@/components/app/AppSidebar'
import { PAINT_COLOURS, type PaintColour } from '@/lib/paint-data'

const ROOMS = [
  { id: 'r1', name: 'Living Room', area: 38, status: 'rendered' },
  { id: 'r2', name: 'Master Bedroom', area: 22, status: 'rendered' },
  { id: 'r3', name: 'Kitchen', area: 18, status: 'in_progress' },
  { id: 'r4', name: 'Bathroom', area: 8, status: 'empty' },
  { id: 'r5', name: 'Study', area: 12, status: 'empty' },
  { id: 'r6', name: 'Laundry', area: 6, status: 'empty' },
]

const SURFACES = ['Walls', 'Ceiling', 'Trim', 'Feature wall'] as const

const DEMO_ASSIGNMENTS: Record<string, Record<string, PaintColour>> = {
  r1: {
    Walls: PAINT_COLOURS.find(p => p.id === 'd1')!,
    Ceiling: PAINT_COLOURS.find(p => p.id === 'h1')!,
    Trim: PAINT_COLOURS.find(p => p.id === 'f2')!,
    'Feature wall': PAINT_COLOURS.find(p => p.id === 'f5')!,
  },
  r2: {
    Walls: PAINT_COLOURS.find(p => p.id === 't3')!,
    Ceiling: PAINT_COLOURS.find(p => p.id === 'h1')!,
    Trim: PAINT_COLOURS.find(p => p.id === 'f2')!,
  },
}

const STATUS_CONFIG = {
  rendered: { label: 'Rendered', color: 'text-green-700 bg-green-100' },
  in_progress: { label: 'In progress', color: 'text-amber-700 bg-amber-100' },
  empty: { label: 'Not started', color: 'text-gray-500 bg-gray-100' },
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const [activeRoom, setActiveRoom] = useState(ROOMS[0].id)
  const [activeSurface, setActiveSurface] = useState<string>('Walls')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeBrand, setActiveBrand] = useState<string>('all')
  const [assignments, setAssignments] = useState(DEMO_ASSIGNMENTS)
  const [lightingMode, setLightingMode] = useState<'daylight' | 'evening'>('daylight')
  const [showShareModal, setShowShareModal] = useState(false)

  const room = ROOMS.find(r => r.id === activeRoom)!
  const roomAssignments = assignments[activeRoom] || {}

  const filteredColours = PAINT_COLOURS.filter(c => {
    const matchesBrand = activeBrand === 'all' || c.brand === activeBrand
    const matchesSearch =
      searchQuery === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesBrand && matchesSearch
  })

  const assignColour = (colour: PaintColour) => {
    setAssignments(prev => ({
      ...prev,
      [activeRoom]: { ...prev[activeRoom], [activeSurface]: colour },
    }))
  }

  const wallColour = roomAssignments['Walls']
  const featureColour = roomAssignments['Feature wall']
  const ceilingColour = roomAssignments['Ceiling']
  const trimColour = roomAssignments['Trim']

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AppSidebar activePath="/app/dashboard" />

      <main className="flex-1 ml-56 flex flex-col">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-4 sticky top-0 z-30">
          <Link href="/app/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="font-semibold text-gray-900 text-sm truncate">Johnson Residence</h1>
            <p className="text-xs text-gray-400">Mark & Lisa Johnson · 42 Wattle Ave, Mosman NSW</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full font-semibold">
              Awaiting approval
            </span>
            <button
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800 transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M8.5 1.5L10.5 3.5L8.5 5.5M10 3.5H5a2.5 2.5 0 000 5h.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Share with client
            </button>
          </div>
        </div>

        <div className="flex flex-1">
          {/* Room list sidebar */}
          <div className="w-48 bg-white border-r border-gray-100 p-3 space-y-1 overflow-y-auto">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-2 mb-2">
              Rooms ({ROOMS.length})
            </p>
            {ROOMS.map((r) => {
              const config = STATUS_CONFIG[r.status as keyof typeof STATUS_CONFIG]
              const isActive = r.id === activeRoom
              const roomAssign = assignments[r.id] || {}
              const palette = Object.values(roomAssign).filter(Boolean).slice(0, 4)

              return (
                <button
                  key={r.id}
                  onClick={() => setActiveRoom(r.id)}
                  className={`w-full text-left px-2.5 py-2.5 rounded-lg transition-all ${
                    isActive ? 'bg-brand-50 border border-brand-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-xs font-semibold ${isActive ? 'text-brand-700' : 'text-gray-700'}`}>
                      {r.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {palette.length > 0
                        ? palette.map((c, i) => (
                            <div
                              key={i}
                              className="w-3 h-3 rounded-sm border border-white/50"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))
                        : <span className="text-[10px] text-gray-300">No colours</span>
                      }
                    </div>
                    <span className={`text-[9px] px-1 rounded font-semibold ${config.color}`}>
                      {config.label}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Main workspace */}
          <div className="flex-1 flex gap-0">
            {/* Centre: Visualization */}
            <div className="flex-1 p-6 flex flex-col gap-4">
              {/* Lighting toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-gray-900">{room.name}</h2>
                  <p className="text-xs text-gray-400">{room.area} m² · Click a surface to assign a colour</p>
                </div>
                <div className="flex rounded-lg overflow-hidden border border-gray-200">
                  {(['daylight', 'evening'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setLightingMode(mode)}
                      className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                        lightingMode === mode
                          ? 'bg-brand-700 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {mode === 'daylight' ? '☀ Daylight' : '🌙 Evening'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room visualization */}
              <div
                className="relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
                style={{ minHeight: '340px' }}
              >
                {/* Simulated room render */}
                <div
                  className="w-full h-full min-h-[340px] relative flex items-end transition-all duration-700"
                  style={{
                    background: lightingMode === 'daylight'
                      ? `linear-gradient(160deg, ${wallColour?.hex || '#F5F0E8'} 0%, ${wallColour ? wallColour.hex + 'aa' : '#EDE8E0'} 50%, #D8D0C4 100%)`
                      : `linear-gradient(160deg, ${wallColour ? wallColour.hex + '88' : '#DDD8D0'} 0%, #C4B89A 50%, #8B7355 100%)`,
                  }}
                >
                  {/* Room SVG */}
                  <svg viewBox="0 0 600 380" className="w-full absolute inset-0" fill="none">
                    {/* Ceiling */}
                    <rect x="0" y="0" width="600" height="55" fill={ceilingColour?.hex || '#F8F5F0'} opacity="0.95"/>
                    {/* Feature wall (left) */}
                    {featureColour && (
                      <rect x="0" y="55" width="100" height="325" fill={featureColour.hex} opacity="0.85"/>
                    )}
                    {/* Window */}
                    <rect x="220" y="80" width="160" height="140" rx="3" fill={lightingMode === 'daylight' ? '#C8DCE8' : '#1A1A2E'} opacity="0.9"/>
                    <line x1="300" y1="80" x2="300" y2="220" stroke={trimColour?.hex || '#C4BDB0'} strokeWidth="3"/>
                    <line x1="220" y1="150" x2="380" y2="150" stroke={trimColour?.hex || '#C4BDB0'} strokeWidth="3"/>
                    {/* Skirting/trim */}
                    <rect x="0" y="350" width="600" height="12" fill={trimColour?.hex || '#C4BDB0'} opacity="0.9"/>
                    {/* Floor shadow */}
                    <ellipse cx="300" cy="370" rx="280" ry="8" fill="#00000015"/>
                    {/* Furniture suggestion */}
                    <rect x="160" y="300" width="280" height="60" rx="6" fill="#6B5D4F" opacity="0.2"/>
                    <rect x="160" y="280" width="50" height="80" rx="4" fill="#6B5D4F" opacity="0.2"/>
                    <rect x="390" y="280" width="50" height="80" rx="4" fill="#6B5D4F" opacity="0.2"/>

                    {/* Light effect for daylight */}
                    {lightingMode === 'daylight' && (
                      <ellipse cx="300" cy="150" rx="80" ry="60" fill="white" opacity="0.15"/>
                    )}
                    {/* Evening lamp glow */}
                    {lightingMode === 'evening' && (
                      <ellipse cx="300" cy="100" rx="60" ry="40" fill="#FFA500" opacity="0.15"/>
                    )}
                  </svg>

                  {/* Surface click overlay */}
                  <div className="absolute inset-0 flex">
                    <button
                      className="w-1/6 h-full hover:bg-brand-400/10 transition-colors cursor-pointer group"
                      onClick={() => setActiveSurface('Feature wall')}
                      title="Feature wall"
                    >
                      <div className="opacity-0 group-hover:opacity-100 text-[9px] text-brand-700 font-bold text-center pt-4 transition-opacity">
                        Feature wall
                      </div>
                    </button>
                    <div className="flex-1 flex flex-col">
                      <button
                        className="h-1/5 hover:bg-brand-400/10 transition-colors cursor-pointer group"
                        onClick={() => setActiveSurface('Ceiling')}
                        title="Ceiling"
                      >
                        <span className="opacity-0 group-hover:opacity-100 text-[9px] text-brand-700 font-bold transition-opacity">
                          Ceiling
                        </span>
                      </button>
                      <button
                        className="flex-1 hover:bg-brand-400/10 transition-colors cursor-pointer group"
                        onClick={() => setActiveSurface('Walls')}
                        title="Walls"
                      >
                        <span className="opacity-0 group-hover:opacity-100 text-[9px] text-brand-700 font-bold transition-opacity">
                          Walls
                        </span>
                      </button>
                      <button
                        className="h-[10%] hover:bg-brand-400/10 transition-colors cursor-pointer"
                        onClick={() => setActiveSurface('Trim')}
                        title="Trim/Skirting"
                      />
                    </div>
                  </div>

                  {/* Render status */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    AI Render ready
                  </div>

                  {/* Active surface label */}
                  <div className="absolute bottom-4 right-4 z-10">
                    <div className="glass rounded-xl px-3 py-1.5">
                      <p className="text-xs font-semibold text-gray-700">
                        Editing: <span className="text-brand-700">{activeSurface}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Surface colour assignments */}
              <div className="grid grid-cols-4 gap-3">
                {SURFACES.map((surface) => {
                  const assigned = roomAssignments[surface]
                  const isActive = activeSurface === surface
                  return (
                    <button
                      key={surface}
                      onClick={() => setActiveSurface(surface)}
                      className={`rounded-xl overflow-hidden border-2 transition-all ${
                        isActive ? 'border-brand-600 shadow-md' : 'border-transparent hover:border-brand-200'
                      }`}
                    >
                      <div
                        className="h-10 w-full"
                        style={{
                          backgroundColor: assigned?.hex || '#F0EDE8',
                          backgroundImage: assigned ? undefined : 'repeating-linear-gradient(45deg, #e5e1dc 0, #e5e1dc 1px, transparent 0, transparent 50%)',
                          backgroundSize: '8px 8px',
                        }}
                      />
                      <div className="bg-white px-2 py-1.5 border-t border-gray-50">
                        <p className="text-[10px] font-semibold text-gray-700">{surface}</p>
                        {assigned ? (
                          <p className="text-[9px] text-gray-400 truncate">{assigned.name}</p>
                        ) : (
                          <p className="text-[9px] text-gray-300">Not assigned</p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Generate button */}
              <button className="w-full py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 transition-all shadow-md flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1l1.5 3 3.5.5-2.5 2.5.5 3.5L8 9l-3 1.5.5-3.5L3 4.5 6.5 4 8 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                </svg>
                Regenerate renders (3 views)
              </button>
            </div>

            {/* Right: Colour picker */}
            <div className="w-64 bg-white border-l border-gray-100 p-4 overflow-y-auto">
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  Selecting colour for: <span className="text-brand-700">{activeSurface}</span>
                </p>
              </div>

              {/* Search */}
              <div className="relative mb-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search colour or code..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400"
                />
              </div>

              {/* Brand filter */}
              <div className="flex gap-1 flex-wrap mb-3">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'dulux', label: 'Dulux' },
                  { id: 'farrow_ball', label: 'F&B' },
                  { id: 'resene', label: 'Resene' },
                  { id: 'taubmans', label: 'Taubmans' },
                  { id: 'haymes', label: 'Haymes' },
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setActiveBrand(b.id)}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border transition-colors ${
                      activeBrand === b.id
                        ? 'bg-brand-700 text-white border-brand-700'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              {/* Colour grid */}
              <div className="grid grid-cols-4 gap-1.5">
                {filteredColours.map((colour) => {
                  const isAssigned = Object.values(roomAssignments).some(c => c?.id === colour.id)
                  return (
                    <button
                      key={colour.id}
                      onClick={() => assignColour(colour)}
                      className={`group relative rounded-lg overflow-hidden border-2 transition-all ${
                        isAssigned ? 'border-brand-600 scale-95' : 'border-transparent hover:border-brand-300 hover:scale-95'
                      }`}
                      title={`${colour.name} (${colour.code}) — LRV ${colour.lrv}`}
                    >
                      <div
                        className="aspect-square w-full"
                        style={{ backgroundColor: colour.hex }}
                      />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity flex items-end">
                        <p className="text-[7px] text-white font-bold px-0.5 pb-0.5 leading-tight truncate w-full">
                          {colour.name}
                        </p>
                      </div>
                      {isAssigned && (
                        <div className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-brand-600 flex items-center justify-center">
                          <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                            <path d="M1 3l1.5 1.5 3-3" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Selected colour detail */}
              {roomAssignments[activeSurface] && (
                <div className="mt-4 p-3 rounded-xl bg-brand-50 border border-brand-100">
                  <div
                    className="h-12 rounded-lg mb-2 border border-brand-100"
                    style={{ backgroundColor: roomAssignments[activeSurface].hex }}
                  />
                  <p className="text-xs font-bold text-gray-900">{roomAssignments[activeSurface].name}</p>
                  <p className="text-[10px] text-gray-500">{roomAssignments[activeSurface].brandLabel} · {roomAssignments[activeSurface].code}</p>
                  <div className="flex gap-2 mt-1.5">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white border border-brand-100 text-brand-700 font-semibold">
                      LRV {roomAssignments[activeSurface].lrv}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white border border-brand-100 text-brand-700 font-semibold capitalize">
                      {roomAssignments[activeSurface].undertone} undertone
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Share modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-gray-900">Share with client</h3>
              <button onClick={() => setShowShareModal(false)} className="text-gray-400 hover:text-gray-600">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
                <p className="text-xs text-gray-600 mb-2 font-medium">Client portal link</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-xs text-brand-700 bg-white border border-brand-100 rounded-lg px-3 py-2 font-mono truncate">
                    roomviz.ai/c/johnson-a7x9k
                  </code>
                  <button className="px-3 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800 transition-colors shrink-0">
                    Copy
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Or send via email
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="lisa.johnson@example.com"
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400"
                  />
                  <button className="px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800 transition-colors whitespace-nowrap">
                    Send link
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L1 3.5v4C1 9.93 3.27 11.76 7 12c3.73-.24 6-2.07 6-4.5v-4L7 1z" stroke="#9a6043" strokeWidth="1" strokeLinejoin="round"/></svg>
                Your client will see your brand name and logo. No login required.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
