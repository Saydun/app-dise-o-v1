import { useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob, formatBytes, FORMATS } from '../../lib/image.js'

export default function ImageConvert() {
  const [src, setSrc] = useState(null)
  const [format, setFormat] = useState('image/webp')
  const [quality, setQuality] = useState(0.9)
  const [error, setError] = useState('')

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  async function download() {
    setError('')
    const canvas = drawToCanvas(src.img, src.img.naturalWidth, src.img.naturalHeight)
    const fmt = FORMATS.find((f) => f.value === format)
    const blob = await canvasToBlob(canvas, format, quality)
    if (!blob || (blob.type !== format && format === 'image/avif')) {
      setError('Tu navegador no soporta exportar a AVIF. Prueba WebP.')
      return
    }
    downloadBlob(blob, `imagen.${fmt.ext}`)
  }

  if (!src) return <ImageDropzone onFile={load} />
  const lossy = format === 'image/jpeg' || format === 'image/webp' || format === 'image/avif'

  return (
    <ToolColumns
      controls={
        <Panel title="Formato de salida">
          <div className="flex flex-col gap-4">
            <Field label="Formato">
              <Segmented ariaLabel="Formato" options={FORMATS.map((f) => ({ value: f.value, label: f.label }))} value={format} onChange={setFormat} />
            </Field>
            {lossy && <Field label="Calidad">{(id) => <Slider id={id} value={quality} min={0.1} max={1} step={0.05} onChange={setQuality} />}</Field>}
            <p className="text-xs text-ink-faint">Origen: {formatBytes(src.size)} · {src.type.replace('image/', '').toUpperCase()}</p>
            {error && <p className="text-xs text-error">{error}</p>}
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={download}><Download size={15} strokeWidth={2} />Descargar</Button>
              <Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Previsualización" bodyClass="grid place-items-center p-4">
          <img src={src.url} alt="" className="max-h-80 rounded-md border border-line object-contain checkerboard" />
        </Panel>
      }
    />
  )
}
