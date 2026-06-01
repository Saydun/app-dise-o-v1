import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Slider } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

// Suggested unitless line-height drops as size grows: tight for display,
// looser for body. A practical curve in the 1.1–1.7 band.
function suggest(px) {
  const lh = 1.7 - (px - 12) * 0.012
  return Math.max(1.1, Math.min(1.7, lh))
}

export default function LineHeight() {
  const [size, setSize] = useState(16)
  const [lh, setLh] = useState(1.5)
  const suggested = suggest(size).toFixed(2)
  const px = Math.round(size * lh)

  return (
    <ToolColumns
      controls={
        <Panel title="Interlineado">
          <div className="flex flex-col gap-4">
            <Field label="Tamaño de fuente">{(id) => <NumberInput id={id} value={size} suffix="px" onChange={(e) => setSize(Number(e.target.value))} />}</Field>
            <Field label="Line-height" hint={`Sugerido para este tamaño: ${suggested}`}>
              {(id) => <Slider id={id} value={lh} min={1} max={2} step={0.01} onChange={setLh} />}
            </Field>
            <div className="flex gap-2">
              <Copyable value={String(lh)} display={`line-height: ${lh}`} />
              <Copyable value={`${px}px`} display={`${px}px`} />
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Vista previa" bodyClass="p-5">
          <p className="text-ink" style={{ fontSize: `${size}px`, lineHeight: lh, maxWidth: '60ch' }}>
            La altura de línea da aire al texto y marca su ritmo. Demasiado apretada cansa la vista;
            demasiado suelta rompe la unidad del párrafo. Para cuerpo busca 1.4–1.6; para titulares,
            tiende a 1.1–1.2.
          </p>
        </Panel>
      }
    />
  )
}
