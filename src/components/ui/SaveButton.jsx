import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check } from 'lucide-react'
import { useLibraryStore } from '../../store/useLibraryStore.js'
import { cn } from '../../lib/cn.js'

// Saves a result to the persistent library and confirms in place.
export default function SaveButton({ type, name, data, label = 'Guardar', size = 'md', className = '' }) {
  const addItem = useLibraryStore((s) => s.addItem)
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const sizes = {
    sm: 'h-8 gap-1.5 px-3 text-sm',
    md: 'h-9 gap-2 px-4 text-sm',
  }

  return (
    <button
      type="button"
      onClick={() => {
        addItem({ type, name: typeof name === 'function' ? name() : name, data: typeof data === 'function' ? data() : data })
        setSaved(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setSaved(false), 1400)
      }}
      className={cn(
        'inline-flex select-none items-center justify-center rounded-md font-medium transition-[background-color,transform] duration-150 active:translate-y-px',
        sizes[size],
        saved
          ? 'border border-line-strong bg-accent-wash text-accent-ink'
          : 'border border-line-strong bg-surface text-ink hover:bg-surface-2',
        className
      )}
    >
      {saved ? <Check size={15} strokeWidth={2.25} /> : <Bookmark size={15} strokeWidth={2} />}
      <span aria-live="polite">{saved ? 'Guardado' : label}</span>
    </button>
  )
}
