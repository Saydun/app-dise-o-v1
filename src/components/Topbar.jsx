import { Link } from 'react-router-dom'
import { Menu, Search, Sun, Moon, Settings } from 'lucide-react'
import Wordmark from './Wordmark.jsx'
import Kbd, { MOD_KEY } from './Kbd.jsx'
import { useUIStore } from '../store/useUIStore.js'
import { TOOL_COUNT } from '../lib/tools.js'

export default function Topbar({ onMenu }) {
  const openPalette = useUIStore((s) => s.openPalette)
  const theme = useUIStore((s) => s.theme)
  const toggleTheme = useUIStore((s) => s.toggleTheme)

  return (
    <header className="sticky top-0 z-nav flex h-14 shrink-0 items-center gap-3 border-b border-line bg-bg px-3 sm:px-4">
      <button
        type="button"
        onClick={onMenu}
        className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors duration-150 hover:bg-surface hover:text-ink md:hidden"
        aria-label="Abrir navegación"
      >
        <Menu size={20} strokeWidth={1.75} />
      </button>

      <Wordmark />

      {/* Command palette trigger, styled as a search field. */}
      <button
        type="button"
        onClick={openPalette}
        className="group ml-1 flex h-9 flex-1 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-left text-ink-faint transition-colors duration-150 hover:border-line-strong hover:bg-surface-2 sm:ml-3 sm:max-w-md"
        aria-label="Buscar herramientas"
      >
        <Search size={16} strokeWidth={1.75} className="shrink-0 transition-colors group-hover:text-ink-soft" />
        <span className="truncate text-sm">
          Buscar entre {TOOL_COUNT} herramientas…
        </span>
        <span className="ml-auto hidden items-center gap-1 sm:flex">
          <Kbd>{MOD_KEY}</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={toggleTheme}
          className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors duration-150 hover:bg-surface hover:text-ink"
          aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          title={theme === 'dark' ? 'Tema claro' : 'Tema oscuro'}
        >
          {theme === 'dark' ? <Sun size={19} strokeWidth={1.75} /> : <Moon size={19} strokeWidth={1.75} />}
        </button>

        <Link
          to="/ajustes"
          className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors duration-150 hover:bg-surface hover:text-ink"
          aria-label="Ajustes"
          title="Ajustes"
        >
          <Settings size={19} strokeWidth={1.75} />
        </Link>
      </div>
    </header>
  )
}
