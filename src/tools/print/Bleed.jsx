import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function Bleed() {
  const [w, setW] = useState(210)
  const [h, setH] = useState(297)
  const [bleed, setBleed] = useState(3)
  const [safety, setSafety] = useState(3)

  const totalW = w + bleed * 2
  const totalH = h + bleed * 2
  const safeW = w - safety * 2
  const safeH = h - safety * 2

  return (
    <ToolColumns
      controls={
        <Panel title="Documento (mm)">
          <div className="flex flex-col gap-4">
            <Field label="Tamaño final">
              <div className="flex items-center gap-2">
                <NumberInput value={w} suffix="mm" onChange={(e) => setW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={h} suffix="mm" onChange={(e) => setH(Number(e.target.value))} />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Sangrado">{(id) => <NumberInput id={id} value={bleed} suffix="mm" onChange={(e) => setBleed(Number(e.target.value))} />}</Field>
              <Field label="Margen seguridad">{(id) => <NumberInput id={id} value={safety} suffix="mm" onChange={(e) => setSafety(Number(e.target.value))} />}</Field>
            </div>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Documento con sangrado</span><Copyable value={`${totalW} × ${totalH} mm`} display={`${totalW} × ${totalH} mm`} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Caja de seguridad</span><Copyable value={`${safeW} × ${safeH} mm`} display={`${safeW} × ${safeH} mm`} /></li>
            </ul>
          </Panel>
          <Panel title="Esquema" bodyClass="p-6">
            <div className="mx-auto grid place-items-center rounded-sm p-[6%]" style={{ width: 'min(100%, 280px)', aspectRatio: `${totalW}/${totalH}`, outline: '1px dashed var(--error)', backgroundColor: 'color-mix(in oklch, var(--error) 9%, var(--bg))' }}>
              <div className="grid h-full w-full place-items-center border border-line-strong p-[6%]">
                <div className="grid h-full w-full place-items-center text-2xs text-ink-faint" style={{ outline: '1px dashed var(--accent-ink)' }}>
                  seguridad
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-center gap-4 text-2xs text-ink-faint">
              <span>— — corte/sangrado</span>
              <span style={{ color: 'var(--accent-ink)' }}>— — seguridad</span>
            </div>
          </Panel>
        </>
      }
    />
  )
}
