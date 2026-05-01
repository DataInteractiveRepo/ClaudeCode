import type { KGNode, Dataset } from '../types'
import { TYPE_COLORS, DATASET_PALETTE } from '../types'

interface Props {
  node: KGNode
  datasets: Dataset[]
  onClose: () => void
}

export default function NodeDetail({ node, datasets, onClose }: Props) {
  const datasetIdx = datasets.findIndex((d) => d.id === node.dataset_id)
  const datasetColor = DATASET_PALETTE[datasetIdx % DATASET_PALETTE.length] ?? '#94a3b8'
  const dataset = datasets[datasetIdx]

  return (
    <div className="w-72 flex-shrink-0 bg-gray-900 border-l border-gray-800 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-gray-800">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-semibold text-gray-900"
              style={{ backgroundColor: TYPE_COLORS[node.type] ?? '#94a3b8' }}
            >
              {node.type}
            </span>
          </div>
          <h2 className="text-sm font-semibold text-gray-100 break-words">{node.label}</h2>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 ml-2 text-gray-600 hover:text-gray-300 transition-colors text-lg leading-none"
        >
          ×
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Description */}
        {node.description && (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Description</div>
            <p className="text-xs text-gray-300 leading-relaxed">{node.description}</p>
          </div>
        )}

        {/* Source text */}
        {node.source_text && (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Source excerpt</div>
            <blockquote className="text-xs text-gray-400 leading-relaxed border-l-2 border-gray-700 pl-3 italic">
              "{node.source_text}"
            </blockquote>
          </div>
        )}

        {/* Dataset */}
        {dataset && (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Dataset</div>
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: datasetColor }}
              />
              <span className="text-xs text-gray-300">{dataset.name}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
