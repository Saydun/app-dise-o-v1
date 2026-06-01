import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { PER_INCH, round } from '../../lib/print.js'

export default function Megapixels() {
  const [w, setW] = useState(6000)
  const [h, setH] = useState(4000)
  const mp = (w * h) / 1_000_000

  const sizeAt = (dpi) => `${round((w / dpi) * PER_INCH.cm, 1)} × ${round((h / dpi) * PER_INCH.cm, 1)} cm`

  return (
    <ToolColumns
      controls={
        <Panel title="Resolución de la imagen">
          <Field label="Píxeles">
            <div className="flex items-center gap-2">
              <NumberInput value={w} suffix="px" onChange={(e) => setW(Number(e.target.value))} />
              <span className="text-ink-faint">×</span>
              <NumberInput value={h} suffix="px" onChange={(e) => setH(Number(e.target.value))} />
            </div>
          </Field>
        </Panel>
      }
      result={
        <>
          <Panel>
            <p className="text-sm text-ink-soft">Megapíxeles</p>
            <p className="value mt-1 text-4xl font-semibold text-ink">{mp.toFixed(1)} MP</p>
          </Panel>
          <Panel title="Tamaño máximo de impresión" bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">A 300 dpi (calidad)</span><Copyable value={sizeAt(300)} display={sizeAt(300)} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">A 150 dpi (gran formato)</span><Copyable value={sizeAt(150)} display={sizeAt(150)} /></li>
            </ul>
          </Panel>
        </>
      }
    />
  )
}
