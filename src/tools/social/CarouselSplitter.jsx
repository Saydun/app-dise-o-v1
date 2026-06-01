import { useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, canvasToBlob, downloadBlob } from '../../lib/image.js'

export default function CarouselSplitter() {
  const [src, setSrc] = useState(null)
  const [slides, setSlides] = useState(3)
  const [previews, setPreviews] = useState([])

  async function load(file) {
    const data = await loadImageFromFile(file)
    setSrc(data)
    build(data, slides)
  }

  function build(data, n) {
    const sliceW = data.img.naturalWidth / n
    const out = []
    for (let i = 0; i < n; i++) {
      const canvas = document.createElement('canvas')
      canvas.width = sliceW
      canvas.height = data.img.naturalHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(data.img, i * sliceW, 0, sliceW, data.img.naturalHeight, 0, 0, sliceW, data.img.naturalHeight)
      out.push(canvas.toDataURL('image/jpeg', 0.92))
    }
    setPreviews(out)
  }

  function recount(n) {
    setSlides(n)
    if (src) build(src, n)
  }

  async function downloadAll() {
    for (let i = 0; i < previews.length; i++) {
      const blob = await (await fetch(previews[i])).blob()
      downloadBlob(blob, `slide-${i + 1}.jpg`)
    }
  }

  if (!src) return <ImageDropzone onFile={load} hint="Sube una imagen panorámica para partirla en slides." />

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Divisor de carrusel" actions={<div className="flex gap-2"><Button size="sm" variant="primary" onClick={downloadAll}><Download size={15} strokeWidth={2} />Descargar slides</Button><Button size="sm" variant="secondary" onClick={() => { setSrc(null); setPreviews([]) }}><RotateCcw size={15} strokeWidth={2} />Otra</Button></div>}>
        <Field label="Número de slides">{(id) => <Slider id={id} value={slides} min={2} max={10} onChange={recount} />}</Field>
      </Panel>
      <Panel title="Previsualización" bodyClass="p-3">
        <div className="flex gap-1 overflow-x-auto">
          {previews.map((p, i) => (
            <div key={i} className="relative shrink-0">
              <img src={p} alt={`Slide ${i + 1}`} className="h-40 rounded-sm border border-line" />
              <span className="absolute left-1 top-1 rounded bg-black/50 px-1.5 py-0.5 text-2xs text-white">{i + 1}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
