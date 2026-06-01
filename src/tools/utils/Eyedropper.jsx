import { useState } from 'react'
import { Pipette } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import Button from '../../components/Button.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { allFormats, parse, readableInk } from '../../lib/color.js'

export default function Eyedropper() {
  const [color, setColor] = useState(null)
  const [error, setError] = useState('')
  const supported = typeof window !== 'undefined' && 'EyeDropper' in window

  async function pick() {
    setError('')
    try {
      const ed = new window.EyeDropper()
      const { sRGBHex } = await ed.open()
      setColor(sRGBHex)
    } catch {
      /* user cancelled */
    }
  }

  if (!supported) {
    return (
      <Panel title="Cuentagotas de pantalla">
        <p className="text-sm text-ink-soft">
          Tu navegador no soporta la <span className="value">EyeDropper API</span>. Disponible en Chrome y Edge de escritorio.
        </p>
      </Panel>
    )
  }

  const c = color ? parse(color) : null

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Cuentagotas de pantalla" desc="Captura el color de cualquier punto de la pantalla.">
        <Button variant="primary" size="md" onClick={pick}>
          <Pipette size={16} strokeWidth={2} />
          Capturar color
        </Button>
        {error && <p className="mt-2 text-xs text-error">{error}</p>}
      </Panel>
      {c && (
        <Panel title="Color capturado">
          <div className="flex items-center gap-4">
            <span className="grid size-20 place-items-center rounded-lg border border-line" style={{ backgroundColor: color, color: readableInk(c) }}>
              <span className="value text-xs uppercase">{color}</span>
            </span>
            <ul className="flex-1 space-y-1.5">
              {allFormats(c).slice(0, 4).map((f) => (
                <li key={f.id} className="flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-wide text-ink-faint">{f.label}</span>
                  <Copyable value={f.value} />
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      )}
    </div>
  )
}
