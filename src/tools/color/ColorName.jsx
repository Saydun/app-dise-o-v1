import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { parse, readableInk, fmt } from '../../lib/color.js'
import { nearestName } from '../../lib/named-colors.js'

export default function ColorName() {
  const [value, setValue] = useState('#c6f24e')
  const ok = parse(value)
  const match = ok ? nearestName(value) : null

  return (
    <ToolColumns
      controls={
        <Panel title="Color" desc="Encuentra el nombre CSS más próximo.">
          <Field label="Color">{(id) => <ColorInput id={id} value={value} onChange={setValue} invalid={!ok} />}</Field>
        </Panel>
      }
      result={
        match && (
          <Panel title="Nombre más próximo">
            <div className="flex items-center gap-4">
              <span className="size-16 shrink-0 rounded-lg border border-line" style={{ backgroundColor: match.hex }} />
              <div className="min-w-0">
                <p className="text-xl font-semibold text-ink">{match.exact ? match.name : `≈ ${match.name}`}</p>
                <p className="text-sm text-ink-faint">
                  {match.exact ? 'Coincidencia exacta' : `Aproximado · ΔE ${match.distance.toFixed(1)}`}
                </p>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1.5">
                <Copyable value={match.name} />
                <Copyable value={match.hex} />
              </div>
            </div>
            {!match.exact && (
              <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs">
                <div className="rounded-md border border-line p-2" style={{ backgroundColor: fmt.hex(parse(value)), color: readableInk(parse(value)) }}>
                  Tu color
                </div>
                <div className="rounded-md border border-line p-2" style={{ backgroundColor: match.hex, color: readableInk(parse(match.hex)) }}>
                  {match.name}
                </div>
              </div>
            )}
          </Panel>
        )
      }
    />
  )
}
