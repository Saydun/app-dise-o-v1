import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const PHI = 1.618

export default function GoldenRatio() {
  const [value, setValue] = useState(640)
  const r2 = (n) => Math.round(n * 100) / 100

  const up = [value * PHI, value * PHI * PHI]
  const down = [value / PHI, value / PHI / PHI]
  const thirds = [value / 3, (value / 3) * 2]

  return (
    <ToolColumns
      controls={
        <Panel title="Proporción áurea">
          <Field label="Valor base">{(id) => <NumberInput id={id} value={value} suffix="px" onChange={(e) => setValue(Number(e.target.value))} />}</Field>
        </Panel>
      }
      result={
        <>
          <Panel title="Secuencia áurea (× / ÷ 1.618)" bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">÷φ²</span><Copyable value={`${r2(down[1])}px`} display={`${r2(down[1])}px`} /></li>
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">÷φ</span><Copyable value={`${r2(down[0])}px`} display={`${r2(down[0])}px`} /></li>
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm font-medium text-ink">base</span><span className="value text-sm text-ink">{value}px</span></li>
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">×φ</span><Copyable value={`${r2(up[0])}px`} display={`${r2(up[0])}px`} /></li>
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">×φ²</span><Copyable value={`${r2(up[1])}px`} display={`${r2(up[1])}px`} /></li>
            </ul>
          </Panel>
          <Panel title="Regla de tercios" bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">1/3</span><Copyable value={`${r2(thirds[0])}px`} display={`${r2(thirds[0])}px`} /></li>
              <li className="flex items-center justify-between px-4 py-2.5"><span className="text-sm text-ink-soft">2/3</span><Copyable value={`${r2(thirds[1])}px`} display={`${r2(thirds[1])}px`} /></li>
            </ul>
          </Panel>
        </>
      }
    />
  )
}
