import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Slider } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { PER_INCH, round } from '../../lib/print.js'
import { cn } from '../../lib/cn.js'

export default function ArtScale() {
  const [pxW, setPxW] = useState(4000)
  const [pxH, setPxH] = useState(3000)
  const [baseW, setBaseW] = useState(20) // current printed width, cm
  const [scale, setScale] = useState(100)

  const aspect = pxW / pxH
  const factor = scale / 100
  const newW = baseW * factor
  const newH = aspect > 0 ? newW / aspect : 0
  const dpi = newW > 0 ? pxW / (newW / PER_INCH.cm) : 0
  const dpiClass = dpi >= 300 ? 'text-success' : dpi >= 150 ? 'text-warning' : 'text-error'

  return (
    <ToolColumns
      controls={
        <Panel title="Arte original">
          <div className="flex flex-col gap-4">
            <Field label="Resolución del arte">
              <div className="flex items-center gap-2">
                <NumberInput value={pxW} suffix="px" onChange={(e) => setPxW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={pxH} suffix="px" onChange={(e) => setPxH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Ancho impreso actual">
              {(id) => <NumberInput id={id} value={baseW} suffix="cm" onChange={(e) => setBaseW(Number(e.target.value))} />}
            </Field>
            <Field label="Escala">
              {(id) => <Slider id={id} value={scale} min={10} max={400} step={5} onChange={setScale} suffix="%" />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Resultado" bodyClass="p-0">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-3 px-4 py-4">
              <span className="text-sm text-ink-soft">Nuevo tamaño</span>
              <Copyable value={`${round(newW, 1)} × ${round(newH, 1)} cm`} display={`${round(newW, 1)} × ${round(newH, 1)} cm`} />
            </li>
            <li className="flex items-center justify-between gap-3 px-4 py-4">
              <span className="text-sm text-ink-soft">Resolución resultante</span>
              <span className={cn('value text-2xl font-semibold', dpiClass)}>{round(dpi, 0)} dpi</span>
            </li>
            <li className="px-4 py-3">
              <p className="text-xs text-ink-faint">
                A ese tamaño, {dpi >= 300 ? 'mantiene calidad de impresión (≥300 dpi).' : dpi >= 150 ? 'sirve para visión media (carteles).' : 'pierde calidad; amplía el original o reduce el tamaño.'}
              </p>
            </li>
          </ul>
        </Panel>
      }
    />
  )
}
