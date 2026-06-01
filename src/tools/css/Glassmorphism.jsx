import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { rgbaString } from '../../lib/color.js'

export default function Glassmorphism() {
  const [blur, setBlur] = useState(12)
  const [alpha, setAlpha] = useState(0.5)
  const [color, setColor] = useState('#ffffff')
  const [radius, setRadius] = useState(16)
  const [borderAlpha, setBorderAlpha] = useState(0.3)

  const bg = rgbaString(color, alpha)
  const border = rgbaString(color, borderAlpha)
  const css = `background: ${bg};\nbackdrop-filter: blur(${blur}px);\n-webkit-backdrop-filter: blur(${blur}px);\nborder: 1px solid ${border};\nborder-radius: ${radius}px;`

  return (
    <ToolColumns
      controls={
        <Panel title="Cristal">
          <div className="flex flex-col gap-4">
            <Field label="Difuminado">{(id) => <Slider id={id} value={blur} min={0} max={40} onChange={setBlur} suffix="px" />}</Field>
            <Field label="Transparencia del fondo">{(id) => <Slider id={id} value={alpha} min={0} max={1} step={0.01} onChange={setAlpha} />}</Field>
            <Field label="Color">{(id) => <ColorInput id={id} value={color} onChange={setColor} />}</Field>
            <Field label="Radio">{(id) => <Slider id={id} value={radius} min={0} max={40} onChange={setRadius} suffix="px" />}</Field>
            <Field label="Opacidad del borde">{(id) => <Slider id={id} value={borderAlpha} min={0} max={1} step={0.01} onChange={setBorderAlpha} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div
            className="grid place-items-center rounded-lg border border-line p-10"
            style={{ background: 'linear-gradient(135deg, oklch(0.7 0.18 30), oklch(0.65 0.2 280))' }}
          >
            <div
              className="grid h-32 w-48 place-items-center text-sm font-medium text-white"
              style={{ background: bg, backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, border: `1px solid ${border}`, borderRadius: `${radius}px` }}
            >
              Glass
            </div>
          </div>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
