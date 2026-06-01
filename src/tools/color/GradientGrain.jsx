import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { parse, fmt } from '../../lib/color.js'

export default function GradientGrain() {
  const [a, setA] = useState('#c6f24e')
  const [b, setB] = useState('#1b3a8b')
  const [angle, setAngle] = useState(135)
  const [grain, setGrain] = useState(0.35)

  const ha = parse(a) ? fmt.hex(parse(a)) : a
  const hb = parse(b) ? fmt.hex(parse(b)) : b
  const noise = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/></filter><rect width="120" height="120" filter="url(%23n)" opacity="${grain}"/></svg>`
  const encoded = noise.replace(/#/g, '%23').replace(/"/g, "'")
  const css = `background-image:\n  url("data:image/svg+xml,${encoded}"),\n  linear-gradient(${angle}deg, ${ha}, ${hb});\nbackground-blend-mode: overlay;`
  const style = { backgroundImage: `url("data:image/svg+xml,${encoded}"), linear-gradient(${angle}deg, ${ha}, ${hb})`, backgroundBlendMode: 'overlay' }

  return (
    <ToolColumns
      controls={
        <Panel title="Gradiente con grano">
          <div className="flex flex-col gap-4">
            <Field label="Color A">{(id) => <ColorInput id={id} value={a} onChange={setA} />}</Field>
            <Field label="Color B">{(id) => <ColorInput id={id} value={b} onChange={setB} />}</Field>
            <Field label="Ángulo">{(id) => <Slider id={id} value={angle} min={0} max={360} onChange={setAngle} suffix="°" />}</Field>
            <Field label="Grano">{(id) => <Slider id={id} value={grain} min={0} max={1} step={0.05} onChange={setGrain} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="h-56 rounded-lg border border-line" style={style} />
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
