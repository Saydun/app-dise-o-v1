import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

// Approx caliper (mm per sheet) by common paper. Always confirm with the
// printer's actual paper spec; these are orientative.
const PAPERS = [
  { id: 'offset90', label: 'Offset 90 g', mm: 0.11 },
  { id: 'offset120', label: 'Offset 120 g', mm: 0.15 },
  { id: 'coated135', label: 'Estucado 135 g', mm: 0.11 },
  { id: 'coated170', label: 'Estucado 170 g', mm: 0.14 },
  { id: 'coated250', label: 'Estucado 250 g', mm: 0.23 },
]

export default function Spine() {
  const [pages, setPages] = useState(120)
  const [paper, setPaper] = useState('offset90')
  const caliper = PAPERS.find((p) => p.id === paper)?.mm || 0.11
  const sheets = pages / 2
  const spine = sheets * caliper

  return (
    <ToolColumns
      controls={
        <Panel title="Encuadernación">
          <div className="flex flex-col gap-4">
            <Field label="Número de páginas">{(id) => <NumberInput id={id} value={pages} onChange={(e) => setPages(Number(e.target.value))} />}</Field>
            <Field label="Papel">
              {(id) => (
                <Select id={id} value={paper} onChange={(e) => setPaper(e.target.value)}>
                  {PAPERS.map((p) => (
                    <option key={p.id} value={p.id}>{p.label} · {p.mm} mm/hoja</option>
                  ))}
                </Select>
              )}
            </Field>
          </div>
        </Panel>
      }
      result={
        <Panel>
          <p className="text-sm text-ink-soft">Ancho de lomo estimado</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="value text-4xl font-semibold text-ink">{spine.toFixed(1)}</span>
            <span className="text-sm text-ink-soft">mm</span>
            <span className="ml-auto"><Copyable value={`${spine.toFixed(1)} mm`} display={`${spine.toFixed(1)} mm`} /></span>
          </div>
          <p className="mt-3 text-xs text-ink-faint">
            {sheets} hojas × {caliper} mm. Es orientativo: confirma siempre el espesor real del papel con la imprenta.
          </p>
        </Panel>
      }
    />
  )
}
