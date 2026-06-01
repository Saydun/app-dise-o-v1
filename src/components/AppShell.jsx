import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Topbar from './Topbar.jsx'
import Sidebar from './Sidebar.jsx'
import CommandPalette from './CommandPalette.jsx'
import { useUIStore } from '../store/useUIStore.js'

export default function AppShell() {
  const togglePalette = useUIStore((s) => s.togglePalette)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const location = useLocation()

  // Global command palette shortcut. Works from anywhere, including inputs.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        togglePalette()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [togglePalette])

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileNavOpen(false)
  }, [location.pathname])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-palette focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:shadow-pop"
      >
        Saltar al contenido
      </a>

      <Topbar onMenu={() => setMobileNavOpen(true)} />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />

        <main id="contenido" className="flex-1 overflow-y-auto" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <CommandPalette />
    </div>
  )
}
