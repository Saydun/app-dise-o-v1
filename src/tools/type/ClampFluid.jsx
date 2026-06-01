import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function ClampFluid() {
  const [minSize, setMinSize] = useState(16)
  const [maxSize, setMaxSize] = useState(28)
  const [minVw, setMinVw] = useState(360)
  const [maxVw, setMaxVw] = useState(1280)
  const [base, setBase] = useState(16)

  const slope = (maxSize - minSize) / (maxVw - minVw)
  const intercept = minSize - slope * minVw
  const preferred = `${(intercept / base).toFixed(3)}rem + ${(slope * 100).toFixed(3)}vw`
  const minRem = (minSize / base).toFixed(3)
  const maxRem = (maxSize / base).toFixed(3)
  const css = `font-size: clamp(${minRem}rem, ${preferred}, ${maxRem}rem);`

  return (
    <ToolColumns
      controls={
        <Panel title="Tipografía fluida">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Tamaño mín.">{(id) => <NumberInput id={id} value={minSize} suffix="px" onChange={(e) => setMinSize(Number(e.target.value))} />}</Field>
              <Field label="Tamaño máx.">{(id) => <NumberInput id={id} value={maxSize} suffix="px" onChange={(e) => setMaxSize(Number(e.target.value))} />}</Field>
              <Field label="Viewport mín.">{(id) => <NumberInput id={id} value={minVw} suffix="px" onChange={(e) => setMinVw(Number(e.target.value))} />}</Field>
              <Field label="Viewport máx.">{(id) => <NumberInput id={id} value={maxVw} suffix="px" onChange={(e) => setMaxVw(Number(e.target.value))} />}</Field>
            </div>
            <Field label="Base rem">{(id) => <NumberInput id={id} value={base} suffix="px" onChange={(e) => setBase(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-5">
            <p className="text-ink" style={{ fontSize: `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`, lineHeight: 1.2 }}>
              Escala con el ancho
            </p>
            <p className="mt-2 text-xs text-ink-faint">Cambia el tamaño de la ventana para verlo fluir.</p>
          </Panel>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
