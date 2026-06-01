import { useParams, Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getModule, PHASE_LABEL } from '../lib/tools.js'
import { isReady } from '../tools/registry.js'
import Breadcrumb from '../components/Breadcrumb.jsx'
import NotFound from './NotFound.jsx'
import { cn } from '../lib/cn.js'

export default function ModulePage() {
  const { moduleId } = useParams()
  const mod = getModule(moduleId)
  if (!mod) return <NotFound />

  const Icon = mod.icon

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: mod.name }]} />

      <header className="mt-4 flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line bg-surface text-accent-ink">
          <Icon size={24} strokeWidth={1.75} />
        </span>
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{mod.name}</h1>
          <p className="mt-1 text-sm text-ink-soft">{mod.tagline}</p>
        </div>
      </header>

      <ul className="mt-8 overflow-hidden rounded-lg border border-line">
        {mod.tools.map((t, i) => (
          <li key={t.id} className={i > 0 ? 'border-t border-line' : undefined}>
            <Link
              to={`/m/${mod.id}/${t.id}`}
              className="group flex items-center gap-4 bg-bg px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
            >
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-medium text-ink">{t.name}</span>
                  {isReady(mod.id, t.id) ? (
                    <span className="rounded bg-accent-wash px-1.5 py-0.5 text-2xs font-medium text-accent-ink">
                      Listo
                    </span>
                  ) : (
                    <span className="rounded bg-surface-2 px-1.5 py-0.5 text-2xs font-medium text-ink-faint">
                      {PHASE_LABEL[t.phase]}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block truncate text-xs text-ink-faint">{t.desc}</span>
              </span>
              <ChevronRight
                size={16}
                strokeWidth={2}
                className="shrink-0 text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-soft"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
