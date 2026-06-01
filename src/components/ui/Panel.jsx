import { cn } from '../../lib/cn.js'

export function Panel({ title, desc, actions, children, className = '', bodyClass = '' }) {
  return (
    <section className={cn('overflow-hidden rounded-lg border border-line bg-surface', className)}>
      {(title || actions) && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <div>
            {title && <h2 className="text-sm font-semibold text-ink">{title}</h2>}
            {desc && <p className="text-xs text-ink-faint">{desc}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className={cn('p-4', bodyClass)}>{children}</div>
    </section>
  )
}

// Controls on the left, live result on the right; stacks on small screens.
export function ToolColumns({ controls, result, className = '' }) {
  return (
    <div className={cn('grid gap-5 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]', className)}>
      <div className="flex flex-col gap-5">{controls}</div>
      <div className="flex flex-col gap-5">{result}</div>
    </div>
  )
}
