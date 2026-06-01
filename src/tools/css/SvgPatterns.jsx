import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { parse, fmt } from '../../lib/color.js'

const TYPES = [
  { value: 'dots', label: 'Puntos' },
  { value: 'grid', label: 'Rejilla' },
  { value: 'diagonal', label: 'Diagonal' },
  { value: 'chevron', label: 'Chevron' },
  { value: 'waves', label: 'Ondas' },
]

function tile(type, fg, s, sw) {
  switch (type) {
    case 'dots':
      return `<circle cx="${s / 2}" cy="${s / 2}" r="${sw}" fill="${fg}"/>`
    case 'grid':
      return `<path d="M${s} 0H0V${s}" fill="none" stroke="${fg}" stroke-width="${sw}"/>`
    case 'diagonal':
      return `<path d="M0 ${s}L${s} 0" stroke="${fg}" stroke-width="${sw}"/>`
    case 'chevron':
      return `<path d="M0 ${s * 0.6}L${s / 2} ${s * 0.2}L${s} ${s * 0.6}" fill="none" stroke="${fg}" stroke-width="${sw}"/>`
    case 'waves':
      return `<path d="M0 ${s / 2}Q${s / 4} 0 ${s / 2} ${s / 2}T${s} ${s / 2}" fill="none" stroke="${fg}" stroke-width="${sw}"/>`
    default:
      return ''
  }
}

export default function SvgPatterns() {
  const [type, setType] = useState('dots')
  const [fg, setFg] = useState('#1b1e16')
  const [bg, setBg] = useState('#f4f6ef')
  const [size, setSize] = useState(24)
  const [stroke, setStroke] = useState(2)

  const fgHex = parse(fg) ? fmt.hex(parse(fg)) : '#000'
  const bgHex = parse(bg) ? fmt.hex(parse(bg)) : '#fff'
  const inner = tile(type, fgHex, size, stroke)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${inner}</svg>`
  const encoded = encodeURIComponent(svg).replace(/'/g, '%27').replace(/"/g, '%22')
  const css = `background-color: ${bgHex};\nbackground-image: url("data:image/svg+xml,${encoded}");`

  return (
    <ToolColumns
      controls={
        <Panel title="Patrón">
          <div className="flex flex-col gap-4">
            <Field label="Tipo"><Segmented ariaLabel="Tipo" size="sm" options={TYPES} value={type} onChange={setType} /></Field>
            <Field label="Color">{(id) => <ColorInput id={id} value={fg} onChange={setFg} />}</Field>
            <Field label="Fondo">{(id) => <ColorInput id={id} value={bg} onChange={setBg} />}</Field>
            <Field label="Tamaño">{(id) => <Slider id={id} value={size} min={8} max={64} onChange={setSize} suffix="px" />}</Field>
            <Field label="Grosor">{(id) => <Slider id={id} value={stroke} min={1} max={8} onChange={setStroke} suffix="px" />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="h-56 rounded-lg border border-line" style={{ backgroundColor: bgHex, backgroundImage: `url("data:image/svg+xml,${encoded}")` }} />
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
