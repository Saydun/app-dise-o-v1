import { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, TextInput } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { parse, fmt, readableInk } from '../../lib/color.js'
import { canvasToBlob, downloadBlob } from '../../lib/image.js'

export default function Placeholder() {
  const [w, setW] = useState(1200)
  const [h, setH] = useState(630)
  const [bg, setBg] = useState('#eceef0')
  const [label, setLabel] = useState('')
  const canvasRef = useRef(null)
  const [preview, setPreview] = useState('')

  const text = label || `${w} × ${h}`
  const fg = parse(bg) ? readableInk(parse(bg)) : '#000'

  useEffect(() => {
    const canvas = canvasRef.current || document.createElement('canvas')
    canvasRef.current = canvas
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = parse(bg) ? fmt.hex(parse(bg)) : '#eceef0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `${Math.round(Math.min(w, h) / 8)}px Inter, system-ui, sans-serif`
    ctx.fillText(text, w / 2, h / 2)
    setPreview(canvas.toDataURL('image/png'))
  }, [w, h, bg, text, fg])

  async function download() {
    const blob = await canvasToBlob(canvasRef.current, 'image/png')
    downloadBlob(blob, `placeholder-${w}x${h}.png`)
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Placeholder">
          <div className="flex flex-col gap-4">
            <Field label="Dimensiones">
              <div className="flex items-center gap-2">
                <NumberInput value={w} suffix="px" onChange={(e) => setW(Number(e.target.value))} />
                <span className="text-ink-faint">×</span>
                <NumberInput value={h} suffix="px" onChange={(e) => setH(Number(e.target.value))} />
              </div>
            </Field>
            <Field label="Color de fondo">{(id) => <ColorInput id={id} value={bg} onChange={setBg} />}</Field>
            <Field label="Etiqueta" hint="Vacío = muestra las dimensiones.">{(id) => <TextInput id={id} value={label} onChange={(e) => setLabel(e.target.value)} placeholder={`${w} × ${h}`} />}</Field>
            <Button size="sm" variant="primary" className="self-start" onClick={download}><Download size={15} strokeWidth={2} />Descargar PNG</Button>
          </div>
        </Panel>
      }
      result={
        <Panel title="Previsualización" bodyClass="grid place-items-center p-4">
          {preview && <img src={preview} alt="Placeholder" className="max-h-80 rounded-md border border-line object-contain" />}
        </Panel>
      }
    />
  )
}
