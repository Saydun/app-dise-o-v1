import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { convertLength, round } from '../../lib/print.js'

const UNITS = [
  { value: 'mm', label: 'Milímetros (mm)' },
  { value: 'cm', label: 'Centímetros (cm)' },
  { value: 'in', label: 'Pulgadas (in)' },
  { value: 'pt', label: 'Puntos (pt)' },
  { value: 'pica', label: 'Picas' },
]

export default function PhysicalUnits() {
  const [value, setValue] = useState(10)
  const [unit, setUnit] = useState('cm')
  const [dpi, setDpi] = useState(300)
  const out = convertLength(value || 0, unit, dpi || 300)

  const rows = [
    { k: 'mm', v: round(out.mm, 3) },
    { k: 'cm', v: round(out.cm, 3) },
    { k: 'in', v: round(out.in, 4) },
    { k: 'pt', v: round(out.pt, 2) },
    { k: 'pica', v: round(out.pica, 3) },
    { k: `px @ ${dpi}dpi`, v: round(out.px, 1) },
  ]

  return (
    <ToolColumns
      controls={
        <Panel title="Medida">
          <div className="flex flex-col gap-4">
            <Field label="Valor">
              {(id) => <NumberInput id={id} value={value} onChange={(e) => setValue(Number(e.target.value))} />}
            </Field>
            <Field label="Unidad">
              {(id) => (
                <Select id={id} value={unit} onChange={(e) => setUnit(e.target.value)}>
                  {UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label="Resolución (para px)">
              {(id) => <NumberInput id={id} value={dpi} suffix="dpi" onChange={(e) => setDpi(Number(e.target.value))} />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Equivalencias" bodyClass="p-0">
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <li key={r.k} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{r.k}</span>
                <Copyable value={String(r.v)} />
              </li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
