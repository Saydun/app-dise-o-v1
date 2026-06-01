import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Home,
  Library,
  FolderOpen,
  Settings,
  Sun,
  Moon,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'
import { ALL_TOOLS, PHASE_LABEL, getTool } from '../lib/tools.js'
import { isReady } from '../tools/registry.js'
import { fuzzySearch } from '../lib/fuzzy.js'
import { useUIStore } from '../store/useUIStore.js'
import { cn } from '../lib/cn.js'

function PhaseBadge({ phase, ready }) {
  return (
    <span
      className={cn(
        'rounded px-1.5 py-0.5 text-2xs font-medium',
        ready ? 'bg-accent-wash text-accent-ink' : 'bg-surface-2 text-ink-faint'
      )}
    >
      {ready ? 'Listo' : PHASE_LABEL[phase]}
    </span>
  )
}

export default function CommandPalette() {
  const open = useUIStore((s) => s.paletteOpen)
  const closePalette = useUIStore((s) => s.closePalette)
  const toggleTheme = useUIStore((s) => s.toggleTheme)
  const theme = useUIStore((s) => s.theme)
  const recents = useUIStore((s) => s.recents)
  const pushRecent = useUIStore((s) => s.pushRecent)
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  // Stable action + tool command set.
  const { actions, tools } = useMemo(() => {
    const go = (path) => () => {
      navigate(path)
      closePalette()
    }
    const actions = [
      {
        key: 'a:theme',
        group: 'Acciones',
        title: theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
        subtitle: 'Acción',
        keywords: 'tema theme claro oscuro dark light modo',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme()
          closePalette()
        },
      },
      { key: 'a:home', group: 'Acciones', title: 'Ir al inicio', subtitle: 'Navegación', keywords: 'inicio home', icon: Home, run: go('/') },
      { key: 'a:lib', group: 'Acciones', title: 'Abrir Biblioteca', subtitle: 'Navegación', keywords: 'biblioteca guardados library', icon: Library, run: go('/biblioteca') },
      { key: 'a:proj', group: 'Acciones', title: 'Abrir Proyectos', subtitle: 'Navegación', keywords: 'proyectos clientes projects', icon: FolderOpen, run: go('/proyectos') },
      { key: 'a:set', group: 'Acciones', title: 'Abrir Ajustes', subtitle: 'Navegación', keywords: 'ajustes settings preferencias', icon: Settings, run: go('/ajustes') },
    ]
    const tools = ALL_TOOLS.map((t) => ({
      key: `t:${t.moduleId}/${t.id}`,
      group: 'Herramientas',
      title: t.name,
      subtitle: t.moduleName,
      keywords: `${t.desc} ${t.moduleName}`,
      icon: t.icon,
      phase: t.phase,
      ready: isReady(t.moduleId, t.id),
      run: () => {
        navigate(t.path)
        pushRecent(t.path)
        closePalette()
      },
    }))
    return { actions, tools }
  }, [theme, toggleTheme, closePalette, navigate, pushRecent])

  // Visible result list. Empty query: recents → actions → tools, with group
  // headers. Active query: a single fuzzy-ranked, flat list.
  const { results, headered } = useMemo(() => {
    if (!query.trim()) {
      const recentCmds = recents
        .map((path) => {
          const seg = path.split('/')
          const tool = getTool(seg[2], seg[3])
          if (!tool) return null
          return {
            key: `r:${path}`,
            group: 'Recientes',
            title: tool.name,
            subtitle: tool.moduleName,
            icon: tool.icon,
            phase: tool.phase,
            ready: isReady(seg[2], seg[3]),
            run: () => {
              navigate(path)
              pushRecent(path)
              closePalette()
            },
          }
        })
        .filter(Boolean)
      return { results: [...recentCmds, ...actions, ...tools], headered: true }
    }
    const ranked = fuzzySearch(query, [...actions, ...tools], ['title', 'subtitle', 'keywords'])
    return { results: ranked.map((r) => r.item), headered: false }
  }, [query, recents, actions, tools, navigate, pushRecent, closePalette])

  // Reset selection whenever the visible set changes.
  useEffect(() => {
    setSelected(0)
  }, [query, open])

  // Focus input and lock background scroll while open.
  useEffect(() => {
    if (!open) return
    setQuery('')
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(id)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Keep the selected row in view.
  useEffect(() => {
    const node = listRef.current?.querySelector(`[data-index="${selected}"]`)
    node?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  if (!open) return null

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((i) => (results.length ? (i + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      results[selected]?.run()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      closePalette()
    }
  }

  let lastGroup = null

  return createPortal(
    <div className="fixed inset-0 z-palette flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 animate-fade-in bg-black/45 backdrop-blur-sm" onClick={closePalette} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar herramientas y acciones"
        className="relative flex max-h-[70vh] w-full max-w-xl animate-pop-in flex-col overflow-hidden rounded-lg border border-line-strong bg-surface shadow-pop"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} strokeWidth={1.85} className="shrink-0 text-ink-faint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[selected] ? `cmd-${selected}` : undefined}
            autoComplete="off"
            spellCheck="false"
            placeholder="Busca una herramienta o escribe una acción…"
            className="h-14 flex-1 border-0 bg-transparent text-md text-ink outline-none placeholder:text-ink-faint"
          />
        </div>

        <div ref={listRef} id="cmd-list" role="listbox" className="flex-1 overflow-y-auto overscroll-contain p-2">
          {results.length === 0 ? (
            <div className="px-3 py-10 text-center text-sm text-ink-soft">
              Sin resultados para <span className="value text-ink">“{query}”</span>.
            </div>
          ) : (
            results.map((cmd, i) => {
              const Icon = cmd.icon
              const showHeader = headered && cmd.group !== lastGroup
              lastGroup = cmd.group
              const isSel = i === selected
              return (
                <div key={cmd.key}>
                  {showHeader && (
                    <p className="px-2.5 pb-1 pt-3 text-2xs font-medium uppercase tracking-wider text-ink-faint first:pt-1">
                      {cmd.group}
                    </p>
                  )}
                  <button
                    type="button"
                    id={`cmd-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={isSel}
                    onClick={() => cmd.run()}
                    onMouseMove={() => setSelected(i)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors duration-100',
                      isSel ? 'bg-accent-wash' : 'hover:bg-surface-2'
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-8 shrink-0 place-items-center rounded-md border',
                        isSel ? 'border-transparent bg-bg text-accent-ink' : 'border-line bg-bg text-ink-faint'
                      )}
                    >
                      <Icon size={16} strokeWidth={1.85} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn('block truncate text-sm', isSel ? 'font-medium text-accent-ink' : 'text-ink')}>
                        {cmd.title}
                      </span>
                      <span className="block truncate text-xs text-ink-faint">{cmd.subtitle}</span>
                    </span>
                    {cmd.phase && <PhaseBadge phase={cmd.phase} ready={cmd.ready} />}
                  </button>
                </div>
              )
            })
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-2xs text-ink-faint">
          <span className="flex items-center gap-1.5">
            <span className="flex gap-0.5">
              <ArrowUp size={12} /> <ArrowDown size={12} />
            </span>
            navegar
          </span>
          <span className="flex items-center gap-1.5">
            <CornerDownLeft size={12} /> abrir
          </span>
          <span className="flex items-center gap-1.5">
            <span className="value">esc</span> cerrar
          </span>
          <span className="ml-auto hidden sm:block">
            {results.length} resultado{results.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>
    </div>,
    document.body
  )
}
