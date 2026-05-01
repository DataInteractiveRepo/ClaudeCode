import { ENTITY_TYPES, TYPE_COLORS, type Filter } from '../types'

interface Props {
  filter: Filter
  onFilterChange: (f: Filter) => void
  nodeCount: number
  visibleCount: number
}

export default function SearchFilter({ filter, onFilterChange, nodeCount, visibleCount }: Props) {
  const toggleType = (type: string) => {
    const current = filter.types
    const next = current.includes(type) ? current.filter((t) => t !== type) : [...current, type]
    onFilterChange({ ...filter, types: next })
  }

  const clearAll = () => onFilterChange({ datasets: [], types: [], search: '' })
  const hasFilters = filter.types.length > 0 || filter.search

  return (
    <div className="absolute top-0 left-0 right-0 z-10 bg-gray-950/90 backdrop-blur border-b border-gray-800 px-4 py-2">
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative flex-shrink-0 w-56">
          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search nodes…"
            value={filter.search}
            onChange={(e) => onFilterChange({ ...filter, search: e.target.value })}
            className="w-full bg-gray-900 border border-gray-700 rounded-md pl-7 pr-3 py-1 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600"
          />
          {filter.search && (
            <button
              onClick={() => onFilterChange({ ...filter, search: '' })}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Entity type filters */}
        <div className="flex items-center gap-1 flex-wrap">
          {ENTITY_TYPES.map((type) => {
            const active = filter.types.length === 0 || filter.types.includes(type)
            return (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                  active
                    ? 'border-transparent text-gray-900 font-semibold'
                    : 'border-gray-700 text-gray-600 bg-transparent'
                }`}
                style={active ? { backgroundColor: TYPE_COLORS[type] } : {}}
              >
                {type}
              </button>
            )
          })}
        </div>

        <div className="ml-auto flex items-center gap-3 flex-shrink-0">
          {/* Node count */}
          <span className="text-[11px] text-gray-600">
            {visibleCount}/{nodeCount} nodes
          </span>

          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
