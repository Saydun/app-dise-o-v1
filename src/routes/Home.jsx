import { Link } from 'react-router-dom'
import { Search, ChevronRight } from 'lucide-react'
import { MODULES, TOOL_COUNT } from '../lib/tools.js'
import { READY_COUNT } from '../tools/registry.js'
import { useUIStore } from '../store/useUIStore.js'
import Kbd, { MOD_KEY } from '../components/Kbd.jsx'

export default function Home() {
  const openPalette = useUIStore((s) => s.openPalette)

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <section className="max-w-2xl">
        <h1 className="text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.08]">
          El trabajo técnico de diseño, en un solo sitio.
        </h1>
        <p className="mt-4 max-w-[60ch] text-pretty text-md leading-relaxed text-ink-soft">
          FILO reúne las microherramientas que hoy tienes repartidas en quince pestañas. Color,
          tipografía, CSS, artes finales, imagen y marca, con la misma estética y guardando lo que
          generas para reutilizarlo entre proyectos.
        </p>

        <button
          type="button"
          onClick={openPalette}
          className="group mt-7 flex h-12 w-full max-w-lg items-center gap-3 rounded-lg border border-line bg-surface px-4 text-left text-ink-faint transition-colors duration-150 hover:border-line-strong hover:bg-surface-2"
        >
          <Search size={18} strokeWidth={1.85} className="shrink-0 transition-colors group-hover:text-ink-soft" />
          <span className="text-sm text-ink-soft">Busca una herramienta o una acción</span>
          <span className="ml-auto flex items-center gap-1">
            <Kbd>{MOD_KEY}</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>

        <p className="mt-3 text-sm text-ink-faint">
          <span className="value text-ink-soft">{TOOL_COUNT}</span> herramientas en el mapa,{' '}
          <span className="value text-accent-ink">{READY_COUNT}</span> ya disponibles.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xs font-medium uppercase tracking-wider text-ink-faint">Módulos</h2>
        <ul className="mt-3 overflow-hidden rounded-lg border border-line">
          {MODULES.map((m, i) => {
            const Icon = m.icon
            return (
              <li key={m.id} className={i > 0 ? 'border-t border-line' : undefined}>
                <Link
                  to={`/m/${m.id}`}
                  className="group flex items-center gap-4 bg-bg px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink-soft transition-colors group-hover:border-line-strong group-hover:text-accent-ink">
                    <Icon size={18} strokeWidth={1.85} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-ink">{m.name}</span>
                    <span className="block truncate text-xs text-ink-faint">{m.tagline}</span>
                  </span>
                  <span className="hidden shrink-0 text-xs text-ink-faint sm:block">
                    {m.tools.length} herramientas
                  </span>
                  <ChevronRight
                    size={16}
                    strokeWidth={2}
                    className="shrink-0 text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-soft"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
