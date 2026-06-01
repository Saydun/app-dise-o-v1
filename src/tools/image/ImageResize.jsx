import { useState } from 'react'
import { Link2, Link2Off, Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob } from '../../lib/image.js'

export default function ImageResize() {
  const [src, setSrc] = useState(null)
  const [w, setW] = useState(0)
  const [h, setH] = useState(0)
  const [linked, setLinked] = useState(true)

  async function load(file) {
    const data = await loadImageFromFile(file)
    setSrc(data)
    setW(data.img.naturalWidth)
    setH(data.img.naturalHeight)
  }

  const aspect = src ? src.img.naturalWidth / src.img.naturalHeight : 1
  const setWidth = (v) => {
    setW(v)
    if (linked) setH(Math.round(v / aspect))
  }
  const setHeight = (v) => {
    setH(v)
    if (linked) setW(Math.round(v * aspect))
  }

  async function download() {
    const canvas = drawToCanvas(src.img, w, h)
    const mime = src.type === 'image/jpeg' ? 'image/jpeg' : 'image/png'
    const blob = await canvasToBlob(canvas, mime, 0.92)
    downloadBlob(blob, `redimensionada-${w}x${h}.${mime === 'image/jpeg' ? 'jpg' : 'png'}`)
  }

  if (!src) return <ImageDropzone onFile={load} />

  return (
    <ToolColumns
      controls={
        <Panel title="Dimensiones" actions={<Button size="sm" variant="ghost" onClick={() => setLinked((l) => !l)}>{linked ? <Link2 size={15} /> : <Link2Off size={15} />}{linked ? 'Proporción' : 'Libre'}</Button>}>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Ancho">{(id) => <NumberInput id={id} value={w} suffix="px" onChange={(e) => setWidth(Number(e.target.value))} />}</Field>
              <Field label="Alto">{(id) => <NumberInput id={id} value={h} suffix="px" onChange={(e) => setHeight(Number(e.target.value))} />}</Field>
            </div>
            <p className="text-xs text-ink-faint">Original: {src.img.naturalWidth} × {src.img.naturalHeight} px</p>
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
