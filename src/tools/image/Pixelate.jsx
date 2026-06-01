import { useEffect, useRef, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider, Segmented } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, canvasToBlob, downloadBlob } from '../../lib/image.js'

export default function Pixelate() {
  const [src, setSrc] = useState(null)
  const [mode, setMode] = useState('pixelate')
  const [amount, setAmount] = useState(12)
  const [preview, setPreview] = useState('')
  const canvasRef = useRef(null)

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  useEffect(() => {
    if (!src) return
    const w = src.img.naturalWidth
    const h = src.img.naturalHeight
    const canvas = canvasRef.current || document.createElement('canvas')
    canvasRef.current = canvas
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, w, h)
    if (mode === 'blur') {
      ctx.filter = `blur(${amount}px)`
      ctx.drawImage(src.img, 0, 0, w, h)
      ctx.filter = 'none'
    } else {
      const scale = Math.max(1, amount)
      const sw = Math.max(1, Math.round(w / scale))
      const sh = Math.max(1, Math.round(h / scale))
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(src.img, 0, 0, sw, sh)
      ctx.drawImage(canvas, 0, 0, sw, sh, 0, 0, w, h)
      ctx.imageSmoothingEnabled = true
    }
    setPreview(canvas.toDataURL('image/png'))
  }, [src, mode, amount])

  async function download() {
    const blob = await canvasToBlob(canvasRef.current, 'image/png')
    downloadBlob(blob, `${mode}.png`)
  }

  if (!src) return <ImageDropzone onFile={load} />

  return (
    <ToolColumns
      controls={
        <Panel title="Efecto">
          <div className="flex flex-col gap-4">
            <Field label="Tipo">
              <Segmented ariaLabel="Tipo" options={[{ value: 'pixelate', label: 'Pixelado' }, { value: 'blur', label: 'Desenfoque' }]} value={mode} onChange={setMode} />
            </Field>
            <Field label={mode === 'blur' ? 'Radio' : 'Tamaño de bloque'}>
              {(id) => <Slider id={id} value={amount} min={mode === 'blur' ? 1 : 2} max={mode === 'blur' ? 40 : 60} onChange={setAmount} suffix={mode === 'blur' ? 'px' : '×'} />}
            </Field>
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
