import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import CopyButton from '../../components/ui/CopyButton.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askWithImage } from '../../lib/ai.js'

export default function AiAltText() {
  const [dataUrl, setDataUrl] = useState('')
  const [alt, setAlt] = useState('')
  const { loading, error, run } = useAi()

  function load(file) {
    if (!file?.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setDataUrl(reader.result)
      setAlt('')
    }
    reader.readAsDataURL(file)
  }

  async function generate() {
    const res = await run(() =>
      askWithImage({
        system: 'Eres experto en accesibilidad. Escribe un texto alternativo en español, conciso (máx. 125 caracteres), describiendo lo esencial de la imagen. Responde solo con el texto alt, sin comillas ni prefijos.',
        prompt: 'Genera el texto alternativo de esta imagen.',
        dataUrl,
        maxTokens: 200,
      })
    )
    if (res) setAlt(res)
  }

  return (
    <AiGate>
      {!dataUrl ? (
        <ImageDropzone onFile={load} hint="La imagen se envía a la API de Claude para describirla." />
      ) : (
        <ToolColumns
          controls={
            <Panel title="Imagen" bodyClass="grid place-items-center p-4">
              <img src={dataUrl} alt="" className="max-h-56 rounded-md border border-line object-contain" />
              <div className="mt-3 flex gap-2">
                <RunButton loading={loading} onClick={generate}>Generar alt</RunButton>
                <Button size="md" variant="secondary" onClick={() => setDataUrl('')}><RotateCcw size={15} strokeWidth={2} />Otra</Button>
              </div>
              {error && <p className="mt-2 text-xs text-error">{error}</p>}
            </Panel>
          }
          result={
            alt && (
              <Panel title="Texto alternativo" actions={<CopyButton size="sm" value={alt} />}>
                <p className="text-sm text-ink">{alt}</p>
                <p className="mt-2 text-xs text-ink-faint">{alt.length} caracteres</p>
              </Panel>
            )
          }
        />
      )}
    </AiGate>
  )
}
