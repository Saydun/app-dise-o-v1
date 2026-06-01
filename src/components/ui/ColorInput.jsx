import { fmt, parse } from '../../lib/color.js'
import { cn } from '../../lib/cn.js'

// A native color well bound to a free-text field. `value` is whatever the user
// typed; `hex` is the parsed hex used for the swatch. onChange receives the raw
// text so callers can keep the original format if they want.
export default function ColorInput({ value, onChange, id, className = '', invalid = false }) {
  const parsed = parse(value)
  const hex = parsed ? fmt.hex(parsed) : '#000000'
  return (
    <div className={cn('flex items-stretch gap-2', className)}>
      <label className="relative size-9 shrink-0 cursor-pointer overflow-hidden rounded-md border border-line-strong">
        <span className="absolute inset-0" style={{ backgroundColor: hex }} />
        <input
          type="color"
          value={hex}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 cursor-pointer opacity-0"
          aria-label="Selector de color"
          tabIndex={-1}
        />
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck="false"
        autoCapitalize="off"
        autoComplete="off"
        className={cn(
          'value h-9 w-full rounded-md border bg-bg px-3 text-sm text-ink transition-colors duration-150 hover:border-line-strong focus-visible:border-accent-ink',
          invalid ? 'border-error' : 'border-line'
        )}
      />
    </div>
  )
}
