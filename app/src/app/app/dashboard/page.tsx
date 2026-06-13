import Link from 'next/link'
import AppSidebar from '@/components/app/AppSidebar'

const PROJECTS = [
  {
    id: '1',
    name: 'Johnson Residence',
    client: 'Mark & Lisa Johnson',
    address: '42 Wattle Ave, Mosman NSW',
    rooms: 6,
    status: 'awaiting_approval',
    statusLabel: 'Awaiting approval',
    renders: 18,
    palette: ['#F2EDE4', '#8E9B7E', '#C4BDB0', '#2A4251'],
    updatedAt: '2 hours ago',
  },
  {
    id: '2',
    name: 'Harbour View Apartment',
    client: 'Sophie Chen',
    address: '1801/88 Alfred St, Milsons Point NSW',
    rooms: 4,
    status: 'in_progress',
    statusLabel: 'In progress',
    renders: 9,
    palette: ['#C8D4D6', '#F4EFE0', '#7B8B8C', '#E8DFD0'],
    updatedAt: 'Yesterday',
  },
  {
    id: '3',
    name: 'Glenmore Park New Build',
    client: 'The Andersons',
    address: '7 Acacia Cres, Glenmore Park NSW',
    rooms: 8,
    status: 'approved',
    statusLabel: 'Approved',
    renders: 24,
    palette: ['#F5F0E8', '#DDD0B3', '#C9BBA7', '#3A5C3D'],
    updatedAt: '3 days ago',
  },
  {
    id: '4',
    name: 'Paddington Terrace',
    client: 'Olivia & Ben Park',
    address: '23 Cascade St, Paddington NSW',
    rooms: 5,
    status: 'draft',
    statusLabel: 'Draft',
    renders: 0,
    palette: [],
    updatedAt: '1 week ago',
  },
]

const STATUS_STYLES: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  in_progress: 'bg-blue-100 text-blue-700',
  awaiting_approval: 'bg-amber-100 text-amber-700',
  approved: 'bg-green-100 text-green-700',
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AppSidebar activePath="/app/dashboard" />

      <main className="flex-1 ml-56 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-gray-900">Projects</h1>
            <p className="text-sm text-gray-500 mt-0.5">4 projects · 2 awaiting client action</p>
          </div>
          <Link
            href="/app/project/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition-colors shadow-sm"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            New project
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total renders', value: '51', icon: '🎨', sub: 'this month' },
            { label: 'Active projects', value: '4', icon: '📋', sub: '2 need attention' },
            { label: 'Client approvals', value: '3', icon: '✓', sub: 'this week' },
            { label: 'Renders left', value: '12', icon: '⚡', sub: 'of 20 trial' },
          ].map(({ label, value, icon, sub }) => (
            <div key={label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-2xl font-display font-bold text-gray-900">{value}</p>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">{label}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>
                </div>
                <span className="text-xl">{icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Project list */}
        <div className="space-y-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/app/project/${project.id}`}
              className="block bg-white rounded-xl border border-gray-100 hover:border-brand-200 hover:shadow-md transition-all p-5 group"
            >
              <div className="flex items-start gap-4">
                {/* Palette preview */}
                <div className="shrink-0">
                  {project.palette.length > 0 ? (
                    <div className="w-12 h-12 rounded-xl overflow-hidden grid grid-cols-2">
                      {project.palette.map((hex, i) => (
                        <div key={i} style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 4v10M4 9h10" stroke="#D1C4B4" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors">
                      {project.name}
                    </h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${STATUS_STYLES[project.status]}`}>
                      {project.statusLabel}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{project.client}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{project.address}</p>
                </div>

                {/* Meta */}
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-3 text-xs text-gray-400 justify-end">
                    <span>{project.rooms} rooms</span>
                    <span>·</span>
                    <span>{project.renders} renders</span>
                  </div>
                  <p className="text-[10px] text-gray-300 mt-1">{project.updatedAt}</p>
                  <div className="mt-2 flex justify-end">
                    <span className="text-xs text-brand-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Open project →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state hint */}
        <div className="mt-6 p-5 rounded-xl border-2 border-dashed border-brand-100 text-center">
          <p className="text-sm text-gray-500">
            Need a template?{' '}
            <button className="text-brand-700 font-semibold hover:text-brand-800">
              Browse 15 curated colour palettes
            </button>{' '}
            to jumpstart your next project.
          </p>
        </div>
      </main>
    </div>
  )
}
