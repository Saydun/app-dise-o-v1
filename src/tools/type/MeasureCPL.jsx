import { useState } from 'react'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import { cn } from '../../lib/cn.js'

// Approx characters per line: avg glyph advance ~0.5em for most text fonts.
export default function MeasureCPL() {
  const [width, setWidth] = useState(640)
  const [size, setSize] = useState(18)
  const cpl = Math.round(width / (size * 0.5))
  const ok = cpl >= 45 && cpl <= 75
  const recommendedWidth = Math.round(66 * size * 0.5)

  return (
    <ToolColumns
      controls={
        <Panel title="Ancho de medida">
          <div className="flex flex-col gap-4">
            <Field label="Ancho del contenedor">{(id) => <NumberInput id={id} value={width} suffix="px" onChange={(e) => setWidth(Number(e.target.value))} />}</Field>
            <Field label="Tamaño de fuente">{(id) => <NumberInput id={id} value={size} suffix="px" onChange={(e) => setSize(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel>
            <div className="flex items-center gap-3">
              {ok ? <CheckCircle2 size={24} className="text-success" /> : <AlertTriangle size={24} className="text-warning" />}
              <div>
                <p className="value text-2xl font-semibold text-ink">{cpl} caracteres/línea</p>
                <p className="text-sm text-ink-soft">{ok ? 'Dentro del rango cómodo (45–75).' : cpl < 45 ? 'Demasiado corto; ensancha o reduce el tamaño.' : 'Demasiado largo; estrecha o aumenta el tamaño.'}</p>
              </div>
            </div>
            {!ok && (
              <p className="mt-3 text-xs text-ink-faint">
                Para ~66 caracteres a {size}px, usa un ancho cercano a <span className="value text-ink-soft">{recommendedWidth}px</span> (o <span className="value text-ink-soft">66ch</span>).
              </p>
            )}
          </Panel>
          <Panel title="Vista previa" bodyClass="p-5">
            <p className={cn('text-ink', !ok && 'opacity-90')} style={{ width: `${Math.min(width, 760)}px`, maxWidth: '100%', fontSize: `${size}px`, lineHeight: 1.5 }}>
              El ancho de medida marca cuántos caracteres caben por línea. Un texto demasiado ancho
              hace perder el salto de línea; uno demasiado estrecho fragmenta la lectura.
            </p>
          </Panel>
        </>
      }
    />
  )
}
