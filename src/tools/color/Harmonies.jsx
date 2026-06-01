import { useState } from 'react'
import { harmony, HARMONY_OPTIONS, parse, readableInk } from '../../lib/color.js'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import { Select } from '../../components/ui/inputs.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { useClipboard } from '../../hooks/useClipboard.js'
import { Copy, Check } from 'lucide-react'

function Swatch({ hex }) {
  const { copied, copy } = useClipboard()
  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      title="Copiar"
      className="group flex h-24 flex-1 items-end justify-between rounded-md border border-line p-2.5"
      style={{ backgroundColor: hex, color: readableInk(parse(hex)) }}
    >
      <span className="value text-sm font-medium uppercase">{hex}</span>
      {copied ? <Check size={15} strokeWidth={2.5} /> : <Copy size={15} strokeWidth={2} className="opacity-0 transition-opacity group-hover:opacity-70" />}
    </button>
  )
}

export default function Harmonies() {
  const [base, setBase] = useState('#c6f24e')
  const [rule, setRule] = useState('analogous')
  const parsed = parse(base)
  const palette = parsed ? harmony(base, rule) : []

  return (
    <ToolColumns
      controls={
        <Panel title="Color base + regla" desc="Genera una paleta por relación cromática.">
          <div className="flex flex-col gap-4">
            <Field label="Color base">
              {(id) => <ColorInput id={id} value={base} onChange={setBase} invalid={!parsed} />}
            </Field>
            <Field label="Regla">
              {(id) => (
                <Select id={id} value={rule} onChange={(e) => setRule(e.target.value)}>
                  {HARMONY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            {palette.length > 0 && (
              <SaveButton size="sm" className="self-start" type="palette" name={`Armonía ${rule}`} data={palette} />
            )}
          </div>
        </Panel>
      }
      result={
        <Panel title="Paleta" bodyClass="p-3">
          <div className="flex flex-col gap-1.5 sm:flex-row">
            {palette.map((hex, i) => (
              <Swatch key={`${hex}-${i}`} hex={hex} />
            ))}
          </div>
        </Panel>
      }
    />
  )
}
