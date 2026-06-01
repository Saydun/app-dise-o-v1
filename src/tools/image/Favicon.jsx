import { useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { loadImageFromFile, drawToCanvas, canvasToBlob, downloadBlob, centerCropRect } from '../../lib/image.js'

const SIZES = [16, 32, 48, 180, 192, 512]

const SNIPPET = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />`

const MANIFEST = `{
  "icons": [
    { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
  ]
}`

export default function Favicon() {
  const [src, setSrc] = useState(null)

  async function load(file) {
    setSrc(await loadImageFromFile(file))
  }

  async function downloadSize(size) {
    const { sx, sy, sw, sh } = centerCropRect(src.img.naturalWidth, src.img.naturalHeight, 1, 1)
    const canvas = drawToCanvas(src.img, size, size, sx, sy, sw, sh)
    const blob = await canvasToBlob(canvas, 'image/png')
    downloadBlob(blob, `favicon-${size}x${size}.png`)
  }

  if (!src) return <ImageDropzone onFile={load} hint="Sube un logo cuadrado para mejores resultados." />

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Tamaños" actions={<Button size="sm" variant="secondary" onClick={() => setSrc(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>}>
        <div className="flex flex-wrap items-end gap-4">
          {SIZES.map((s) => {
            const { sx, sy, sw, sh } = centerCropRect(src.img.naturalWidth, src.img.naturalHeight, 1, 1)
            void sx
            void sy
            void sw
            void sh
            return (
              <button key={s} type="button" onClick={() => downloadSize(s)} className="group flex flex-col items-center gap-1.5" title={`Descargar ${s}×${s}`}>
                <span className="overflow-hidden rounded-md border border-line checkerboard" style={{ width: Math.min(s, 72), height: Math.min(s, 72) }}>
                  <img src={src.url} alt="" className="size-full object-cover" />
                </span>
                <span className="flex items-center gap-1 text-2xs text-ink-faint group-hover:text-accent-ink">
                  <Download size={11} /> {s}px
                </span>
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-ink-faint">Haz clic en cada tamaño para descargarlo como PNG.</p>
      </Panel>
      <Panel title="Markup">
        <div className="flex flex-col gap-3">
          <CodeBlock label="HTML <head>" code={SNIPPET} />
          <CodeBlock label="site.webmanifest" code={MANIFEST} />
        </div>
      </Panel>
    </div>
  )
}
