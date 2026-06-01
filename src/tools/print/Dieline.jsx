import { useState } from 'react'
import { Download } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import { downloadBlob } from '../../lib/image.js'

export default function Dieline() {
  const [w, setW] = useState(85)
  const [h, setH] = useState(55)
  const [bleed, setBleed] = useState(3)
  const [safety, setSafety] = useState(3)

  const totalW = w + bleed * 2
  const totalH = h + bleed * 2
  // SVG in mm units (1 user unit = 1 mm).
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}mm" height="${totalH}mm" viewBox="0 0 ${totalW} ${totalH}">
  <rect x="0" y="0" width="${totalW}" height="${totalH}" fill="none" stroke="#e4002b" stroke-width="0.3" stroke-dasharray="2 1"/>
  <rect x="${bleed}" y="${bleed}" width="${w}" height="${h}" fill="none" stroke="#000000" stroke-width="0.3"/>
  <rect x="${bleed + safety}" y="${bleed + safety}" width="${w - safety * 2}" height="${h - safety * 2}" fill="none" stroke="#0085ca" stroke-width="0.3" stroke-dasharray="2 1"/>
</svg>`

  function download() {
    downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `dieline-${w}x${h}.svg`)
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Dieline / troquel">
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
              <Field label="Seguridad">{(id) => <NumberInput id={id} value={safety} suffix="mm" onChange={(e) => setSafety(Number(e.target.value))} />}</Field>
            </div>
            <Button size="sm" variant="primary" className="self-start" onClick={download}><Download size={15} strokeWidth={2} />Descargar SVG</Button>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid place-items-center p-6">
            <svg viewBox={`0 0 ${totalW} ${totalH}`} className="max-h-64 w-auto" style={{ width: 'min(100%, 360px)' }}>
              <rect x="0" y="0" width={totalW} height={totalH} fill="none" stroke="#e4002b" strokeWidth="0.3" strokeDasharray="2 1" />
              <rect x={bleed} y={bleed} width={w} height={h} fill="none" stroke="var(--ink)" strokeWidth="0.3" />
              <rect x={bleed + safety} y={bleed + safety} width={w - safety * 2} height={h - safety * 2} fill="none" stroke="#0085ca" strokeWidth="0.3" strokeDasharray="2 1" />
            </svg>
            <div className="mt-3 flex gap-3 text-2xs text-ink-faint">
              <span style={{ color: '#e4002b' }}>— sangrado</span>
              <span>— corte</span>
              <span style={{ color: '#0085ca' }}>— seguridad</span>
            </div>
          </Panel>
          <CodeBlock label="SVG" code={svg} />
        </>
      }
    />
  )
}
