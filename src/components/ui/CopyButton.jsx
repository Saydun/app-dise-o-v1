import { Copy, Check } from 'lucide-react'
import { useClipboard } from '../../hooks/useClipboard.js'
import { cn } from '../../lib/cn.js'

// A button that copies `value` and confirms in place. Used for any result.
export default function CopyButton({ value, label = 'Copiar', size = 'md', variant = 'secondary', className = '' }) {
  const { copied, copy } = useClipboard()
  const sizes = {
    sm: 'h-8 gap-1.5 px-3 text-sm',
    md: 'h-9 gap-2 px-4 text-sm',
  }
  const variants = {
    secondary: 'border border-line-strong bg-surface text-ink hover:bg-surface-2',
    ghost: 'text-ink-soft hover:bg-surface hover:text-ink',
    primary: 'bg-accent text-on-accent hover:brightness-[0.96]',
  }
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={label}
      className={cn(
        'inline-flex select-none items-center justify-center rounded-md font-medium transition-[filter,background-color,transform] duration-150 active:translate-y-px',
        sizes[size],
        copied ? 'border border-line-strong bg-accent-wash text-accent-ink' : variants[variant],
        className
      )}
    >
      {copied ? <Check size={15} strokeWidth={2.25} /> : <Copy size={15} strokeWidth={2} />}
      <span aria-live="polite">{copied ? 'Copiado' : label}</span>
    </button>
  )
}
