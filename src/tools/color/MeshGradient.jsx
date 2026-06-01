import { useState } from 'react'
import { Shuffle, Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'
import { randomHex } from '../../lib/color.js'

function rndPos() {
  return { x: Math.round(Math.random() * 100), y: Math.round(Math.random() * 100) }
}

function buildCss(points, base) {
  const layers = points
    .map((p) => `radial-gradient(at ${p.x}% ${p.y}%, ${p.hex} 0px, transparent 55%)`)
    .join(',\n    ')
  return `background-color: ${base};\nbackground-image:\n    ${layers};`
}

export default function MeshGradient() {
  const [base, setBase] = useState('#c6f24e')
  const [points, setPoints] = useState(() => [
    { hex: '#c6f24e', ...rndPos() },
    { hex: '#1b3a8b', ...rndPos() },
    { hex: '#e85d75', ...rndPos() },
    { hex: '#f4f6ef', ...rndPos() },
  ])

  const css = buildCss(points, base)
  const set = (i, patch) => setPoints((p) => p.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const shuffle = () => setPoints((p) => p.map((x) => ({ ...x, ...rndPos() })))
  const add = () => setPoints((p) => (p.length >= 6 ? p : [...p, { hex: randomHex(), ...rndPos() }]))
  const remove = (i) => setPoints((p) => (p.length > 2 ? p.filter((_, j) => j !== i) : p))

  return (
    <ToolColumns
      controls={
        <Panel title="Mesh gradient" actions={<Button size="sm" variant="ghost" onClick={shuffle}><Shuffle size={15} strokeWidth={2} />Posiciones</Button>}>
          <div className="flex flex-col gap-3">
            <ColorInput value={base} onChange={setBase} />
            <p className="text-2xs uppercase tracking-wide text-ink-faint">Puntos de color</p>
            {points.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <ColorInput value={p.hex} onChange={(hex) => set(i, { hex })} className="flex-1" />
                <button type="button" onClick={() => remove(i)} disabled={points.length <= 2} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error disabled:opacity-40" aria-label="Quitar"><Trash2 size={16} strokeWidth={1.85} /></button>
              </div>
            ))}
            <Button size="sm" variant="secondary" className="self-start" onClick={add} disabled={points.length >= 6}><Plus size={15} strokeWidth={2} />Añadir punto</Button>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="h-56 rounded-lg border border-line" style={{ backgroundColor: base, backgroundImage: points.map((p) => `radial-gradient(at ${p.x}% ${p.y}%, ${p.hex} 0px, transparent 55%)`).join(', ') }} />
          <Panel title="CSS" actions={<SaveButton size="sm" type="gradient" name="Mesh" data={{ css }} />}>
            <CodeBlock label="background" code={css} />
          </Panel>
        </>
      }
    />
  )
}
