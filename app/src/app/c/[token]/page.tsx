'use client'

import { useState } from 'react'

const ROOMS_DATA = [
  {
    id: 'r1',
    name: 'Living Room',
    palette: [
      { surface: 'Walls', colour: 'Lexicon Quarter', brand: 'Dulux', code: 'W14D2', hex: '#F2EDE4', lrv: 82 },
      { surface: 'Ceiling', colour: 'Pure White', brand: 'Haymes', code: 'HW01', hex: '#F8F5F0', lrv: 90 },
      { surface: 'Trim', colour: "Elephant's Breath", brand: 'Farrow & Ball', code: 'FB-229', hex: '#C4BDB0', lrv: 55 },
      { surface: 'Feature wall', colour: 'Sage', brand: 'Farrow & Ball', code: 'FB-80', hex: '#8E9B7E', lrv: 32 },
    ],
    status: 'pending',
  },
  {
    id: 'r2',
    name: 'Master Bedroom',
    palette: [
      { surface: 'Walls', colour: 'Morning Sky', brand: 'Taubmans', code: 'T45-2', hex: '#C8D8E8', lrv: 68 },
      { surface: 'Ceiling', colour: 'Pure White', brand: 'Haymes', code: 'HW01', hex: '#F8F5F0', lrv: 90 },
      { surface: 'Trim', colour: "Elephant's Breath", brand: 'Farrow & Ball', code: 'FB-229', hex: '#C4BDB0', lrv: 55 },
    ],
    status: 'pending',
  },
  {
    id: 'r3',
    name: 'Kitchen',
    palette: [
      { surface: 'Walls', colour: 'Antique White USA', brand: 'Dulux', code: 'W14A1', hex: '#EDE3D3', lrv: 74 },
      { surface: 'Ceiling', colour: 'Pure White', brand: 'Haymes', code: 'HW01', hex: '#F8F5F0', lrv: 90 },
      { surface: 'Trim', colour: 'Natural White', brand: 'Dulux', code: 'W14A2', hex: '#F0EAE0', lrv: 80 },
    ],
    status: 'pending',
  },
]

type RoomStatus = 'pending' | 'approved' | 'change_requested'

export default function ClientPortalPage({ params }: { params: { token: string } }) {
  const [rooms, setRooms] = useState(
    ROOMS_DATA.reduce<Record<string, { status: RoomStatus; comment: string }>>((acc, r) => {
      acc[r.id] = { status: 'pending', comment: '' }
      return acc
    }, {})
  )
  const [activeRoom, setActiveRoom] = useState(ROOMS_DATA[0].id)
  const [submitted, setSubmitted] = useState(false)

  const updateRoom = (id: string, status: RoomStatus) => {
    setRooms(prev => ({ ...prev, [id]: { ...prev[id], status } }))
  }

  const updateComment = (id: string, comment: string) => {
    setRooms(prev => ({ ...prev, [id]: { ...prev[id], comment } }))
  }

  const approvedCount = Object.values(rooms).filter(r => r.status === 'approved').length
  const changeCount = Object.values(rooms).filter(r => r.status === 'change_requested').length
  const allReviewed = approvedCount + changeCount === ROOMS_DATA.length

  const room = ROOMS_DATA.find(r => r.id === activeRoom)!
  const roomState = rooms[activeRoom]

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-50 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-100 border-4 border-green-200 flex items-center justify-center mx-auto mb-6">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M6 18l8 8 16-16" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Feedback submitted!</h2>
          <p className="text-gray-600 mb-1">
            {approvedCount} room{approvedCount !== 1 ? 's' : ''} approved
            {changeCount > 0 ? `, ${changeCount} with requested changes` : ''}.
          </p>
          <p className="text-sm text-gray-500">Sarah from Sarah Mitchell Design Studio will be in touch shortly.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          {/* Designer branding */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-sage-600 flex items-center justify-center text-white font-display font-bold text-sm">
            SM
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Sarah Mitchell Design Studio</p>
            <p className="text-xs text-gray-400">Colour review — Johnson Residence</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-gray-500">
            {approvedCount + changeCount} of {ROOMS_DATA.length} rooms reviewed
          </div>
          <button
            disabled={!allReviewed}
            onClick={() => setSubmitted(true)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              allReviewed
                ? 'bg-green-600 text-white hover:bg-green-700 shadow-sm'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            Submit feedback
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Intro */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-display font-bold text-gray-900 mb-2">
            Your colour selections are ready to review
          </h1>
          <p className="text-gray-500 text-sm">
            Review each room's colour palette below. Approve rooms you&apos;re happy with, or request changes with a note.
          </p>
        </div>

        {/* Room progress */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {ROOMS_DATA.map((r) => {
            const state = rooms[r.id]
            return (
              <button
                key={r.id}
                onClick={() => setActiveRoom(r.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all border ${
                  activeRoom === r.id
                    ? 'bg-white border-brand-300 text-brand-700 shadow-sm'
                    : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200'
                }`}
              >
                {state.status === 'approved' ? (
                  <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4l1.5 1.5 3.5-3.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                ) : state.status === 'change_requested' ? (
                  <span className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center text-white text-[9px] font-bold">!</span>
                ) : (
                  <span className="w-4 h-4 rounded-full border-2 border-gray-200" />
                )}
                {r.name}
              </button>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Visualization */}
          <div>
            <div
              className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm aspect-[4/3] relative flex items-end"
              style={{
                background: `linear-gradient(160deg, ${room.palette[0]?.hex || '#F2EDE4'} 0%, ${room.palette[0]?.hex || '#F2EDE4'}cc 50%, #D8D0C4 100%)`,
              }}
            >
              <svg viewBox="0 0 400 280" className="absolute inset-0 w-full h-full" fill="none">
                <rect x="0" y="0" width="400" height="40" fill={room.palette[1]?.hex || '#F8F5F0'} opacity="0.95"/>
                {room.palette[3] && (
                  <rect x="0" y="40" width="70" height="240" fill={room.palette[3].hex} opacity="0.8"/>
                )}
                <rect x="150" y="60" width="100" height="100" rx="2" fill="#C8DCE8" opacity="0.9"/>
                <line x1="200" y1="60" x2="200" y2="160" stroke={room.palette[2]?.hex || '#C4BDB0'} strokeWidth="2"/>
                <line x1="150" y1="110" x2="250" y2="110" stroke={room.palette[2]?.hex || '#C4BDB0'} strokeWidth="2"/>
                <rect x="0" y="268" width="400" height="12" fill={room.palette[2]?.hex || '#C4BDB0'} opacity="0.9"/>
                <rect x="100" y="220" width="200" height="50" rx="4" fill="#6B5D4F" opacity="0.15"/>
              </svg>
            </div>

            {/* Palette strip */}
            <div className="mt-3 grid grid-cols-4 gap-2">
              {room.palette.map(({ surface, colour, brand, code, hex, lrv }) => (
                <div key={surface} className="rounded-xl overflow-hidden border border-gray-100">
                  <div className="h-8" style={{ backgroundColor: hex }} />
                  <div className="p-1.5 bg-white">
                    <p className="text-[9px] font-bold text-gray-700">{surface}</p>
                    <p className="text-[8px] text-gray-500 truncate">{colour}</p>
                    <p className="text-[8px] text-gray-400">{brand} · {code}</p>
                    <p className="text-[8px] text-gray-400">LRV {lrv}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approval panel */}
          <div className="space-y-4">
            <h2 className="font-display font-semibold text-xl text-gray-900">{room.name}</h2>
            <p className="text-sm text-gray-500">
              Review the colour selections for this room. You can approve or request changes below.
            </p>

            {/* Colour list */}
            <div className="space-y-2">
              {room.palette.map(({ surface, colour, brand, code, hex, lrv }) => (
                <div key={surface} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="w-8 h-8 rounded-lg border border-white shadow-sm shrink-0" style={{ backgroundColor: hex }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">{surface}</p>
                    <p className="text-[11px] text-gray-500 truncate">{colour} — {brand} {code}</p>
                  </div>
                  <span className="text-[10px] text-gray-400 shrink-0">LRV {lrv}</span>
                </div>
              ))}
            </div>

            {/* Comment */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Comments (optional)
              </label>
              <textarea
                value={roomState.comment}
                onChange={e => updateComment(activeRoom, e.target.value)}
                placeholder="e.g. 'Love the feature wall colour. Can we try a warmer option for the trim?'"
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none"
              />
            </div>

            {/* Approval buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => updateRoom(activeRoom, 'change_requested')}
                className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                  roomState.status === 'change_requested'
                    ? 'bg-amber-50 border-amber-400 text-amber-700'
                    : 'border-gray-200 text-gray-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700'
                }`}
              >
                Request changes
              </button>
              <button
                onClick={() => updateRoom(activeRoom, 'approved')}
                className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                  roomState.status === 'approved'
                    ? 'bg-green-600 border-green-600 text-white shadow-md'
                    : 'border-gray-200 text-gray-600 hover:border-green-400 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {roomState.status === 'approved' ? '✓ Approved!' : 'Approve palette'}
              </button>
            </div>

            {/* Next room */}
            {activeRoom !== ROOMS_DATA[ROOMS_DATA.length - 1].id && (
              <button
                onClick={() => {
                  const currentIdx = ROOMS_DATA.findIndex(r => r.id === activeRoom)
                  setActiveRoom(ROOMS_DATA[currentIdx + 1].id)
                }}
                className="w-full text-center text-xs text-brand-600 font-semibold hover:text-brand-700 py-1"
              >
                Next room →
              </button>
            )}

            {allReviewed && (
              <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-xs text-green-700 font-medium text-center">
                All rooms reviewed! Click "Submit feedback" above to notify your designer.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-12 py-4 text-center">
        <p className="text-xs text-gray-400">
          Colour consultation experience by{' '}
          <span className="font-semibold text-gray-500">Sarah Mitchell Design Studio</span>
          {' '}· Powered by RoomViz AI
        </p>
      </footer>
    </div>
  )
}
