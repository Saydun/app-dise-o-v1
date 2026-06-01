import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

// items: [{ label, to? }]. The last item is the current page (no link).
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Ruta" className="flex items-center gap-1 text-xs text-ink-faint">
      {items.map((item, i) => {
        const last = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-1">
            {item.to && !last ? (
              <Link to={item.to} className="rounded transition-colors hover:text-ink-soft">
                {item.label}
              </Link>
            ) : (
              <span className={last ? 'text-ink-soft' : undefined} aria-current={last ? 'page' : undefined}>
                {item.label}
              </span>
            )}
            {!last && <ChevronRight size={13} strokeWidth={2} className="text-ink-faint" />}
          </span>
        )
      })}
    </nav>
  )
}
