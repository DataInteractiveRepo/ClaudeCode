import { useRef, useState } from 'react'

interface Props {
  onUpload: (file: File, type: 'data' | 'mapping') => void
  uploading: boolean
}

export default function FileUpload({ onUpload, uploading }: Props) {
  const dataRef = useRef<HTMLInputElement>(null)
  const mappingRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) onUpload(file, 'data')
  }

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onUpload(file, 'data')
      e.target.value = ''
    }
  }

  const handleMappingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onUpload(file, 'mapping')
      e.target.value = ''
    }
  }

  return (
    <div className="p-3 border-b border-gray-800">
      {/* Drag & drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && dataRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors
          ${dragging ? 'border-blue-400 bg-blue-950/30' : 'border-gray-700 hover:border-gray-500'}
          ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {uploading ? (
          <div className="flex items-center justify-center gap-2 text-blue-400">
            <Spinner />
            <span className="text-xs">Processing with Claude…</span>
          </div>
        ) : (
          <>
            <div className="text-2xl mb-1">📂</div>
            <div className="text-xs text-gray-400 leading-relaxed">
              Drop a file or click to upload
              <br />
              <span className="text-gray-600">PDF · DOCX · XLSX · CSV · TXT</span>
            </div>
          </>
        )}
      </div>

      <input
        ref={dataRef}
        type="file"
        accept=".pdf,.docx,.doc,.xlsx,.xls,.csv,.txt,.md"
        onChange={handleDataChange}
        className="hidden"
      />

      {/* Mapping upload */}
      <button
        onClick={() => !uploading && mappingRef.current?.click()}
        disabled={uploading}
        className="mt-2 w-full text-xs py-1.5 px-3 rounded border border-amber-800/60 text-amber-400 hover:bg-amber-950/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        ⟷ Upload Mapping CSV
      </button>

      <input
        ref={mappingRef}
        type="file"
        accept=".csv"
        onChange={handleMappingChange}
        className="hidden"
      />

      <div className="mt-2 text-[10px] text-gray-600 leading-relaxed">
        Mapping CSV columns:<br />
        <code className="text-gray-500">source_entity, target_entity</code><br />
        (optionally: source_dataset, target_dataset)
      </div>
    </div>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  )
}
