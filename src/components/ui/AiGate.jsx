import { KeyRound } from 'lucide-react'
import { useUIStore } from '../../store/useUIStore.js'
import EmptyState from '../EmptyState.jsx'
import Button from '../Button.jsx'

// Renders children only when an API key is set; otherwise prompts to add one.
export default function AiGate({ children }) {
  const apiKey = useUIStore((s) => s.apiKey)
  if (apiKey) return children
  return (
    <div className="rounded-lg border border-line bg-surface">
      <EmptyState
        icon={KeyRound}
        title="Conecta tu API de Claude"
        actions={<Button to="/ajustes" variant="primary" size="sm">Ir a Ajustes</Button>}
      >
        Las herramientas de IA llaman a la API de Claude desde tu navegador. Añade tu API key en
        Ajustes (se guarda solo en este dispositivo) y vuelve aquí.
      </EmptyState>
    </div>
  )
}
