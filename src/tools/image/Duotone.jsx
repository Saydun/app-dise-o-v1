import { useEffect, useRef, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, canvasToBlob, downloadBlob } from '../../lib/image.js'
import { rgb255 } from '../../lib/color.js'

export default function Duotone() {
  const [src, setSrc] = useState(null)
  const [shadow, setShadow] = useState('#1b1e16')
  const [highlight, setHighlight] = useState('#c6f24e')
  const [preview, setPreview] = useState('')
  const canvasRef = useRef(null)

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  useEffect(() => {
    if (!src) return
    const max = 1400
    const scale = Math.min(1, max / Math.max(src.img.naturalWidth, src.img.naturalHeight))
    const w = Math.round(src.img.naturalWidth * scale)
    const h = Math.round(src.img.naturalHeight * scale)
    const canvas = canvasRef.current || document.createElement('canvas')
    canvasRef.current = canvas
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(src.img, 0, 0, w, h)
    const data = ctx.getImageData(0, 0, w, h)
    const [sr, sg, sb] = rgb255(shadow)
    const [hr, hg, hb] = rgb255(highlight)
    const px = data.data
    for (let i = 0; i < px.length; i += 4) {
      const y = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255
      px[i] = sr + (hr - sr) * y
      px[i + 1] = sg + (hg - sg) * y
      px[i + 2] = sb + (hb - sb) * y
    }
    ctx.putImageData(data, 0, 0)
    setPreview(canvas.toDataURL('image/png'))
  }, [src, shadow, highlight])

  async function download() {
    const blob = await canvasToBlob(canvasRef.current, 'image/png')
    downloadBlob(blob, 'duotono.png')
  }

  if (!src) return <ImageDropzone onFile={load} />

  return (
    <ToolColumns
      controls={
        <Panel title="Duotono">
          <div className="flex flex-col gap-4">
            <Field label="Sombras">{(id) => <ColorInput id={id} value={shadow} onChange={setShadow} />}</Field>
            <Field label="Luces">{(id) => <ColorInput id={id} value={highlight} onChange={setHighlight} />}</Field>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={download}><Download size={15} strokeWidth={2} />Descargar</Button>
              <Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Previsualización" bodyClass="grid place-items-center p-4">
          {preview && <img src={preview} alt="" className="max-h-80 rounded-md border border-line object-contain" />}
        </Panel>
      }
    />
  )
}
