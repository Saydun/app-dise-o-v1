import { useId } from 'react'
import { cn } from '../../lib/cn.js'

// Visible label + optional hint, wrapping any control. Generates a stable id
// so the label is associated; pass it to the control via the render-prop child.
export default function Field({ label, hint, htmlFor, children, className = '' }) {
  const auto = useId()
  const id = htmlFor || auto
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {typeof children === 'function' ? children(id) : children}
      {hint && <p className="text-xs text-ink-faint">{hint}</p>}
    </div>
  )
}
