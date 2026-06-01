import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Select } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const RATIOS = [
  { value: 1.067, label: 'Segunda menor · 1.067' },
  { value: 1.125, label: 'Segunda mayor · 1.125' },
  { value: 1.2, label: 'Tercera menor · 1.2' },
  { value: 1.25, label: 'Tercera mayor · 1.25' },
  { value: 1.333, label: 'Cuarta justa · 1.333' },
  { value: 1.414, label: 'Cuarta aumentada · 1.414' },
  { value: 1.5, label: 'Quinta justa · 1.5' },
  { value: 1.618, label: 'Áurea · 1.618' },
]

const STEP_NAMES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl']

function buildScale(base, ratio, down, up) {
  const rows = []
  for (let n = -down; n <= up; n++) {
    const px = base * ratio ** n
    rows.push({ step: n, px, rem: px / base, name: STEP_NAMES[n + down] || `s${n}` })
  }
  return rows.reverse()
}

export default function ModularScale() {
  const [base, setBase] = useState(16)
  const [ratio, setRatio] = useState(1.25)
  const [down, setDown] = useState(2)
  const [up, setUp] = useState(6)
  const rows = buildScale(base || 16, ratio, down, up)

  const cssVars = `:root {\n${rows
    .map((r) => `  --text-${r.name}: ${r.rem.toFixed(3)}rem; /* ${r.px.toFixed(1)}px */`)
    .join('\n')}\n}`

  return (
    <ToolColumns
      controls={
        <Panel title="Escala">
          <div className="flex flex-col gap-4">
            <Field label="Tamaño base" hint="En px. 16 es lo habitual para cuerpo.">
              {(id) => <NumberInput id={id} value={base} suffix="px" min={8} max={32} onChange={(e) => setBase(Number(e.target.value))} />}
            </Field>
            <Field label="Razón">
              {(id) => (
                <Select id={id} value={ratio} onChange={(e) => setRatio(Number(e.target.value))}>
                  {RATIOS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Pasos abajo">
                {(id) => <NumberInput id={id} value={down} min={0} max={4} onChange={(e) => setDown(Math.max(0, Math.min(4, Number(e.target.value))))} />}
              </Field>
              <Field label="Pasos arriba">
                {(id) => <NumberInput id={id} value={up} min={1} max={8} onChange={(e) => setUp(Math.max(1, Math.min(8, Number(e.target.value))))} />}
              </Field>
            </div>
            <SaveButton
              size="sm"
              className="self-start"
              type="typeScale"
              name={`Escala ${ratio}`}
              data={{ base, ratio, steps: rows }}
            />
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Previsualización" bodyClass="p-0">
            <ul className="divide-y divide-line">
              {rows.map((r) => (
                <li key={r.step} className="flex items-center justify-between gap-4 px-4 py-2.5">
                  <span className="min-w-0 flex-1 truncate text-ink" style={{ fontSize: `${Math.min(r.px, 56)}px`, lineHeight: 1.1 }}>
                    Ag
                  </span>
                  <span className="shrink-0 text-2xs uppercase tracking-wide text-ink-faint">{r.name}</span>
                  <Copyable value={`${r.rem.toFixed(3)}rem`} display={`${r.rem.toFixed(3)}rem`} />
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Exportar">
            <CodeBlock label="CSS variables" code={cssVars} />
          </Panel>
        </>
      }
    />
  )
}
