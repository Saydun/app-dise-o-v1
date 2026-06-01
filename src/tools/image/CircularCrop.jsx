import { useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, canvasToBlob, downloadBlob, centerCropRect } from '../../lib/image.js'

export default function CircularCrop() {
  const [src, setSrc] = useState(null)

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  async function download() {
    const size = Math.min(src.img.naturalWidth, src.img.naturalHeight)
    const { sx, sy, sw, sh } = centerCropRect(src.img.naturalWidth, src.img.naturalHeight, 1, 1)
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(src.img, sx, sy, sw, sh, 0, 0, size, size)
    const blob = await canvasToBlob(canvas, 'image/png')
    downloadBlob(blob, 'avatar.png')
  }

  if (!src) return <ImageDropzone onFile={load} />

  return (
    <ToolColumns
      controls={
        <Panel title="Recorte circular" desc="Para avatares y fotos de perfil. Salida PNG con transparencia.">
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="primary" onClick={download}><Download size={15} strokeWidth={2} />Descargar PNG</Button>
            <Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
          </div>
        </Panel>
      }
      result={
        <Panel title="Previsualización" bodyClass="grid place-items-center p-6">
          <div className="size-48 overflow-hidden rounded-full border border-line checkerboard">
            <img src={src.url} alt="" className="size-full object-cover" />
          </div>
        </Panel>
      }
    />
  )
}
