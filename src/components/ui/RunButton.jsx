import { Loader2, Sparkles } from 'lucide-react'
import Button from '../Button.jsx'

export default function RunButton({ loading, children = 'Generar', ...props }) {
  return (
    <Button variant="primary" size="md" disabled={loading} {...props}>
      {loading ? <Loader2 size={16} strokeWidth={2} className="animate-spin" /> : <Sparkles size={16} strokeWidth={2} />}
      {loading ? 'Generando…' : children}
    </Button>
  )
}
