import { useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob, centerCropRect } from '../../lib/image.js'

const RATIOS = [
  { value: '1:1', w: 1, h: 1 },
  { value: '4:5', w: 4, h: 5 },
  { value: '16:9', w: 16, h: 9 },
  { value: '9:16', w: 9, h: 16 },
  { value: '3:2', w: 3, h: 2 },
  { value: '2:3', w: 2, h: 3 },
]

export default function CropRatio() {
  const [src, setSrc] = useState(null)
  const [ratio, setRatio] = useState('1:1')

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  const r = RATIOS.find((x) => x.value === ratio)
  const rect = src ? centerCropRect(src.img.naturalWidth, src.img.naturalHeight, r.w, r.h) : null

  async function download() {
    const canvas = drawToCanvas(src.img, rect.sw, rect.sh, rect.sx, rect.sy, rect.sw, rect.sh)
    const mime = src.type === 'image/jpeg' ? 'image/jpeg' : 'image/png'
    const blob = await canvasToBlob(canvas, mime, 0.92)
    downloadBlob(blob, `recorte-${ratio.replace(':', 'x')}.${mime === 'image/jpeg' ? 'jpg' : 'png'}`)
  }

  if (!src) return <ImageDropzone onFile={load} />

  return (
    <ToolColumns
      controls={
        <Panel title="Recorte a proporción" desc="Recorte centrado.">
          <div className="flex flex-col gap-4">
            <Field label="Proporción">
              <Segmented ariaLabel="Proporción" size="sm" options={RATIOS.map((x) => ({ value: x.value, label: x.value }))} value={ratio} onChange={setRatio} />
            </Field>
            <p className="text-xs text-ink-faint">Resultado: {Math.round(rect.sw)} × {Math.round(rect.sh)} px</p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={download}><Download size={15} strokeWidth={2} />Descargar</Button>
              <Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Previsualización" bodyClass="grid place-items-center p-4">
          <div className="relative max-h-80 overflow-hidden" style={{ aspectRatio: `${r.w}/${r.h}`, width: 'min(100%, 320px)' }}>
            <img
              src={src.url}
              alt=""
              className="absolute inset-0 size-full rounded-md border border-line object-cover"
            />
          </div>
        </Panel>
      }
    />
  )
}
