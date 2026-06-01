import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import { parse, readableInk } from '../../lib/color.js'
import { simulate, BLINDNESS_TYPES } from '../../lib/colorblind.js'

export default function ColorBlindness() {
  const [value, setValue] = useState('#c6f24e')
  const ok = parse(value)

  return (
    <ToolColumns
      controls={
        <Panel title="Color" desc="Simulación orientativa de cómo se percibe.">
          <Field label="Color a comprobar">
            {(id) => <ColorInput id={id} value={value} onChange={setValue} invalid={!ok} />}
          </Field>
        </Panel>
      }
      result={
        <Panel title="Tipos de visión" bodyClass="p-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {BLINDNESS_TYPES.map((t) => {
              const hex = ok ? simulate(value, t.id) : '#888'
              return (
                <div key={t.id} className="overflow-hidden rounded-md border border-line">
                  <div className="flex h-16 items-end p-2" style={{ backgroundColor: hex, color: readableInk(parse(hex)) }}>
                    <span className="value text-xs uppercase">{hex}</span>
                  </div>
                  <p className="bg-bg px-2 py-1.5 text-2xs text-ink-soft">{t.label}</p>
                </div>
              )
            })}
          </div>
        </Panel>
      }
    />
  )
}
