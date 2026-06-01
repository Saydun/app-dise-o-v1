import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider, TextInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function Tracking() {
  const [text, setText] = useState('NAVAJA SUIZA')
  const [size, setSize] = useState(28)
  const [tracking, setTracking] = useState(0.05)

  return (
    <ToolColumns
      controls={
        <Panel title="Letter-spacing">
          <div className="flex flex-col gap-4">
            <Field label="Texto">{(id) => <TextInput id={id} value={text} onChange={(e) => setText(e.target.value)} />}</Field>
            <Field label="Tamaño">{(id) => <Slider id={id} value={size} min={12} max={64} onChange={setSize} suffix="px" />}</Field>
            <Field label="Tracking" hint="En em. Negativo aprieta, positivo abre.">
              {(id) => <Slider id={id} value={tracking} min={-0.1} max={0.4} step={0.005} onChange={setTracking} />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid min-h-32 place-items-center p-6">
            <span className="text-ink" style={{ fontSize: `${size}px`, letterSpacing: `${tracking}em` }}>{text}</span>
          </Panel>
          <CodeBlock label="CSS" code={`letter-spacing: ${tracking}em;`} />
        </>
      }
    />
  )
}
