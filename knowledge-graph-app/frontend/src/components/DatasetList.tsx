import type { Dataset, Filter } from '../types'
import { DATASET_PALETTE } from '../types'

interface Props {
  datasets: Dataset[]
  filter: Filter
  onFilterChange: (f: Filter) => void
  onDelete: (id: string) => void
}

const FILE_ICON: Record<string, string> = {
  pdf: '📄',
  docx: '📝',
  excel: '📊',
  csv: '📋',
  text: '📃',
}

export default function DatasetList({ datasets, filter, onFilterChange, onDelete }: Props) {
  const toggleDataset = (id: string) => {
    const current = filter.datasets
    const next = current.includes(id) ? current.filter((d) => d !== id) : [...current, id]
    onFilterChange({ ...filter, datasets: next })
  }

  if (datasets.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-600 text-xs p-4 text-center">
        No datasets yet. Upload a file to get started.
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-widest text-gray-600 font-semibold">
        Datasets ({datasets.length})
      </div>
      {datasets.map((ds, i) => {
        const color = DATASET_PALETTE[i % DATASET_PALETTE.length]
        const isFiltered = filter.datasets.length > 0 && !filter.datasets.includes(ds.id)
        return (
          <div
            key={ds.id}
            className={`flex items-center gap-2 px-3 py-2 border-b border-gray-800/50 transition-opacity ${
              isFiltered ? 'opacity-40' : ''
            }`}
          >
            {/* Color dot / visibility toggle */}
            <button
              onClick={() => toggleDataset(ds.id)}
              title={isFiltered ? 'Show dataset' : 'Hide dataset'}
              className="flex-shrink-0 w-3 h-3 rounded-full border-2 transition-transform hover:scale-125"
              style={{
                backgroundColor: isFiltered ? 'transparent' : color,
                borderColor: color,
              }}
            />

            <div className="flex-1 min-w-0">
              <div className="text-xs text-gray-200 truncate" title={ds.name}>
                {FILE_ICON[ds.file_type] ?? '📁'} {ds.name}
              </div>
              <div className="text-[10px] text-gray-600">
                {new Date(ds.created_at).toLocaleDateString()}
              </div>
            </div>

            <button
              onClick={() => onDelete(ds.id)}
              title="Remove dataset"
              className="flex-shrink-0 text-gray-700 hover:text-red-400 transition-colors text-xs"
            >
              ✕
            </button>
          </div>
        )
      })}
    </div>
  )
}
