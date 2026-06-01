import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function WebUnits() {
  const [value, setValue] = useState(24)
  const [unit, setUnit] = useState('px')
  const [vw, setVw] = useState(1280)
  const [vh, setVh] = useState(800)
  const [base, setBase] = useState(16)

  // Everything to px first.
  let px = value
  if (unit === 'rem') px = value * base
  else if (unit === 'vw') px = (value / 100) * vw
  else if (unit === 'vh') px = (value / 100) * vh

  const fmtN = (n) => +n.toFixed(4)
  const rows = [
    { k: 'px', v: `${fmtN(px)}px` },
    { k: 'rem', v: `${fmtN(px / base)}rem` },
    { k: 'vw', v: `${fmtN((px / vw) * 100)}vw` },
    { k: 'vh', v: `${fmtN((px / vh) * 100)}vh` },
  ]

  return (
    <ToolColumns
      controls={
        <Panel title="Unidades web">
          <div className="flex flex-col gap-4">
            <Field label="Valor">
              <div className="flex gap-2">
                <NumberInput value={value} onChange={(e) => setValue(Number(e.target.value))} />
                <Select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-24">
                  <option value="px">px</option>
                  <option value="rem">rem</option>
                  <option value="vw">vw</option>
                  <option value="vh">vh</option>
                </Select>
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Viewport ancho">{(id) => <NumberInput id={id} value={vw} suffix="px" onChange={(e) => setVw(Number(e.target.value))} />}</Field>
              <Field label="Viewport alto">{(id) => <NumberInput id={id} value={vh} suffix="px" onChange={(e) => setVh(Number(e.target.value))} />}</Field>
            </div>
            <Field label="Base rem">{(id) => <NumberInput id={id} value={base} suffix="px" onChange={(e) => setBase(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Equivalencias" bodyClass="p-0">
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <li key={r.k} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{r.k}</span>
                <Copyable value={r.v} />
              </li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
