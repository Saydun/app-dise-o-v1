// Platform-aware modifier label. Computed once at module load.
export const MOD_KEY =
  typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent)
    ? '⌘'
    : 'Ctrl'

export default function Kbd({ children, className = '' }) {
  return (
    <kbd
      className={
        'inline-flex h-5 min-w-5 items-center justify-center rounded border border-line bg-bg px-1.5 font-sans text-2xs font-medium text-ink-soft ' +
        className
      }
    >
      {children}
    </kbd>
  )
}
