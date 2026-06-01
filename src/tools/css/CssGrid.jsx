import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function CssGrid() {
  const [cols, setCols] = useState(3)
  const [rows, setRows] = useState(2)
  const [gap, setGap] = useState(12)

  const css = `display: grid;\ngrid-template-columns: repeat(${cols}, 1fr);\ngrid-template-rows: repeat(${rows}, 1fr);\ngap: ${gap}px;`
  const cells = cols * rows

  return (
    <ToolColumns
      controls={
        <Panel title="CSS Grid">
          <div className="flex flex-col gap-4">
            <Field label="Columnas">{(id) => <Slider id={id} value={cols} min={1} max={8} onChange={setCols} />}</Field>
            <Field label="Filas">{(id) => <Slider id={id} value={rows} min={1} max={8} onChange={setRows} />}</Field>
            <Field label="Gutter">{(id) => <Slider id={id} value={gap} min={0} max={48} onChange={setGap} suffix="px" />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-4">
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, gap: `${gap}px` }}>
              {Array.from({ length: cells }, (_, i) => (
                <div key={i} className="grid h-14 place-items-center rounded-md bg-accent-wash text-2xs text-accent-ink">{i + 1}</div>
              ))}
            </div>
          </Panel>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
