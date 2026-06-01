import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const BANDS = [
  { max: 0.5, label: 'Mano / cerca', dpi: '150–300' },
  { max: 2, label: 'Póster / expositor', dpi: '100–150' },
  { max: 5, label: 'Lona / escaparate', dpi: '50–72' },
  { max: Infinity, label: 'Valla / gran distancia', dpi: '10–20' },
]

export default function LargeFormat() {
  const [distance, setDistance] = useState(2)
  const inches = distance * 39.3701
  const recommended = Math.round(3438 / inches)
  const band = BANDS.find((b) => distance <= b.max)

  return (
    <ToolColumns
      controls={
        <Panel title="Distancia de visión">
          <Field label="Distancia (metros)">
            {(id) => <NumberInput id={id} value={distance} suffix="m" step={0.5} min={0.1} onChange={(e) => setDistance(Number(e.target.value))} />}
          </Field>
        </Panel>
      }
      result={
        <>
          <Panel>
            <p className="text-sm text-ink-soft">Resolución recomendada</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="value text-4xl font-semibold text-ink">{recommended}</span>
              <span className="text-sm text-ink-soft">dpi · {band?.label}</span>
            </div>
            <p className="mt-2 text-xs text-ink-faint">
              Fórmula: 3438 ÷ distancia en pulgadas (agudeza visual de 1 minuto de arco). Banda práctica: {band?.dpi} dpi.
            </p>
            <div className="mt-3">
              <Copyable value={`${recommended} dpi`} display={`${recommended} dpi`} />
            </div>
          </Panel>
          <Panel title="Guía práctica" bodyClass="p-0">
            <ul className="divide-y divide-line">
              {BANDS.map((b) => (
                <li key={b.label} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                  <span className="text-ink-soft">{b.label}</span>
                  <span className="value text-ink">{b.dpi} dpi</span>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      }
    />
  )
}
