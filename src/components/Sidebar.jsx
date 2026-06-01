import { NavLink } from 'react-router-dom'
import { Library, FolderOpen, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { MODULES } from '../lib/tools.js'
import { useUIStore } from '../store/useUIStore.js'
import { cn } from '../lib/cn.js'

function NavRow({ to, icon: Icon, label, collapsed, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors duration-150',
          collapsed && 'justify-center px-0',
          isActive
            ? 'bg-accent-wash font-medium text-accent-ink'
            : 'text-ink-soft hover:bg-surface hover:text-ink'
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={18}
            strokeWidth={1.85}
            className={cn('shrink-0 transition-colors', isActive ? 'text-accent-ink' : 'text-ink-faint group-hover:text-ink-soft')}
          />
          {!collapsed && <span className="truncate">{label}</span>}
        </>
      )}
    </NavLink>
  )
}

function NavContent({ collapsed }) {
  return (
    <nav className="flex h-full flex-col gap-1 p-2" aria-label="Módulos">
      <div className="flex flex-col gap-0.5">
        {!collapsed && (
          <p className="px-2.5 pb-1 pt-2 text-2xs font-medium uppercase tracking-wider text-ink-faint">
            Herramientas
          </p>
        )}
        {MODULES.map((m) => (
          <NavRow key={m.id} to={`/m/${m.id}`} icon={m.icon} label={m.name} collapsed={collapsed} />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-line pt-2">
        <NavRow to="/biblioteca" icon={Library} label="Biblioteca" collapsed={collapsed} end />
        <NavRow to="/proyectos" icon={FolderOpen} label="Proyectos" collapsed={collapsed} end />
      </div>
    </nav>
  )
}

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)

  return (
    <>
      {/* Desktop: static, collapsible rail. */}
      <aside
        className={cn(
          'hidden shrink-0 border-r border-line bg-bg transition-[width] duration-200 ease-out-quart md:flex md:flex-col',
          collapsed ? 'w-[60px]' : 'w-60'
        )}
      >
        <div className="flex-1 overflow-y-auto">
          <NavContent collapsed={collapsed} />
        </div>
        <div className="border-t border-line p-2">
          <button
            type="button"
            onClick={toggleSidebar}
            className={cn(
              'flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-sm text-ink-faint transition-colors duration-150 hover:bg-surface hover:text-ink',
              collapsed && 'justify-center px-0'
            )}
            aria-label={collapsed ? 'Expandir navegación' : 'Colapsar navegación'}
            title={collapsed ? 'Expandir' : 'Colapsar'}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} strokeWidth={1.85} />
            ) : (
              <>
                <PanelLeftClose size={18} strokeWidth={1.85} />
                <span>Colapsar</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile: drawer + backdrop. */}
      <div
        className={cn(
          'fixed inset-0 z-backdrop bg-black/40 backdrop-blur-sm transition-opacity duration-200 md:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-drawer flex w-64 flex-col border-r border-line bg-bg shadow-pop transition-transform duration-200 ease-out-quart md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Navegación"
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-3">
          <span className="px-1 font-display text-lg font-semibold text-ink">Menú</span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors hover:bg-surface hover:text-ink"
            aria-label="Cerrar navegación"
          >
            <X size={20} strokeWidth={1.85} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <NavContent collapsed={false} />
        </div>
      </aside>
    </>
  )
}
