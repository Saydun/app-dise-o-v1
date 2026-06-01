import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const SHAPES = {
  circle: 'circle(50%)',
  ellipse: 'ellipse(40% 50% at 50% 50%)',
  triangle: 'polygon(50% 0%, 0% 100%, 100% 100%)',
  rombo: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  hexagono: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
  estrella: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
  flecha: 'polygon(0% 20%, 60% 20%, 60% 0%, 100% 50%, 60% 100%, 60% 80%, 0% 80%)',
  bocadillo: 'polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)',
}

export default function ClipPath() {
  const [shape, setShape] = useState('hexagono')
  const value = SHAPES[shape]

  return (
    <ToolColumns
      controls={
        <Panel title="Forma">
          <Field label="Recorte">
            <div className="flex flex-wrap gap-1.5">
              <Segmented ariaLabel="Forma" size="sm" options={Object.keys(SHAPES).map((k) => ({ value: k, label: k }))} value={shape} onChange={setShape} />
            </div>
          </Field>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid place-items-center p-8">
            <div className="size-44 bg-accent" style={{ clipPath: value }} />
          </Panel>
          <CodeBlock label="CSS" code={`clip-path: ${value};`} />
        </>
      }
    />
  )
}
