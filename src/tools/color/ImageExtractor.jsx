import { useRef, useState } from 'react'
import { Upload, ImageIcon, RotateCcw } from 'lucide-react'
import { extractPalette, imageToData } from '../../lib/quantize.js'
import { parse, readableInk } from '../../lib/color.js'
import { Panel } from '../../components/ui/Panel.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import Field from '../../components/ui/Field.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'
import { useClipboard } from '../../hooks/useClipboard.js'
import { Copy, Check } from 'lucide-react'
import { cn } from '../../lib/cn.js'

function Swatch({ hex, weight }) {
  const { copied, copy } = useClipboard()
  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      title="Copiar"
      className="group flex flex-col overflow-hidden rounded-md border border-line"
    >
      <span className="flex h-16 items-end justify-between p-2" style={{ backgroundColor: hex, color: readableInk(parse(hex)) }}>
        <span className="value text-xs font-medium uppercase">{hex}</span>
        {copied ? <Check size={14} strokeWidth={2.5} /> : <Copy size={14} strokeWidth={2} className="opacity-0 transition-opacity group-hover:opacity-70" />}
      </span>
      <span className="bg-bg px-2 py-1 text-left text-2xs text-ink-faint">{Math.round(weight * 100)}%</span>
    </button>
  )
}

export default function ImageExtractor() {
  const [src, setSrc] = useState(null)
  const [count, setCount] = useState(6)
  const [palette, setPalette] = useState([])
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  function run(img, n) {
    const data = imageToData(img)
    setPalette(extractPalette(data, n))
  }

  function loadFile(file) {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setSrc(url)
      run(img, count)
    }
    img.src = url
  }

  function recount(n) {
    setCount(n)
    if (src) {
      const img = new Image()
      img.onload = () => run(img, n)
      img.src = src
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {!src ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            loadFile(e.dataTransfer.files?.[0])
          }}
          className={cn(
            'flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-16 text-center transition-colors',
            dragging ? 'border-accent-ink bg-accent-wash' : 'border-line bg-surface hover:border-line-strong'
          )}
        >
          <span className="grid size-12 place-items-center rounded-full bg-accent-wash text-accent-ink">
            <Upload size={22} strokeWidth={1.85} />
          </span>
          <span className="text-sm font-medium text-ink">Arrastra una imagen o haz clic para subir</span>
          <span className="text-xs text-ink-faint">El procesado es local, la imagen no sale de tu equipo.</span>
        </button>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-lg border border-line bg-surface">
              <img src={src} alt="Imagen subida" className="max-h-64 w-full object-contain" />
            </div>
            <Field label="Número de colores">
              {(id) => <Slider id={id} value={count} min={3} max={10} onChange={recount} />}
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => inputRef.current?.click()}>
                <RotateCcw size={15} strokeWidth={2} />
                Otra imagen
              </Button>
              {palette.length > 0 && (
                <SaveButton size="sm" type="palette" name="Paleta de imagen" data={palette.map((p) => p.hex)} />
              )}
            </div>
          </div>

          <Panel title="Paleta dominante" bodyClass="p-3">
            {palette.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {palette.map((p, i) => (
                  <Swatch key={`${p.hex}-${i}`} hex={p.hex} weight={p.weight} />
                ))}
              </div>
            ) : (
              <p className="flex items-center gap-2 px-2 py-6 text-sm text-ink-faint">
                <ImageIcon size={16} /> Procesando…
              </p>
            )}
          </Panel>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => loadFile(e.target.files?.[0])}
      />
    </div>
  )
}
