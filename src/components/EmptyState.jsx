import { cn } from '../lib/cn.js'

// Empty states teach the interface, they don't say "nothing here". Icon in a
// soft accent disc, a heading, a sentence, and an optional action row.
export default function EmptyState({ icon: Icon, title, children, actions, className = '' }) {
  return (
    <div className={cn('mx-auto flex max-w-md flex-col items-center px-6 py-16 text-center sm:py-20', className)}>
      {Icon && (
        <span className="mb-5 grid size-14 place-items-center rounded-full bg-accent-wash text-accent-ink">
          <Icon size={26} strokeWidth={1.75} />
        </span>
      )}
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-soft">{children}</p>
      {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-2">{actions}</div>}
    </div>
  )
}
