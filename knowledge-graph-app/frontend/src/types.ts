export interface KGNode {
  id: string
  label: string
  type: string
  dataset_id: string
  source_text?: string
  description?: string
}

export interface KGEdge {
  id: string
  source_id: string
  target_id: string
  label: string
  dataset_id: string
  is_mapping: number
}

export interface Dataset {
  id: string
  name: string
  file_type: string
  created_at: string
  content_preview?: string
}

export interface GraphData {
  nodes: KGNode[]
  edges: KGEdge[]
  datasets: Dataset[]
}

export interface Filter {
  datasets: string[]   // empty = show all
  types: string[]      // empty = show all
  search: string
}

export const ENTITY_TYPES = [
  'Person',
  'Organization',
  'Location',
  'Concept',
  'Date',
  'Product',
  'Event',
  'Technology',
  'Document',
  'Other',
] as const

export const TYPE_COLORS: Record<string, string> = {
  Person: '#60a5fa',
  Organization: '#34d399',
  Location: '#fb923c',
  Concept: '#a78bfa',
  Date: '#f87171',
  Product: '#22d3ee',
  Event: '#f472b6',
  Technology: '#84cc16',
  Document: '#fbbf24',
  Other: '#94a3b8',
}

export const DATASET_PALETTE = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#f97316',
  '#06b6d4',
  '#84cc16',
  '#ef4444',
  '#6366f1',
]
