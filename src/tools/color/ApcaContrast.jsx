import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { parse, fmt } from '../../lib/color.js'
import { apcaLc, apcaGuidance } from '../../lib/apca.js'

export default function ApcaContrast() {
  const [fg, setFg] = useState('#1b1e16')
  const [bg, setBg] = useState('#f7f8f5')
  const cf = parse(fg)
  const cb = parse(bg)
  const lc = cf && cb ? apcaLc(fg, bg) : 0

  return (
    <ToolColumns
      controls={
        <Panel title="Contraste APCA" desc="Algoritmo percibido de WCAG 3 (borrador).">
          <div className="flex flex-col gap-4">
            <Field label="Texto">{(id) => <ColorInput id={id} value={fg} onChange={setFg} invalid={!cf} />}</Field>
            <Field label="Fondo">{(id) => <ColorInput id={id} value={bg} onChange={setBg} invalid={!cb} />}</Field>
            <Button size="sm" variant="secondary" className="self-start" onClick={() => { setFg(bg); setBg(fg) }}>
              <ArrowLeftRight size={15} strokeWidth={2} />
              Intercambiar
            </Button>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="rounded-lg border border-line p-6" style={{ backgroundColor: cb ? fmt.hex(cb) : '#fff', color: cf ? fmt.hex(cf) : '#000' }}>
            <p className="text-sm">Texto normal de ejemplo para juzgar la lectura.</p>
            <p className="mt-2 text-xl font-semibold">Texto grande Aa</p>
          </div>
          <Panel>
            <div className="flex items-baseline gap-3">
              <span className="value text-4xl font-semibold text-ink">{lc ? Math.abs(lc).toFixed(0) : '—'}</span>
              <span className="text-sm text-ink-soft">Lc {lc < 0 ? '(texto claro sobre oscuro)' : '(texto oscuro sobre claro)'}</span>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{apcaGuidance(lc)}</p>
            <p className="mt-2 text-xs text-ink-faint">
              APCA mide contraste percibido, no un ratio. Lc ≥ 75 sirve para cuerpo de texto; ≥ 90 es ideal.
            </p>
          </Panel>
        </>
      }
    />
  )
}
