import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Slider } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function ScalePercent() {
  const [w, setW] = useState(210)
  const [h, setH] = useState(297)
  const [pct, setPct] = useState(150)

  const f = pct / 100
  const nw = (w * f).toFixed(1)
  const nh = (h * f).toFixed(1)

  return (
    <ToolColumns
      controls={
        <Panel title="Escala en %">
          <div className="flex flex-col gap-4">
            <Field label="Tamaño original">
              <div className="flex items-center gap-2">
                <NumberInput value={w} suffix="mm" onChange={(e) => setW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={h} suffix="mm" onChange={(e) => setH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Escala">{(id) => <Slider id={id} value={pct} min={10} max={400} step={5} onChange={setPct} suffix="%" />}</Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Nuevo tamaño" bodyClass="p-0">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-3 px-4 py-4"><span className="text-sm text-ink-soft">Dimensiones</span><Copyable value={`${nw} × ${nh} mm`} display={`${nw} × ${nh} mm`} /></li>
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Factor</span><span className="value text-sm text-ink">×{f}</span></li>
          </ul>
        </Panel>
      }
    />
  )
}
