import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { parse, fmt } from '../../lib/color.js'

const SHAPES = {
  ola: 'M0,64 C320,120 420,0 720,48 C1020,96 1180,16 1440,64 L1440,120 L0,120 Z',
  inclinado: 'M0,120 L1440,0 L1440,120 Z',
  curva: 'M0,96 Q720,0 1440,96 L1440,120 L0,120 Z',
  triangulo: 'M0,120 L720,16 L1440,120 Z',
}

export default function Dividers() {
  const [shape, setShape] = useState('ola')
  const [color, setColor] = useState('#c6f24e')
  const hex = parse(color) ? fmt.hex(parse(color)) : '#c6f24e'
  const path = SHAPES[shape]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="${path}" fill="${hex}"/></svg>`

  return (
    <ToolColumns
      controls={
        <Panel title="Divisor de sección">
          <div className="flex flex-col gap-4">
            <Field label="Forma"><Segmented ariaLabel="Forma" size="sm" options={Object.keys(SHAPES).map((k) => ({ value: k, label: k }))} value={shape} onChange={setShape} /></Field>
            <Field label="Color">{(id) => <ColorInput id={id} value={color} onChange={setColor} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-0">
            <div className="bg-surface-2 pt-10">
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-20 w-full">
                <path d={path} fill={hex} />
              </svg>
            </div>
          </Panel>
          <CodeBlock label="SVG" code={svg} />
        </>
      }
    />
  )
}
