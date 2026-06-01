import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select, Segmented } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { toInch, fromInch, round } from '../../lib/print.js'

const SOLVE = [
  { value: 'size', label: 'Tamaño' },
  { value: 'px', label: 'Píxeles' },
  { value: 'dpi', label: 'Resolución' },
]

export default function PpiDpi() {
  const [solve, setSolve] = useState('size')
  const [px, setPx] = useState(3000)
  const [size, setSize] = useState(10)
  const [unit, setUnit] = useState('cm')
  const [dpi, setDpi] = useState(300)

  let result
  if (solve === 'size') {
    const inch = px / dpi
    result = { label: `Tamaño a ${dpi} dpi`, rows: [
      { k: unit, v: round(fromInch(inch, unit)) },
      { k: unit === 'cm' ? 'in' : 'cm', v: round(fromInch(inch, unit === 'cm' ? 'in' : 'cm')) },
    ] }
  } else if (solve === 'px') {
    const inch = toInch(size, unit)
    result = { label: `Píxeles necesarios a ${dpi} dpi`, rows: [{ k: 'px', v: Math.round(inch * dpi) }] }
  } else {
    const inch = toInch(size, unit)
    result = { label: `Resolución resultante`, rows: [{ k: 'dpi', v: round(px / inch, 0) }] }
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Relación píxeles · tamaño · resolución">
          <div className="flex flex-col gap-4">
            <Field label="Calcular">
              <Segmented ariaLabel="Calcular" options={SOLVE} value={solve} onChange={setSolve} />
            </Field>
            {solve !== 'px' && (
              <Field label="Píxeles (un lado)">
                {(id) => <NumberInput id={id} value={px} suffix="px" onChange={(e) => setPx(Number(e.target.value))} />}
              </Field>
            )}
            {solve !== 'size' && (
              <Field label="Tamaño físico (un lado)">
                {(id) => (
                  <div className="flex gap-2">
                    <NumberInput id={id} value={size} onChange={(e) => setSize(Number(e.target.value))} />
                    <Select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-24">
                      <option value="cm">cm</option>
                      <option value="mm">mm</option>
                      <option value="in">in</option>
                    </Select>
                  </div>
                )}
              </Field>
            )}
            {solve === 'size' && (
              <Field label="Unidad de salida">
                <Select value={unit} onChange={(e) => setUnit(e.target.value)}>
                  <option value="cm">cm</option>
                  <option value="mm">mm</option>
                  <option value="in">in</option>
                </Select>
              </Field>
            )}
            {solve !== 'dpi' && (
              <Field label="Resolución">
                {(id) => <NumberInput id={id} value={dpi} suffix="dpi" onChange={(e) => setDpi(Number(e.target.value))} />}
              </Field>
            )}
          </div>
        </Panel>
      }
      result={
        <Panel title={result.label} bodyClass="p-0">
          <ul className="divide-y divide-line">
            {result.rows.map((r) => (
              <li key={r.k} className="flex items-center justify-between gap-3 px-4 py-4">
                <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{r.k}</span>
                <span className="flex items-baseline gap-2">
                  <span className="value text-2xl font-semibold text-ink">{r.v}</span>
                  <Copyable value={String(r.v)} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
