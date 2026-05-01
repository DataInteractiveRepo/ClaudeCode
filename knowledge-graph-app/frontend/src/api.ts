import axios from 'axios'
import type { GraphData, Dataset, KGNode } from './types'

const api = axios.create({ baseURL: 'http://localhost:8000' })

export async function uploadFile(file: File): Promise<{
  success: boolean
  datasets: Array<{ dataset_id: string; dataset_name: string; nodes: number; edges: number }>
}> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post('/upload', form)
  return data
}

export async function uploadMapping(file: File): Promise<{
  success: boolean
  mappings_attempted: number
  mappings_applied: number
}> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post('/upload-mapping', form)
  return data
}

export async function getGraph(): Promise<GraphData> {
  const { data } = await api.get('/graph')
  return data
}

export async function getDatasets(): Promise<Dataset[]> {
  const { data } = await api.get('/datasets')
  return data
}

export async function getNodeDetail(nodeId: string): Promise<KGNode> {
  const { data } = await api.get(`/node/${nodeId}`)
  return data
}

export async function deleteDataset(datasetId: string): Promise<void> {
  await api.delete(`/datasets/${datasetId}`)
}
