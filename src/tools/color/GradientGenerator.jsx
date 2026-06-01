import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'

const TYPES = [
  { value: 'linear', label: 'Lineal' },
  { value: 'radial', label: 'Radial' },
  { value: 'conic', label: 'Cónico' },
]

function buildGradient(type, angle, stops) {
  const list = [...stops].sort((a, b) => a.pos - b.pos).map((s) => `${s.hex} ${s.pos}%`).join(', ')
  if (type === 'radial') return `radial-gradient(circle, ${list})`
  if (type === 'conic') return `conic-gradient(from ${angle}deg, ${list})`
  return `linear-gradient(${angle}deg, ${list})`
}

export default function GradientGenerator() {
  const [type, setType] = useState('linear')
  const [angle, setAngle] = useState(120)
  const [stops, setStops] = useState([
    { hex: '#c6f24e', pos: 0 },
    { hex: '#1b1e16', pos: 100 },
  ])

  const css = buildGradient(type, angle, stops)
  const setStop = (i, patch) => setStops((s) => s.map((st, j) => (j === i ? { ...st, ...patch } : st)))
  const addStop = () =>
    setStops((s) => [...s, { hex: '#888888', pos: 50 }])
  const removeStop = (i) => setStops((s) => (s.length > 2 ? s.filter((_, j) => j !== i) : s))

  return (
    <ToolColumns
      controls={
        <Panel title="Gradiente">
          <div className="flex flex-col gap-4">
            <Field label="Tipo">
              <Segmented ariaLabel="Tipo" options={TYPES} value={type} onChange={setType} />
            </Field>
            {type !== 'radial' && (
              <Field label="Ángulo">
                {(id) => <Slider id={id} value={angle} min={0} max={360} onChange={setAngle} suffix="°" />}
              </Field>
            )}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-ink">Paradas</p>
              {stops.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ColorInput value={s.hex} onChange={(hex) => setStop(i, { hex })} className="flex-1" />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={s.pos}
                    onChange={(e) => setStop(i, { pos: Math.max(0, Math.min(100, Number(e.target.value))) })}
                    className="value h-9 w-16 rounded-md border border-line bg-bg px-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
                    aria-label="Posición %"
                  />
                  <button
                    type="button"
                    onClick={() => removeStop(i)}
                    disabled={stops.length <= 2}
                    className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-2 hover:text-error disabled:opacity-40"
                    aria-label="Quitar parada"
                  >
                    <Trash2 size={16} strokeWidth={1.85} />
                  </button>
                </div>
              ))}
              <Button size="sm" variant="secondary" className="self-start" onClick={addStop}>
                <Plus size={15} strokeWidth={2} />
                Añadir parada
              </Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="h-56 rounded-lg border border-line" style={{ background: css }} />
          <Panel title="CSS" actions={<SaveButton size="sm" type="gradient" name="Gradiente" data={{ css }} />}>
            <CodeBlock label="background" code={`background: ${css};`} />
          </Panel>
        </>
      }
    />
  )
}
