import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { cn } from '../../lib/cn.js'

// Drag/drop + click uploader. Local-only processing; nothing leaves the device.
export default function ImageDropzone({ onFile, hint = 'El procesado es local, la imagen no sale de tu equipo.' }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (e.dataTransfer.files?.[0]) onFile(e.dataTransfer.files[0])
        }}
        className={cn(
          'flex w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-16 text-center transition-colors',
          dragging ? 'border-accent-ink bg-accent-wash' : 'border-line bg-surface hover:border-line-strong'
        )}
      >
        <span className="grid size-12 place-items-center rounded-full bg-accent-wash text-accent-ink">
          <Upload size={22} strokeWidth={1.85} />
        </span>
        <span className="text-sm font-medium text-ink">Arrastra una imagen o haz clic para subir</span>
        <span className="text-xs text-ink-faint">{hint}</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
    </>
  )
}
