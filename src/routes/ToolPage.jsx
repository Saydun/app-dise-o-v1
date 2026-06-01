import { Suspense, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Hammer, ArrowLeft, Search, Loader2 } from 'lucide-react'
import { getTool, getModule, PHASE_LABEL } from '../lib/tools.js'
import { getToolComponent } from '../tools/registry.js'
import Breadcrumb from '../components/Breadcrumb.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Button from '../components/Button.jsx'
import Kbd, { MOD_KEY } from '../components/Kbd.jsx'
import NotFound from './NotFound.jsx'
import { useUIStore } from '../store/useUIStore.js'

export default function ToolPage() {
  const { moduleId, toolId } = useParams()
  const tool = getTool(moduleId, toolId)
  const mod = getModule(moduleId)
  const openPalette = useUIStore((s) => s.openPalette)
  const pushRecent = useUIStore((s) => s.pushRecent)

  // Visiting a tool counts as recent, so the palette surfaces it next time.
  useEffect(() => {
    if (tool) pushRecent(tool.path)
  }, [tool, pushRecent])

  if (!tool || !mod) return <NotFound />

  const ToolComponent = getToolComponent(moduleId, toolId)

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      <Breadcrumb
        items={[
          { label: 'Inicio', to: '/' },
          { label: mod.name, to: `/m/${mod.id}` },
          { label: tool.name },
        ]}
      />

      <header className="mb-6 mt-4">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{tool.name}</h1>
        <p className="mt-1 text-sm text-ink-soft">{tool.desc}</p>
      </header>

      {ToolComponent ? (
        <Suspense fallback={<div className="grid place-items-center py-20 text-ink-faint"><Loader2 size={24} className="animate-spin" /></div>}>
          <ToolComponent />
        </Suspense>
      ) : (
        <div className="rounded-lg border border-line bg-surface">
          <EmptyState
            icon={Hammer}
            title="En construcción"
            actions={
              <>
                <Button to={`/m/${mod.id}`} variant="secondary" size="sm">
                  <ArrowLeft size={15} strokeWidth={2} />
                  Volver a {mod.name}
                </Button>
                <Button onClick={openPalette} variant="primary" size="sm">
                  <Search size={15} strokeWidth={2} />
                  Buscar otra
                </Button>
              </>
            }
          >
            Esta herramienta está planificada para{' '}
            <span className="font-medium text-ink">{PHASE_LABEL[tool.phase]}</span>. El armazón, la
            navegación y la command palette ya funcionan; aquí vivirá la herramienta cuando se
            construya. Pulsa <Kbd>{MOD_KEY}</Kbd> <Kbd>K</Kbd> para saltar a cualquier otra.
          </EmptyState>
        </div>
      )}
    </div>
  )
}
