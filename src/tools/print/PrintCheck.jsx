import { useState } from 'react'
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { PER_INCH, round } from '../../lib/print.js'
import { cn } from '../../lib/cn.js'

const VERDICTS = {
  good: { icon: CheckCircle2, color: 'text-success', label: 'Imprime bien', desc: 'Resolución suficiente para el tamaño pedido.' },
  warn: { icon: AlertTriangle, color: 'text-warning', label: 'Justo', desc: 'Por debajo del objetivo, aceptable según el caso.' },
  bad: { icon: XCircle, color: 'text-error', label: 'No imprime bien', desc: 'Faltan píxeles para ese tamaño a esa resolución.' },
}

export default function PrintCheck() {
  const [pxW, setPxW] = useState(3000)
  const [pxH, setPxH] = useState(2000)
  const [cmW, setCmW] = useState(20)
  const [cmH, setCmH] = useState(13.3)
  const [dpi, setDpi] = useState(300)

  const inW = cmW / PER_INCH.cm
  const inH = cmH / PER_INCH.cm
  const effDpi = Math.min(inW > 0 ? pxW / inW : Infinity, inH > 0 ? pxH / inH : Infinity)
  let key = 'good'
  if (effDpi < dpi * 0.66) key = 'bad'
  else if (effDpi < dpi) key = 'warn'
  const v = VERDICTS[key]
  const Icon = v.icon
  const maxW = round((pxW / dpi) * PER_INCH.cm, 1)
  const maxH = round((pxH / dpi) * PER_INCH.cm, 1)

  return (
    <ToolColumns
      controls={
        <Panel title="Imagen y tamaño de salida">
          <div className="flex flex-col gap-4">
            <Field label="Resolución de la imagen">
              <div className="flex items-center gap-2">
                <NumberInput value={pxW} suffix="px" onChange={(e) => setPxW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={pxH} suffix="px" onChange={(e) => setPxH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Tamaño de impresión">
              <div className="flex items-center gap-2">
                <NumberInput value={cmW} suffix="cm" onChange={(e) => setCmW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={cmH} suffix="cm" onChange={(e) => setCmH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Resolución objetivo">
              {(id) => <NumberInput id={id} value={dpi} suffix="dpi" onChange={(e) => setDpi(Number(e.target.value))} />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className={cn('flex items-start gap-3 rounded-lg border border-line bg-surface p-5')}>
            <Icon size={26} strokeWidth={1.85} className={cn('mt-0.5 shrink-0', v.color)} />
            <div>
              <p className="text-lg font-semibold text-ink">{v.label}</p>
              <p className="mt-0.5 text-sm text-ink-soft">{v.desc}</p>
            </div>
          </div>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-sm text-ink-soft">Resolución efectiva</span>
                <span className="value text-sm text-ink">{round(effDpi, 0)} dpi</span>
              </li>
              <li className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-sm text-ink-soft">Tamaño máx. a {dpi} dpi</span>
                <Copyable value={`${maxW} × ${maxH} cm`} display={`${maxW} × ${maxH} cm`} />
              </li>
            </ul>
          </Panel>
        </>
      }
    />
  )
}
