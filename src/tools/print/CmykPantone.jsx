import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { parse, fmt } from '../../lib/color.js'
import { nearestPantone } from '../../lib/pantone.js'

export default function CmykPantone() {
  const [value, setValue] = useState('#c6f24e')
  const c = parse(value)
  const pantone = c ? nearestPantone(value) : null

  return (
    <ToolColumns
      controls={
        <Panel title="Color" desc="Conversión orientativa para imprenta.">
          <Field label="Color">{(id) => <ColorInput id={id} value={value} onChange={setValue} invalid={!c} />}</Field>
        </Panel>
      }
      result={
        c && (
          <>
            <Panel bodyClass="p-0">
              <ul className="divide-y divide-line">
                <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">HEX (RGB)</span><Copyable value={fmt.hex(c)} /></li>
                <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">CMYK</span><Copyable value={fmt.cmyk(c)} /></li>
              </ul>
            </Panel>
            {pantone && (
              <Panel title="Pantone más cercano">
                <div className="flex items-center gap-4">
                  <span className="size-14 shrink-0 rounded-lg border border-line" style={{ backgroundColor: pantone.hex }} />
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-ink">{pantone.name}</p>
                    <p className="text-xs text-ink-faint">Aproximado · ΔE {pantone.distance.toFixed(1)}</p>
                  </div>
                  <span className="ml-auto"><Copyable value={pantone.name} mono={false} /></span>
                </div>
                <p className="mt-3 text-xs text-ink-faint">Orientativo: confirma siempre con la guía Pantone física y el perfil de la imprenta.</p>
              </Panel>
            )}
          </>
        )
      }
    />
  )
}
