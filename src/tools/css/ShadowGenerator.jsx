import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider, Segmented } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { rgbaString } from '../../lib/color.js'

function buildShadow({ x, y, blur, spread, color, opacity, inset, layers }) {
  const pre = inset ? 'inset ' : ''
  if (layers === 1) {
    return `${pre}${x}px ${y}px ${blur}px ${spread}px ${rgbaString(color, opacity)}`
  }
  const parts = []
  for (let i = 1; i <= layers; i++) {
    const f = i / layers
    const op = opacity * (1 - (i - 1) / layers * 0.55)
    parts.push(
      `${pre}${Math.round(x * f)}px ${Math.round(y * f)}px ${Math.round(blur * f)}px ${Math.round(
        spread * f
      )}px ${rgbaString(color, op)}`
    )
  }
  return parts.join(', ')
}

export default function ShadowGenerator() {
  const [s, setS] = useState({ x: 0, y: 8, blur: 24, spread: -6, color: '#1b1e16', opacity: 0.18, inset: false, layers: 3 })
  const set = (patch) => setS((p) => ({ ...p, ...patch }))
  const shadow = buildShadow(s)

  return (
    <ToolColumns
      controls={
        <Panel title="Sombra">
          <div className="flex flex-col gap-4">
            <Field label="Capas" hint="Más capas = profundidad más suave y realista.">
              <Segmented
                ariaLabel="Capas"
                options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
                value={s.layers}
                onChange={(v) => set({ layers: v })}
              />
            </Field>
            <Field label="Desplazamiento X">{(id) => <Slider id={id} value={s.x} min={-40} max={40} onChange={(v) => set({ x: v })} suffix="px" />}</Field>
            <Field label="Desplazamiento Y">{(id) => <Slider id={id} value={s.y} min={-40} max={60} onChange={(v) => set({ y: v })} suffix="px" />}</Field>
            <Field label="Difuminado">{(id) => <Slider id={id} value={s.blur} min={0} max={80} onChange={(v) => set({ blur: v })} suffix="px" />}</Field>
            <Field label="Expansión">{(id) => <Slider id={id} value={s.spread} min={-30} max={30} onChange={(v) => set({ spread: v })} suffix="px" />}</Field>
            <Field label="Opacidad">{(id) => <Slider id={id} value={s.opacity} min={0} max={1} step={0.01} onChange={(v) => set({ opacity: v })} />}</Field>
            <Field label="Color">{(id) => <ColorInput id={id} value={s.color} onChange={(color) => set({ color })} />}</Field>
            <Field label="Tipo">
              <Segmented
                ariaLabel="Tipo"
                options={[
                  { value: 'outset', label: 'Exterior' },
                  { value: 'inset', label: 'Interior' },
                ]}
                value={s.inset ? 'inset' : 'outset'}
                onChange={(v) => set({ inset: v === 'inset' })}
              />
            </Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="grid place-items-center rounded-lg border border-line bg-bg p-12">
            <div className="size-32 rounded-lg bg-surface" style={{ boxShadow: shadow }} />
          </div>
          <Panel title="CSS" actions={<SaveButton size="sm" type="shadow" name="Sombra" data={{ css: shadow }} />}>
            <CodeBlock label="box-shadow" code={`box-shadow: ${shadow};`} />
          </Panel>
        </>
      }
    />
  )
}
