import { useState, useEffect, useCallback } from 'react'
import type { GraphData, Filter, KGNode } from './types'
import { uploadFile, uploadMapping, getGraph, deleteDataset, getNodeDetail } from './api'
import FileUpload from './components/FileUpload'
import DatasetList from './components/DatasetList'
import GraphViewer from './components/GraphViewer'
import SearchFilter from './components/SearchFilter'
import NodeDetail from './components/NodeDetail'

const EMPTY_GRAPH: GraphData = { nodes: [], edges: [], datasets: [] }

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

let toastId = 0

export default function App() {
  const [graphData, setGraphData] = useState<GraphData>(EMPTY_GRAPH)
  const [filter, setFilter] = useState<Filter>({ datasets: [], types: [], search: '' })
  const [uploading, setUploading] = useState(false)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [selectedNode, setSelectedNode] = useState<KGNode | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (message: string, type: Toast['type'] = 'info') => {
    const id = ++toastId
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000)
  }

  const refreshGraph = useCallback(async () => {
    try {
      const data = await getGraph()
      setGraphData(data)
    } catch {
      addToast('Failed to load graph data', 'error')
    }
  }, [])

  useEffect(() => {
    refreshGraph()
  }, [refreshGraph])

  const handleUpload = async (file: File, type: 'data' | 'mapping') => {
    setUploading(true)
    try {
      if (type === 'mapping') {
        const result = await uploadMapping(file)
        addToast(
          `Mapping applied: ${result.mappings_applied} / ${result.mappings_attempted} links created`,
          result.mappings_applied > 0 ? 'success' : 'info'
        )
      } else {
        addToast(`Processing "${file.name}" with Claude…`, 'info')
        const result = await uploadFile(file)
        const total = result.datasets.reduce((s, d) => s + d.nodes, 0)
        const edges = result.datasets.reduce((s, d) => s + d.edges, 0)
        addToast(`Extracted ${total} entities, ${edges} relationships from "${file.name}"`, 'success')
      }
      await refreshGraph()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      addToast(msg, 'error')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteDataset(id)
      setGraphData((prev) => ({
        nodes: prev.nodes.filter((n) => n.dataset_id !== id),
        edges: prev.edges.filter((e) => e.dataset_id !== id),
        datasets: prev.datasets.filter((d) => d.id !== id),
      }))
      if (selectedNode?.dataset_id === id) {
        setSelectedNodeId(null)
        setSelectedNode(null)
      }
      // Remove from filter
      setFilter((f) => ({ ...f, datasets: f.datasets.filter((d) => d !== id) }))
      addToast('Dataset removed', 'info')
    } catch {
      addToast('Failed to remove dataset', 'error')
    }
  }

  const handleNodeSelect = async (nodeId: string | null) => {
    setSelectedNodeId(nodeId)
    if (!nodeId) {
      setSelectedNode(null)
      return
    }
    try {
      const detail = await getNodeDetail(nodeId)
      setSelectedNode(detail)
    } catch {
      setSelectedNode(null)
    }
  }

  // Compute visible node count for filter bar
  const visibleNodeCount = graphData.nodes.filter((n) => {
    const matchDs = filter.datasets.length === 0 || filter.datasets.includes(n.dataset_id)
    const matchType = filter.types.length === 0 || filter.types.includes(n.type)
    const matchSearch = !filter.search || n.label.toLowerCase().includes(filter.search.toLowerCase())
    return matchDs && matchType && matchSearch
  }).length

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-100 overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-4 py-2.5 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">🕸</span>
          <h1 className="text-sm font-semibold tracking-tight text-gray-100">Knowledge Graph</h1>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <span>{graphData.datasets.length} datasets</span>
          <span>{graphData.nodes.length} entities</span>
          <span>{graphData.edges.length} relationships</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar */}
        <aside className="w-60 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col overflow-hidden">
          <FileUpload onUpload={handleUpload} uploading={uploading} />
          <DatasetList
            datasets={graphData.datasets}
            filter={filter}
            onFilterChange={setFilter}
            onDelete={handleDelete}
          />

          {/* Legend */}
          {graphData.nodes.length > 0 && (
            <div className="p-3 border-t border-gray-800 text-[10px] text-gray-600">
              <div className="mb-1 font-semibold uppercase tracking-widest">Legend</div>
              <div className="flex items-center gap-1.5 mb-1">
                <div className="w-6 border border-dashed border-amber-600" />
                <span>Mapping edge</span>
              </div>
              <div className="text-gray-700">Node border = entity type</div>
              <div className="text-gray-700">Node fill = dataset</div>
            </div>
          )}
        </aside>

        {/* Graph area */}
        <main className="flex-1 relative overflow-hidden">
          <SearchFilter
            filter={filter}
            onFilterChange={setFilter}
            nodeCount={graphData.nodes.length}
            visibleCount={visibleNodeCount}
          />
          <div className="absolute inset-0 pt-10">
            <GraphViewer
              nodes={graphData.nodes}
              edges={graphData.edges}
              datasets={graphData.datasets}
              filter={filter}
              onNodeSelect={handleNodeSelect}
              selectedNodeId={selectedNodeId}
            />
          </div>
        </main>

        {/* Node detail panel */}
        {selectedNode && (
          <NodeDetail
            node={selectedNode}
            datasets={graphData.datasets}
            onClose={() => handleNodeSelect(null)}
          />
        )}
      </div>

      {/* Toast notifications */}
      <div className="fixed bottom-4 left-4 flex flex-col gap-2 z-50 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-3 py-2 rounded-lg text-xs shadow-lg max-w-xs pointer-events-auto ${
              t.type === 'error'
                ? 'bg-red-900/90 border border-red-700 text-red-200'
                : t.type === 'success'
                ? 'bg-emerald-900/90 border border-emerald-700 text-emerald-200'
                : 'bg-gray-800/90 border border-gray-700 text-gray-300'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  )
}
