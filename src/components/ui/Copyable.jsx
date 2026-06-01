import { Copy, Check } from 'lucide-react'
import { useClipboard } from '../../hooks/useClipboard.js'
import { cn } from '../../lib/cn.js'

// Inline value that copies on click. The signature gesture of FILO: every
// value is a one-click copy target with immediate confirmation.
export default function Copyable({ value, display, className = '', mono = true }) {
  const { copied, copy } = useClipboard()
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      title="Copiar"
      className={cn(
        'group inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-sm transition-colors duration-150',
        mono && 'value',
        copied
          ? 'border-line-strong bg-accent-wash text-accent-ink'
          : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-2',
        className
      )}
    >
      <span className="truncate">{display ?? value}</span>
      {copied ? (
        <Check size={13} strokeWidth={2.25} className="shrink-0" />
      ) : (
        <Copy size={13} strokeWidth={2} className="shrink-0 text-ink-faint transition-colors group-hover:text-ink-soft" />
      )}
    </button>
  )
}
