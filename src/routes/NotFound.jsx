import { Compass, Search } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import Button from '../components/Button.jsx'
import { useUIStore } from '../store/useUIStore.js'

export default function NotFound() {
  const openPalette = useUIStore((s) => s.openPalette)
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10">
      <EmptyState
        icon={Compass}
        title="Aquí no hay nada"
        actions={
          <>
            <Button to="/" variant="secondary" size="sm">Ir al inicio</Button>
            <Button onClick={openPalette} variant="primary" size="sm">
              <Search size={15} strokeWidth={2} />
              Buscar herramienta
            </Button>
          </>
        }
      >
        La ruta que buscas no existe o la herramienta cambió de sitio. Usa el buscador para llegar a
        cualquier herramienta de FILO.
      </EmptyState>
    </div>
  )
}
