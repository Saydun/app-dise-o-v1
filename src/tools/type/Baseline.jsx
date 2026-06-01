import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function Baseline() {
  const [size, setSize] = useState(16)
  const [lh, setLh] = useState(1.5)
  const base = Math.round(size * lh)

  const spacing = [1, 2, 3, 4].map((m) => base * m)

  return (
    <ToolColumns
      controls={
        <Panel title="Rejilla base">
          <div className="flex flex-col gap-4">
            <Field label="Tamaño de cuerpo">{(id) => <NumberInput id={id} value={size} suffix="px" onChange={(e) => setSize(Number(e.target.value))} />}</Field>
            <Field label="Line-height">{(id) => <NumberInput id={id} value={lh} step={0.05} onChange={(e) => setLh(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between px-4 py-3"><span className="text-sm text-ink-soft">Unidad base</span><Copyable value={`${base}px`} display={`${base}px`} /></li>
              {spacing.map((v, i) => (
                <li key={v} className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">×{i + 1}</span><span className="value text-sm text-ink">{v}px</span></li>
              ))}
            </ul>
          </Panel>
          <Panel title="Vista previa" bodyClass="relative overflow-hidden p-4">
            <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(to bottom, color-mix(in oklch, var(--accent) 22%, transparent) 0, color-mix(in oklch, var(--accent) 22%, transparent) 1px, transparent 1px, transparent ${base}px)` }} />
            <p className="relative text-ink" style={{ fontSize: `${size}px`, lineHeight: lh, maxWidth: '50ch' }}>
              El texto se asienta sobre una rejilla base coherente. Cada línea cae en un múltiplo de la unidad base, y los espacios entre bloques también.
            </p>
          </Panel>
        </>
      }
    />
  )
}
