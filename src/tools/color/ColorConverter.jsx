import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { allFormats, parse, fmt, readableInk, randomHex } from '../../lib/color.js'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'

export default function ColorConverter() {
  const [value, setValue] = useState('#c6f24e')
  const parsed = parse(value)
  const formats = parsed ? allFormats(parsed) : []
  const hex = parsed ? fmt.hex(parsed) : null

  return (
    <ToolColumns
      controls={
        <Panel title="Color de entrada" desc="HEX, RGB, HSL, OKLCH, nombre CSS… lo que sea.">
          <Field label="Color">
            {(id) => <ColorInput id={id} value={value} onChange={setValue} invalid={!parsed} />}
          </Field>
          {!parsed && <p className="mt-2 text-xs text-error">No reconozco ese color. Prueba con un HEX como #c6f24e.</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => setValue(randomHex())}>
              <Shuffle size={15} strokeWidth={2} />
              Aleatorio
            </Button>
            {hex && <SaveButton size="sm" type="color" name={hex} data={{ hex }} />}
          </div>
        </Panel>
      }
      result={
        <>
          {hex && (
            <div
              className="flex h-32 items-end rounded-lg border border-line p-4"
              style={{ backgroundColor: hex }}
            >
              <span className="value text-lg font-medium" style={{ color: readableInk(parsed) }}>
                {hex}
              </span>
            </div>
          )}
          <Panel title="Conversiones" bodyClass="p-0">
            <ul className="divide-y divide-line">
              {formats.map((f) => (
                <li key={f.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">{f.label}</span>
                  <Copyable value={f.value} />
                </li>
              ))}
            </ul>
          </Panel>
        </>
      }
    />
  )
}
