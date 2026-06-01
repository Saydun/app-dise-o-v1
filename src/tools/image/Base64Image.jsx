import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import CopyButton from '../../components/ui/CopyButton.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { formatBytes } from '../../lib/image.js'

export default function Base64Image() {
  const [data, setData] = useState(null)

  function load(file) {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => setData({ url: reader.result, size: file.size, name: file.name })
    reader.readAsDataURL(file)
  }

  if (!data) return <ImageDropzone onFile={load} />

  const preview = data.url.length > 240 ? data.url.slice(0, 240) + '…' : data.url
  const cssUsage = `background-image: url('${data.url.slice(0, 60)}…');`

  return (
    <ToolColumns
      controls={
        <Panel title="Imagen" bodyClass="grid place-items-center p-4">
          <img src={data.url} alt="" className="max-h-56 rounded-md border border-line object-contain checkerboard" />
          <div className="mt-3 flex flex-col items-center gap-2">
            <p className="text-xs text-ink-faint">{formatBytes(data.size)} · Base64 ≈ {formatBytes(Math.round(data.url.length * 0.75))}</p>
            <div className="flex gap-2">
              <CopyButton size="sm" value={data.url} label="Copiar Data URL" />
              <Button size="sm" variant="secondary" onClick={() => setData(null)}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
            </div>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Data URL (recortada)">
            <p className="value max-h-40 overflow-auto break-all text-xs text-ink-soft">{preview}</p>
          </Panel>
          <CodeBlock label="Uso en CSS" code={cssUsage} />
        </>
      }
    />
  )
}
