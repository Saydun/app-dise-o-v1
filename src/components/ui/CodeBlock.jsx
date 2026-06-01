import { Copy, Check } from 'lucide-react'
import { useClipboard } from '../../hooks/useClipboard.js'
import { cn } from '../../lib/cn.js'

// Monospace output with a copy affordance and an optional format label.
export default function CodeBlock({ code, label, className = '' }) {
  const { copied, copy } = useClipboard()
  return (
    <div className={cn('overflow-hidden rounded-lg border border-line bg-surface', className)}>
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
        <span className="text-2xs font-medium uppercase tracking-wider text-ink-faint">{label}</span>
        <button
          type="button"
          onClick={() => copy(code)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors duration-150',
            copied ? 'text-accent-ink' : 'text-ink-soft hover:bg-surface-2 hover:text-ink'
          )}
        >
          {copied ? <Check size={13} strokeWidth={2.25} /> : <Copy size={13} strokeWidth={2} />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className="value overflow-x-auto px-3 py-2.5 text-sm leading-relaxed text-ink">
        <code>{code}</code>
      </pre>
    </div>
  )
}
