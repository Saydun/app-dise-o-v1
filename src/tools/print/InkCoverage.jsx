import { useState } from 'react'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import { cn } from '../../lib/cn.js'

export default function InkCoverage() {
  const [c, setC] = useState(60)
  const [m, setM] = useState(50)
  const [y, setY] = useState(40)
  const [k, setK] = useState(30)
  const tac = c + m + y + k
  const limit = 300
  const over = tac > limit

  return (
    <ToolColumns
      controls={
        <Panel title="Canales CMYK (%)">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Cian">{(id) => <NumberInput id={id} value={c} suffix="%" onChange={(e) => setC(Number(e.target.value))} />}</Field>
            <Field label="Magenta">{(id) => <NumberInput id={id} value={m} suffix="%" onChange={(e) => setM(Number(e.target.value))} />}</Field>
            <Field label="Amarillo">{(id) => <NumberInput id={id} value={y} suffix="%" onChange={(e) => setY(Number(e.target.value))} />}</Field>
            <Field label="Negro">{(id) => <NumberInput id={id} value={k} suffix="%" onChange={(e) => setK(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <Panel>
          <div className="flex items-center gap-3">
            {over ? <AlertTriangle size={24} className="text-error" /> : <CheckCircle2 size={24} className="text-success" />}
            <div>
              <p className="value text-3xl font-semibold text-ink">{tac}% TAC</p>
              <p className={cn('text-sm', over ? 'text-error' : 'text-ink-soft')}>
                {over ? `Supera el límite habitual de ${limit}% en offset.` : `Dentro del límite habitual (≤${limit}% en offset).`}
              </p>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-surface-2">
            <span className={cn('block h-full rounded-full', over ? 'bg-error' : 'bg-success')} style={{ width: `${Math.min(100, (tac / 400) * 100)}%` }} />
          </div>
          <p className="mt-1.5 text-2xs text-ink-faint">Cobertura total de tinta (suma de los cuatro canales).</p>
        </Panel>
      }
    />
  )
}
