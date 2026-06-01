import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider, Segmented } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { parse, oklchOf, fmt } from '../../lib/color.js'

function shade(hex, deltaL) {
  const o = oklchOf(hex)
  if (!o) return hex
  return fmt.hex({ mode: 'oklch', l: Math.max(0, Math.min(1, o.l + deltaL)), c: o.c, h: o.h }) || hex
}

export default function Neumorphism() {
  const [bg, setBg] = useState('#e0e3e8')
  const [distance, setDistance] = useState(12)
  const [intensity, setIntensity] = useState(0.12)
  const [shape, setShape] = useState('flat')

  const light = parse(bg) ? shade(bg, intensity) : '#fff'
  const dark = parse(bg) ? shade(bg, -intensity) : '#000'
  const blur = distance * 2
  const inset = shape === 'pressed' ? 'inset ' : ''
  const css = `background: ${parse(bg) ? fmt.hex(parse(bg)) : bg};\nbox-shadow: ${inset}${distance}px ${distance}px ${blur}px ${dark},\n            ${inset}-${distance}px -${distance}px ${blur}px ${light};`

  return (
    <ToolColumns
      controls={
        <Panel title="Neumorphism">
          <div className="flex flex-col gap-4">
            <Field label="Color base">{(id) => <ColorInput id={id} value={bg} onChange={setBg} />}</Field>
            <Field label="Forma"><Segmented ariaLabel="Forma" options={[{ value: 'flat', label: 'Relieve' }, { value: 'pressed', label: 'Hundido' }]} value={shape} onChange={setShape} /></Field>
            <Field label="Distancia">{(id) => <Slider id={id} value={distance} min={4} max={30} onChange={setDistance} suffix="px" />}</Field>
            <Field label="Intensidad">{(id) => <Slider id={id} value={intensity} min={0.04} max={0.2} step={0.01} onChange={setIntensity} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="grid place-items-center rounded-lg border border-line p-12" style={{ background: parse(bg) ? fmt.hex(parse(bg)) : bg }}>
            <div className="size-32 rounded-2xl" style={{ background: parse(bg) ? fmt.hex(parse(bg)) : bg, boxShadow: `${inset}${distance}px ${distance}px ${blur}px ${dark}, ${inset}-${distance}px -${distance}px ${blur}px ${light}` }} />
          </div>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
