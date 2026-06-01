import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { temperature, shiftHue, parse, readableInk, fmt } from '../../lib/color.js'

export default function Temperature() {
  const [value, setValue] = useState('#c6f24e')
  const [shift, setShift] = useState(0)
  const ok = parse(value)
  const adjusted = ok ? shiftHue(value, shift) : value
  const temp = ok ? temperature(adjusted) : null

  return (
    <ToolColumns
      controls={
        <Panel title="Color">
          <div className="flex flex-col gap-4">
            <Field label="Color">{(id) => <ColorInput id={id} value={value} onChange={(v) => { setValue(v); setShift(0) }} invalid={!ok} />}</Field>
            <Field label="Ajustar temperatura" hint="Negativo = más frío, positivo = más cálido (gira el tono).">
              {(id) => <Slider id={id} value={shift} min={-60} max={60} onChange={setShift} suffix="°" />}
            </Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="flex h-28 items-end rounded-lg border border-line p-4" style={{ backgroundColor: ok ? fmt.hex(parse(adjusted)) : '#888', color: ok ? readableInk(parse(adjusted)) : '#000' }}>
            <Copyable value={adjusted} />
          </div>
          {temp && (
            <Panel>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-ink-soft">Lectura</span>
                <span className="text-lg font-semibold text-ink">{temp.label}</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full" style={{ background: 'linear-gradient(90deg, oklch(0.7 0.15 240), oklch(0.85 0.05 200), oklch(0.85 0.12 90), oklch(0.75 0.18 50))' }}>
                <div className="relative h-full">
                  <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg bg-ink shadow-pop" style={{ left: `${temp.warmth}%` }} />
                </div>
              </div>
              <div className="mt-1.5 flex justify-between text-2xs text-ink-faint">
                <span>Frío</span>
                <span>Cálido</span>
              </div>
            </Panel>
          )}
        </>
      }
    />
  )
}
