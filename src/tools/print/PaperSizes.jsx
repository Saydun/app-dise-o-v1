import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Field from '../../components/ui/Field.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { PAPER_GROUPS, mmToPx } from '../../lib/data/papers.js'

export default function PaperSizes() {
  const [dpi, setDpi] = useState(300)

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Resolución para columna de píxeles">
        <Field label="DPI" className="max-w-[200px]">
          {(id) => <NumberInput id={id} value={dpi} suffix="dpi" onChange={(e) => setDpi(Number(e.target.value))} />}
        </Field>
      </Panel>
      {PAPER_GROUPS.map((g) => (
        <Panel key={g.group} title={g.group} bodyClass="p-0">
          <ul className="divide-y divide-line">
            {g.sizes.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="text-sm font-medium text-ink">{s.name}</span>
                <span className="flex items-center gap-3">
                  <span className="value text-xs text-ink-faint">{s.w} × {s.h} mm</span>
                  <Copyable value={`${mmToPx(s.w, dpi)} × ${mmToPx(s.h, dpi)} px`} display={`${mmToPx(s.w, dpi)}×${mmToPx(s.h, dpi)} px`} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}
