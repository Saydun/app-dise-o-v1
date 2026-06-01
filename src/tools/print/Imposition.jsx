import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

function fit(sheetW, sheetH, pieceW, pieceH, gap) {
  const cols = Math.floor((sheetW + gap) / (pieceW + gap))
  const rows = Math.floor((sheetH + gap) / (pieceH + gap))
  return cols * rows
}

export default function Imposition() {
  const [sheetW, setSheetW] = useState(320)
  const [sheetH, setSheetH] = useState(450)
  const [pieceW, setPieceW] = useState(85)
  const [pieceH, setPieceH] = useState(55)
  const [gap, setGap] = useState(3)

  const normal = fit(sheetW, sheetH, pieceW, pieceH, gap)
  const rotated = fit(sheetW, sheetH, pieceH, pieceW, gap)
  const best = Math.max(normal, rotated)
  const usedArea = best * pieceW * pieceH
  const sheetArea = sheetW * sheetH
  const waste = sheetArea > 0 ? Math.round((1 - usedArea / sheetArea) * 100) : 0

  return (
    <ToolColumns
      controls={
        <Panel title="Imposición / pliego (mm)">
          <div className="flex flex-col gap-4">
            <Field label="Pliego">
              <div className="flex items-center gap-2">
                <NumberInput value={sheetW} suffix="mm" onChange={(e) => setSheetW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={sheetH} suffix="mm" onChange={(e) => setSheetH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Pieza">
              <div className="flex items-center gap-2">
                <NumberInput value={pieceW} suffix="mm" onChange={(e) => setPieceW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={pieceH} suffix="mm" onChange={(e) => setPieceH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Separación">{(id) => <NumberInput id={id} value={gap} suffix="mm" onChange={(e) => setGap(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <Panel bodyClass="p-0">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-3 px-4 py-4"><span className="text-sm text-ink-soft">Piezas por pliego</span><span className="value text-2xl font-semibold text-ink">{best}</span></li>
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Sin rotar / rotando</span><span className="value text-sm text-ink">{normal} / {rotated}</span></li>
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Merma aproximada</span><Copyable value={`${waste}%`} display={`${waste}%`} /></li>
          </ul>
        </Panel>
      }
    />
  )
}
