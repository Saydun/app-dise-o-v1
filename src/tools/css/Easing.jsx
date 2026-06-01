import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, NumberInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const PRESETS = {
  'ease-out-quart': [0.25, 1, 0.5, 1],
  'ease-out-expo': [0.16, 1, 0.3, 1],
  'ease-in-out': [0.65, 0, 0.35, 1],
  'ease-out-back': [0.34, 1.3, 0.64, 1],
}

export default function Easing() {
  const [p, setP] = useState([0.25, 1, 0.5, 1])
  const css = `cubic-bezier(${p.map((n) => +n.toFixed(3)).join(', ')})`
  // SVG curve in a 0..100 box, y flipped.
  const path = `M0,100 C${p[0] * 100},${100 - p[1] * 100} ${p[2] * 100},${100 - p[3] * 100} 100,0`

  return (
    <ToolColumns
      controls={
        <Panel title="Curva de easing">
          <div className="flex flex-col gap-4">
            <Field label="Presets">
              <Segmented
                ariaLabel="Presets"
                size="sm"
                options={Object.keys(PRESETS).map((k) => ({ value: k, label: k.replace('ease-', '') }))}
                value={Object.keys(PRESETS).find((k) => PRESETS[k].join() === p.join()) || ''}
                onChange={(k) => setP(PRESETS[k])}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              {['x1', 'y1', 'x2', 'y2'].map((lbl, i) => (
                <Field key={lbl} label={lbl}>
                  {(id) => <NumberInput id={id} value={p[i]} step={0.01} onChange={(e) => setP((prev) => prev.map((v, j) => (j === i ? Number(e.target.value) : v)))} />}
                </Field>
              ))}
            </div>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Curva" bodyClass="p-5">
            <div className="mx-auto grid max-w-[240px] gap-4">
              <svg viewBox="-6 -6 112 112" className="w-full rounded-md border border-line bg-bg">
                <line x1="0" y1="100" x2="100" y2="100" stroke="var(--border)" />
                <line x1="0" y1="0" x2="0" y2="100" stroke="var(--border)" />
                <path d={path} fill="none" stroke="var(--accent-ink)" strokeWidth="2.5" />
              </svg>
              <div className="relative h-2 rounded-full bg-surface-2">
                <span
                  key={css}
                  className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-accent"
                  style={{ animation: `filo-ease-demo 1.4s ${css} infinite alternate` }}
                />
              </div>
            </div>
          </Panel>
          <CodeBlock label="transition-timing-function" code={css} />
          <style>{`@keyframes filo-ease-demo { from { left: 0 } to { left: calc(100% - 16px) } }`}</style>
        </>
      }
    />
  )
}
