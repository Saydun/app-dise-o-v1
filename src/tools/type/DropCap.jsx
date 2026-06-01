import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function DropCap() {
  const [lines, setLines] = useState(3)
  const [gap, setGap] = useState(8)

  const css = `p::first-letter {\n  initial-letter: ${lines};\n  -webkit-initial-letter: ${lines};\n  font-weight: 600;\n  margin-right: ${gap}px;\n}`

  return (
    <ToolColumns
      controls={
        <Panel title="Letra capital">
          <div className="flex flex-col gap-4">
            <Field label="Líneas que ocupa">{(id) => <Slider id={id} value={lines} min={2} max={5} onChange={setLines} />}</Field>
            <Field label="Separación">{(id) => <Slider id={id} value={gap} min={0} max={20} onChange={setGap} suffix="px" />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-5">
            <p className="text-ink" style={{ maxWidth: '52ch' }}>
              <span className="float-left font-display font-semibold text-accent-ink" style={{ fontSize: `${lines * 1.1}em`, lineHeight: 0.9, marginRight: `${gap}px`, marginTop: '4px' }}>E</span>
              l diseño editorial usa la capitular para marcar el inicio de un texto con autoridad. Aquí la simulamos con un float; el CSS exportado usa initial-letter donde el navegador lo soporta.
            </p>
          </Panel>
          <CodeBlock label="CSS (initial-letter)" code={css} />
        </>
      }
    />
  )
}
