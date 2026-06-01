import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn.js'

const baseInput =
  'h-9 w-full rounded-md border border-line bg-bg px-3 text-sm text-ink transition-colors duration-150 placeholder:text-ink-faint hover:border-line-strong focus-visible:border-accent-ink'

export function TextInput({ className = '', mono = false, ...props }) {
  return <input type="text" className={cn(baseInput, mono && 'value', className)} {...props} />
}

export function NumberInput({ className = '', suffix, ...props }) {
  if (!suffix) {
    return <input type="number" inputMode="decimal" className={cn(baseInput, 'value', className)} {...props} />
  }
  return (
    <div className="relative">
      <input type="number" inputMode="decimal" className={cn(baseInput, 'value pr-10', className)} {...props} />
      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-ink-faint">
        {suffix}
      </span>
    </div>
  )
}

export function Select({ className = '', children, ...props }) {
  return (
    <div className="relative">
      <select
        className={cn(baseInput, 'cursor-pointer appearance-none pr-9', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={2}
        className="pointer-events-none absolute inset-y-0 right-2.5 my-auto text-ink-faint"
      />
    </div>
  )
}

export function Slider({ value, min, max, step = 1, onChange, id, className = '', suffix = '' }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="filo-range h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-surface-2"
      />
      <span className="value w-16 shrink-0 text-right text-sm tabular-nums text-ink-soft">
        {value}
        {suffix}
      </span>
    </div>
  )
}

export function Segmented({ options, value, onChange, ariaLabel, size = 'md' }) {
  const pad = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
  return (
    <div role="radiogroup" aria-label={ariaLabel} className="inline-flex flex-wrap rounded-lg border border-line bg-surface p-1">
      {options.map((o) => {
        const active = value === o.value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'rounded-md font-medium transition-colors duration-150',
              pad,
              active ? 'bg-accent-wash text-accent-ink' : 'text-ink-soft hover:text-ink'
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
