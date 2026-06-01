import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function Columns() {
  const [width, setWidth] = useState(1200)
  const [cols, setCols] = useState(12)
  const [gutter, setGutter] = useState(24)
  const [margin, setMargin] = useState(0)

  const content = width - margin * 2
  const colW = (content - gutter * (cols - 1)) / cols

  return (
    <ToolColumns
      controls={
        <Panel title="Rejilla de columnas">
          <div className="flex flex-col gap-4">
            <Field label="Ancho del contenedor">{(id) => <NumberInput id={id} value={width} suffix="px" onChange={(e) => setWidth(Number(e.target.value))} />}</Field>
            <Field label="Columnas">{(id) => <NumberInput id={id} value={cols} onChange={(e) => setCols(Math.max(1, Number(e.target.value)))} />}</Field>
            <Field label="Gutter">{(id) => <NumberInput id={id} value={gutter} suffix="px" onChange={(e) => setGutter(Number(e.target.value))} />}</Field>
            <Field label="Margen lateral">{(id) => <NumberInput id={id} value={margin} suffix="px" onChange={(e) => setMargin(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Ancho de columna</span><Copyable value={`${colW.toFixed(2)}px`} display={`${colW.toFixed(2)}px`} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Ancho de contenido</span><span className="value text-sm text-ink">{content}px</span></li>
            </ul>
          </Panel>
          <Panel title="Vista previa" bodyClass="p-3">
            <div className="flex" style={{ gap: `${Math.max(2, gutter / 6)}px` }}>
              {Array.from({ length: cols }, (_, i) => (
                <div key={i} className="h-20 flex-1 rounded-sm bg-accent-wash" />
              ))}
            </div>
          </Panel>
        </>
      }
    />
  )
}
