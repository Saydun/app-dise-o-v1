import { useEffect, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob, formatBytes } from '../../lib/image.js'

export default function ImageCompress() {
  const [src, setSrc] = useState(null)
  const [quality, setQuality] = useState(0.7)
  const [out, setOut] = useState(null)

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  useEffect(() => {
    if (!src) return
    let active = true
    const canvas = drawToCanvas(src.img, src.img.naturalWidth, src.img.naturalHeight)
    canvasToBlob(canvas, 'image/webp', quality).then((blob) => active && setOut(blob))
    return () => {
      active = false
    }
  }, [src, quality])

  if (!src) return <ImageDropzone onFile={load} />

  const ratio = out ? Math.round((1 - out.size / src.size) * 100) : 0

  return (
    <ToolColumns
      controls={
        <Panel title="Compresión (WebP)">
          <div className="flex flex-col gap-4">
            <Field label="Calidad">{(id) => <Slider id={id} value={quality} min={0.1} max={1} step={0.05} onChange={setQuality} />}</Field>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={() => downloadBlob(out, 'comprimida.webp')} disabled={!out}><Download size={15} strokeWidth={2} />Descargar</Button>
              <Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Original</span><span className="value text-sm text-ink">{formatBytes(src.size)}</span></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Comprimida</span><span className="value text-sm text-ink">{out ? formatBytes(out.size) : '…'}</span></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Ahorro</span><span className="value text-sm font-semibold text-accent-ink">{ratio > 0 ? `−${ratio}%` : '—'}</span></li>
            </ul>
          </Panel>
          <Panel title="Previsualización" bodyClass="grid place-items-center p-4">
            <img src={src.url} alt="" className="max-h-72 rounded-md border border-line object-contain checkerboard" />
          </Panel>
        </>
      }
    />
  )
}
