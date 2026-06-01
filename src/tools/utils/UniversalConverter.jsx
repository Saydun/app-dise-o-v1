import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select, Segmented } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

// Multi-category unit converter. Factors are "how many base units per unit".
const CATEGORIES = {
  length: {
    label: 'Longitud',
    base: 'm',
    units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
  },
  weight: {
    label: 'Peso',
    base: 'kg',
    units: { mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.0283495, lb: 0.453592 },
  },
  data: {
    label: 'Datos',
    base: 'B',
    units: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 },
  },
}

export default function UniversalConverter() {
  const [cat, setCat] = useState('length')
  const [value, setValue] = useState(1)
  const [unit, setUnit] = useState('m')
  const category = CATEGORIES[cat]
  const baseValue = value * category.units[unit]

  const fmtN = (n) => {
    if (!isFinite(n)) return '—'
    const r = +n.toPrecision(6)
    return String(r)
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Conversor universal">
          <div className="flex flex-col gap-4">
            <Segmented
              ariaLabel="Categoría"
              options={Object.entries(CATEGORIES).map(([v, c]) => ({ value: v, label: c.label }))}
              value={cat}
              onChange={(v) => {
                setCat(v)
                setUnit(Object.keys(CATEGORIES[v].units)[0])
              }}
            />
            <Field label="Valor">
              <div className="flex gap-2">
                <NumberInput value={value} onChange={(e) => setValue(Number(e.target.value))} />
                <Select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-28">
                  {Object.keys(category.units).map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </Select>
              </div>
            </Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Equivalencias" bodyClass="p-0">
          <ul className="divide-y divide-line">
            {Object.entries(category.units).map(([u, factor]) => (
              <li key={u} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{u}</span>
                <Copyable value={fmtN(baseValue / factor)} />
              </li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
