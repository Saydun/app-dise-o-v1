import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { parse, fmt, readableInk } from '../../lib/color.js'

export default function ButtonGenerator() {
  const [bg, setBg] = useState('#c6f24e')
  const [radius, setRadius] = useState(9)
  const [px, setPx] = useState(20)
  const [py, setPy] = useState(11)
  const [size, setSize] = useState(15)
  const [weight, setWeight] = useState(500)

  const bgHex = parse(bg) ? fmt.hex(parse(bg)) : bg
  const ink = parse(bg) ? readableInk(parse(bg)) : '#000'
  const css = `.btn {\n  background: ${bgHex};\n  color: ${ink};\n  padding: ${py}px ${px}px;\n  border: none;\n  border-radius: ${radius}px;\n  font-size: ${size}px;\n  font-weight: ${weight};\n  cursor: pointer;\n  transition: filter 0.15s;\n}\n.btn:hover { filter: brightness(0.96); }`
  const style = { background: bgHex, color: ink, padding: `${py}px ${px}px`, borderRadius: `${radius}px`, fontSize: `${size}px`, fontWeight: weight }

  return (
    <ToolColumns
      controls={
        <Panel title="Botón">
          <div className="flex flex-col gap-4">
            <Field label="Color">{(id) => <ColorInput id={id} value={bg} onChange={setBg} />}</Field>
            <Field label="Radio">{(id) => <Slider id={id} value={radius} min={0} max={40} onChange={setRadius} suffix="px" />}</Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Padding X">{(id) => <Slider id={id} value={px} min={8} max={48} onChange={setPx} suffix="px" />}</Field>
              <Field label="Padding Y">{(id) => <Slider id={id} value={py} min={4} max={28} onChange={setPy} suffix="px" />}</Field>
            </div>
            <Field label="Tamaño de texto">{(id) => <Slider id={id} value={size} min={12} max={22} onChange={setSize} suffix="px" />}</Field>
            <Field label="Peso">{(id) => <Slider id={id} value={weight} min={400} max={800} step={100} onChange={setWeight} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid min-h-32 place-items-center p-8">
            <button type="button" style={style}>Botón de ejemplo</button>
          </Panel>
          <Panel title="CSS" actions={<SaveButton size="sm" type="snippet" name="Botón" data={{ css }} />}>
            <CodeBlock label="CSS" code={css} />
          </Panel>
        </>
      }
    />
  )
}
