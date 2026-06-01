import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

// px <-> rem <-> em <-> pt, with a configurable rem base.
export default function UnitConverter() {
  const [base, setBase] = useState(16)
  const [px, setPx] = useState(16)
  const b = base || 16

  const rem = px / b
  const em = px / b
  const pt = px * 0.75

  const rows = [
    { label: 'rem', value: `${rem.toFixed(4).replace(/\.?0+$/, '')}rem` },
    { label: 'em', value: `${em.toFixed(4).replace(/\.?0+$/, '')}em` },
    { label: 'pt', value: `${pt.toFixed(3).replace(/\.?0+$/, '')}pt` },
  ]

  return (
    <ToolColumns
      controls={
        <Panel title="Entrada">
          <div className="flex flex-col gap-4">
            <Field label="Valor en px">
              {(id) => <NumberInput id={id} value={px} suffix="px" onChange={(e) => setPx(Number(e.target.value))} />}
            </Field>
            <Field label="Base rem" hint="El font-size raíz. 16px por defecto.">
              {(id) => <NumberInput id={id} value={base} suffix="px" min={1} onChange={(e) => setBase(Number(e.target.value))} />}
            </Field>
            <div className="flex flex-col gap-1.5 rounded-md border border-line bg-bg p-3">
              <p className="text-xs text-ink-faint">Inverso rápido</p>
              <Field label="Valor en rem">
                {(id) => (
                  <NumberInput
                    id={id}
                    value={Number(rem.toFixed(4))}
                    suffix="rem"
                    step={0.1}
                    onChange={(e) => setPx(Number(e.target.value) * b)}
                  />
                )}
              </Field>
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Equivalencias" bodyClass="p-0">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">px</span>
              <Copyable value={`${px}px`} />
            </li>
            {rows.map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{r.label}</span>
                <Copyable value={r.value} />
              </li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
