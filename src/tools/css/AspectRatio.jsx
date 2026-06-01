import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b)
}

export default function AspectRatio() {
  const [w, setW] = useState(1920)
  const [h, setH] = useState(1080)
  const [target, setTarget] = useState(800)

  const g = gcd(Math.round(w), Math.round(h)) || 1
  const rw = Math.round(w) / g
  const rh = Math.round(h) / g
  const ratioStr = `${rw} / ${rh}`
  const decimal = (w / h).toFixed(4)
  const derivedH = Math.round((target * h) / w)

  return (
    <ToolColumns
      controls={
        <Panel title="Proporción">
          <div className="flex flex-col gap-4">
            <Field label="Dimensiones">
              <div className="flex items-center gap-2">
                <NumberInput value={w} onChange={(e) => setW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={h} onChange={(e) => setH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Ancho objetivo" hint="Para calcular el alto que mantiene la proporción.">
              {(id) => <NumberInput id={id} value={target} suffix="px" onChange={(e) => setTarget(Number(e.target.value))} />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Resultado" bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Proporción</span><Copyable value={ratioStr} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Decimal</span><Copyable value={decimal} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">CSS</span><Copyable value={`aspect-ratio: ${ratioStr};`} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Alto a {target}px</span><Copyable value={`${derivedH}px`} display={`${derivedH}px`} /></li>
            </ul>
          </Panel>
          <Panel title="Vista previa" bodyClass="p-5">
            <div className="mx-auto grid max-h-48 place-items-center rounded-md border border-line bg-accent-wash text-xs text-accent-ink" style={{ aspectRatio: `${rw}/${rh}`, width: 'min(100%, 320px)' }}>
              {rw} : {rh}
            </div>
          </Panel>
        </>
      }
    />
  )
}
