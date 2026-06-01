import { useState } from 'react'
import { Plus, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { parse, readableInk } from '../../lib/color.js'
import { simulate, BLINDNESS_TYPES } from '../../lib/colorblind.js'
import { differenceCiede2000 } from 'culori'
import { cn } from '../../lib/cn.js'

const diff = differenceCiede2000()

export default function ColorblindSafe() {
  const [colors, setColors] = useState(['#2ecc71', '#e74c3c', '#3498db', '#f1c40f'])
  const valid = colors.filter((c) => parse(c))

  const set = (i, hex) => setColors((c) => c.map((x, j) => (j === i ? hex : x)))
  const add = () => setColors((c) => [...c, '#888888'])
  const remove = (i) => setColors((c) => (c.length > 2 ? c.filter((_, j) => j !== i) : c))

  // Flag pairs that collapse (ΔE < 12) under any deficiency.
  const issues = []
  const types = ['protanopia', 'deuteranopia', 'tritanopia']
  for (let i = 0; i < valid.length; i++) {
    for (let j = i + 1; j < valid.length; j++) {
      for (const t of types) {
        const d = diff(parse(simulate(valid[i], t)), parse(simulate(valid[j], t)))
        if (d < 12) {
          issues.push({ a: valid[i], b: valid[j], t, d })
          break
        }
      }
    }
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Paleta">
          <div className="flex flex-col gap-2.5">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <ColorInput value={c} onChange={(hex) => set(i, hex)} className="flex-1" />
                <button type="button" onClick={() => remove(i)} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar"><Trash2 size={16} strokeWidth={1.85} /></button>
              </div>
            ))}
            <Button size="sm" variant="secondary" className="self-start" onClick={add}><Plus size={15} strokeWidth={2} />Añadir</Button>
          </div>
        </Panel>
      }
      result={
        <>
          <div className={cn('flex items-center gap-3 rounded-lg border border-line bg-surface p-4')}>
            {issues.length === 0 ? <CheckCircle2 size={22} className="text-success" /> : <AlertTriangle size={22} className="text-warning" />}
            <p className="text-sm text-ink">
              {issues.length === 0 ? 'Los colores se distinguen bien en los tipos de daltonismo simulados.' : `${issues.length} par${issues.length === 1 ? '' : 'es'} se confunden bajo algún tipo de daltonismo.`}
            </p>
          </div>
          <Panel title="Cómo se ve la paleta" bodyClass="p-3">
            <div className="space-y-2">
              {BLINDNESS_TYPES.map((t) => (
                <div key={t.id} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-2xs text-ink-faint">{t.label}</span>
                  <div className="flex flex-1 overflow-hidden rounded-md border border-line">
                    {valid.map((c, i) => {
                      const hex = simulate(c, t.id)
                      return <span key={i} className="h-9 flex-1" style={{ backgroundColor: hex }} title={hex} />
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
          {issues.length > 0 && (
            <Panel title="Pares en riesgo" bodyClass="p-0">
              <ul className="divide-y divide-line">
                {issues.map((it, i) => (
                  <li key={i} className="flex items-center gap-3 px-4 py-2.5">
                    <span className="size-6 rounded border border-line" style={{ backgroundColor: it.a }} />
                    <span className="size-6 rounded border border-line" style={{ backgroundColor: it.b }} />
                    <span className="text-sm text-ink-soft">se confunden en <span className="text-ink">{BLINDNESS_TYPES.find((x) => x.id === it.t)?.label}</span></span>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </>
      }
    />
  )
}
