import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { mixSteps, parse, readableInk } from '../../lib/color.js'
import { useClipboard } from '../../hooks/useClipboard.js'
import { Copy, Check } from 'lucide-react'

function Swatch({ hex }) {
  const { copied, copy } = useClipboard()
  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      className="group flex h-20 flex-1 items-end justify-between rounded-md border border-line p-2"
      style={{ backgroundColor: hex, color: readableInk(parse(hex)) }}
      title="Copiar"
    >
      <span className="value text-2xs uppercase">{hex}</span>
      {copied ? <Check size={13} strokeWidth={2.5} /> : <Copy size={13} strokeWidth={2} className="opacity-0 group-hover:opacity-70" />}
    </button>
  )
}

export default function ColorMixer() {
  const [a, setA] = useState('#c6f24e')
  const [b, setB] = useState('#1b3a8b')
  const [steps, setSteps] = useState(7)
  const result = parse(a) && parse(b) ? mixSteps(a, b, steps) : []

  return (
    <ToolColumns
      controls={
        <Panel title="Dos colores" desc="Mezcla perceptual a través de OKLCH.">
          <div className="flex flex-col gap-4">
            <Field label="Color A">{(id) => <ColorInput id={id} value={a} onChange={setA} />}</Field>
            <Field label="Color B">{(id) => <ColorInput id={id} value={b} onChange={setB} />}</Field>
            <Field label="Pasos">{(id) => <Slider id={id} value={steps} min={3} max={12} onChange={setSteps} />}</Field>
            {result.length > 0 && <SaveButton size="sm" className="self-start" type="palette" name="Mezcla" data={result} />}
          </div>
        </Panel>
      }
      result={
        <Panel title="Gama" bodyClass="p-3">
          <div className="flex flex-col gap-1.5 sm:flex-row">
            {result.map((hex, i) => (
              <Swatch key={`${hex}-${i}`} hex={hex} />
            ))}
          </div>
        </Panel>
      }
    />
  )
}
