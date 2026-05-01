import { useEffect, useRef, useMemo } from 'react'
import cytoscape from 'cytoscape'
// @ts-ignore — no bundled types for fcose
import fcose from 'cytoscape-fcose'
import type { KGNode, KGEdge, Dataset, Filter } from '../types'
import { TYPE_COLORS, DATASET_PALETTE } from '../types'

cytoscape.use(fcose)

interface Props {
  nodes: KGNode[]
  edges: KGEdge[]
  datasets: Dataset[]
  filter: Filter
  onNodeSelect: (id: string | null) => void
  selectedNodeId: string | null
}

const LAYOUT_OPTS = {
  name: 'fcose',
  quality: 'default',
  animate: true,
  animationDuration: 900,
  animationEasing: 'ease-out-expo',
  fit: true,
  padding: 40,
  nodeDimensionsIncludeLabels: false,
  packComponents: true,
  gravity: 0.3,
  gravityRange: 3.8,
  numIter: 2500,
  tile: true,
  tilingPaddingVertical: 30,
  tilingPaddingHorizontal: 30,
  nodeSeparation: 75,
  idealEdgeLength: () => 100,
  edgeElasticity: () => 0.45,
}

const STYLESHEET: cytoscape.Stylesheet[] = [
  {
    selector: 'node',
    style: {
      label: 'data(label)',
      'font-size': 10,
      'font-family': 'Inter, system-ui, sans-serif',
      color: '#e2e8f0',
      'text-valign': 'bottom',
      'text-halign': 'center',
      'text-margin-y': 5,
      'text-max-width': '90px',
      'text-wrap': 'ellipsis',
      width: 32,
      height: 32,
      'background-color': 'data(datasetColor)',
      'border-width': 3,
      'border-color': 'data(typeColor)',
      'border-opacity': 0.85,
      'overlay-padding': 6,
      'transition-property': 'opacity, border-width',
      'transition-duration': 200,
    },
  },
  {
    selector: 'node:selected',
    style: {
      'border-width': 5,
      'border-color': '#f8fafc',
      'overlay-color': '#60a5fa',
      'overlay-padding': 8,
      'overlay-opacity': 0.2,
    },
  },
  {
    selector: 'node.faded',
    style: { opacity: 0.15 },
  },
  {
    selector: 'node.hidden',
    style: { display: 'none' },
  },
  {
    selector: 'edge',
    style: {
      label: 'data(label)',
      'font-size': 9,
      color: '#64748b',
      'curve-style': 'bezier',
      'target-arrow-shape': 'triangle',
      'line-color': '#1e293b',
      'target-arrow-color': '#1e293b',
      width: 1.5,
      'text-rotation': 'autorotate',
      'text-background-color': '#0f172a',
      'text-background-opacity': 0.8,
      'text-background-padding': '2px',
      'transition-property': 'opacity',
      'transition-duration': 200,
    },
  },
  {
    selector: 'edge[is_mapping = 1]',
    style: {
      'line-style': 'dashed',
      'line-color': '#d97706',
      'target-arrow-color': '#d97706',
      width: 2,
      'line-dash-pattern': [8, 4],
      color: '#d97706',
    },
  },
  {
    selector: 'edge.faded',
    style: { opacity: 0.05 },
  },
  {
    selector: 'edge.hidden',
    style: { display: 'none' },
  },
]

export default function GraphViewer({
  nodes,
  edges,
  datasets,
  filter,
  onNodeSelect,
  selectedNodeId,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cyRef = useRef<cytoscape.Core | null>(null)

  // Map dataset id → color
  const datasetColorMap = useMemo(() => {
    const map: Record<string, string> = {}
    datasets.forEach((d, i) => {
      map[d.id] = DATASET_PALETTE[i % DATASET_PALETTE.length]
    })
    return map
  }, [datasets])

  // All cytoscape elements (unfiltered)
  const allElements = useMemo<cytoscape.ElementDefinition[]>(() => {
    const nodeEls: cytoscape.ElementDefinition[] = nodes.map((n) => ({
      data: {
        id: n.id,
        label: n.label,
        type: n.type,
        dataset_id: n.dataset_id,
        datasetColor: datasetColorMap[n.dataset_id] ?? '#94a3b8',
        typeColor: TYPE_COLORS[n.type] ?? '#94a3b8',
        is_mapping: 0,
      },
    }))
    const edgeEls: cytoscape.ElementDefinition[] = edges.map((e) => ({
      data: {
        id: e.id,
        source: e.source_id,
        target: e.target_id,
        label: e.label.replace(/_/g, ' '),
        dataset_id: e.dataset_id,
        is_mapping: e.is_mapping,
      },
    }))
    return [...nodeEls, ...edgeEls]
  }, [nodes, edges, datasetColorMap])

  // Initialize cytoscape
  useEffect(() => {
    if (!containerRef.current) return
    if (cyRef.current) cyRef.current.destroy()

    const cy = cytoscape({
      container: containerRef.current,
      elements: allElements,
      style: STYLESHEET,
      layout: LAYOUT_OPTS as cytoscape.LayoutOptions,
      minZoom: 0.05,
      maxZoom: 4,
    })

    cy.on('tap', 'node', (e) => {
      onNodeSelect(e.target.id())
    })

    cy.on('tap', (e) => {
      if (e.target === cy) onNodeSelect(null)
    })

    // Neighbour highlighting on hover
    cy.on('mouseover', 'node', (e) => {
      const node = e.target
      cy.elements().addClass('faded')
      node.removeClass('faded')
      node.connectedEdges().removeClass('faded')
      node.connectedEdges().connectedNodes().removeClass('faded')
    })

    cy.on('mouseout', 'node', () => {
      cy.elements().removeClass('faded')
    })

    cyRef.current = cy
    return () => {
      cy.destroy()
      cyRef.current = null
    }
  }, [allElements]) // re-init only when underlying data changes

  // Apply filter without re-initialising
  useEffect(() => {
    const cy = cyRef.current
    if (!cy) return

    cy.elements().removeClass('hidden')

    const activeDatasets = filter.datasets
    const activeTypes = filter.types
    const search = filter.search.trim().toLowerCase()

    cy.nodes().forEach((n) => {
      const matchesDs = activeDatasets.length === 0 || activeDatasets.includes(n.data('dataset_id'))
      const matchesType = activeTypes.length === 0 || activeTypes.includes(n.data('type'))
      const matchesSearch = !search || n.data('label').toLowerCase().includes(search)
      if (!matchesDs || !matchesType || !matchesSearch) {
        n.addClass('hidden')
      }
    })

    // Hide edges connected to hidden nodes
    cy.edges().forEach((e) => {
      if (e.source().hasClass('hidden') || e.target().hasClass('hidden')) {
        e.addClass('hidden')
      }
    })

    // Fit viewport to search match
    if (search) {
      const matches = cy.nodes().filter(
        (n) => !n.hasClass('hidden') && n.data('label').toLowerCase().includes(search)
      )
      if (matches.length > 0) cy.animate({ fit: { eles: matches, padding: 60 }, duration: 400 })
    }
  }, [filter])

  // Highlight selected node
  useEffect(() => {
    const cy = cyRef.current
    if (!cy) return
    if (selectedNodeId) {
      cy.$(`#${selectedNodeId}`).select()
    } else {
      cy.nodes().unselect()
    }
  }, [selectedNodeId])

  return (
    <div className="relative w-full h-full">
      <div
        ref={containerRef}
        className="cy-container w-full h-full bg-gray-950"
        style={{ position: 'absolute', inset: 0 }}
      />
      {/* Graph controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-10">
        <GraphButton onClick={() => cyRef.current?.zoom(cyRef.current.zoom() * 1.25)} label="+" title="Zoom in" />
        <GraphButton onClick={() => cyRef.current?.zoom(cyRef.current.zoom() * 0.8)} label="−" title="Zoom out" />
        <GraphButton
          onClick={() => cyRef.current?.fit(undefined, 40)}
          label="⊡"
          title="Fit to screen"
        />
        <GraphButton
          onClick={() => {
            if (cyRef.current) {
              cyRef.current.layout(LAYOUT_OPTS as cytoscape.LayoutOptions).run()
            }
          }}
          label="↺"
          title="Re-run layout"
        />
      </div>
      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-700 pointer-events-none">
          <div className="text-6xl mb-4">🕸</div>
          <div className="text-lg font-medium mb-1">No graph yet</div>
          <div className="text-sm">Upload a file to extract entities and relationships</div>
        </div>
      )}
    </div>
  )
}

function GraphButton({
  onClick,
  label,
  title,
}: {
  onClick: () => void
  label: string
  title: string
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-8 h-8 flex items-center justify-center bg-gray-900 border border-gray-700 rounded text-gray-400 hover:text-gray-100 hover:border-gray-500 transition-colors text-sm font-mono"
    >
      {label}
    </button>
  )
}
