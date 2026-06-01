import { useState } from 'react'
import { RotateCcw, ShieldCheck } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob, formatBytes } from '../../lib/image.js'
import { readExif } from '../../lib/exif.js'

export default function ExifViewer() {
  const [src, setSrc] = useState(null)
  const [info, setInfo] = useState(null)

  async function load(file) {
    const data = await loadImageFromFile(file)
    setSrc(data)
    const buf = await file.arrayBuffer()
    setInfo(readExif(buf))
  }

  async function downloadClean() {
    // Re-encoding through a canvas drops all metadata.
    const canvas = drawToCanvas(src.img, src.img.naturalWidth, src.img.naturalHeight)
    const mime = src.type === 'image/png' ? 'image/png' : 'image/jpeg'
    const blob = await canvasToBlob(canvas, mime, 0.95)
    downloadBlob(blob, `sin-metadatos.${mime === 'image/png' ? 'png' : 'jpg'}`)
  }

  if (!src) return <ImageDropzone onFile={load} hint="Lectura local. Re-codificar elimina los metadatos." />

  const fields = info ? Object.entries(info.fields) : []

  return (
    <ToolColumns
      controls={
        <Panel title="Imagen" bodyClass="grid place-items-center p-4">
          <img src={src.url} alt="" className="max-h-56 rounded-md border border-line object-contain" />
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Button size="sm" variant="primary" onClick={downloadClean}><ShieldCheck size={15} strokeWidth={2} />Descargar sin metadatos</Button>
            <Button size="sm" variant="secondary" onClick={() => { setSrc(null); setInfo(null) }}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
          </div>
        </Panel>
      }
      result={
        <Panel title="Metadatos" bodyClass="p-0">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Dimensiones</span><span className="value text-sm text-ink">{src.img.naturalWidth} × {src.img.naturalHeight}</span></li>
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Tamaño</span><span className="value text-sm text-ink">{formatBytes(src.size)}</span></li>
            <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">EXIF</span><span className={info?.exif ? 'text-sm font-medium text-warning' : 'text-sm text-success'}>{info?.exif ? 'Contiene metadatos' : 'Sin metadatos legibles'}</span></li>
            {fields.map(([k, v]) => (
              <li key={k} className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">{k}</span><span className="value max-w-[60%] truncate text-sm text-ink">{v}</span></li>
            ))}
          </ul>
        </Panel>
      }
    />
  )
}
