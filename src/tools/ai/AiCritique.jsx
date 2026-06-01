import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import ImageDropzone from '../../components/ui/ImageDropzone.jsx'
import Button from '../../components/Button.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askWithImage } from '../../lib/ai.js'
import { markdownToHtml } from '../../lib/markdown.js'

export default function AiCritique() {
  const [dataUrl, setDataUrl] = useState('')
  const [text, setText] = useState('')
  const { loading, error, run } = useAi()

  function load(file) {
    if (!file?.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setDataUrl(reader.result)
      setText('')
    }
    reader.readAsDataURL(file)
  }

  async function generate() {
    const res = await run(() =>
      askWithImage({
        system: 'Eres director de diseño. Da una crítica constructiva en español, en markdown, con secciones cortas: Jerarquía, Color, Tipografía, Espaciado y 3 mejoras priorizadas. Concreto, sin relleno.',
        prompt: 'Critica esta composición de diseño.',
        dataUrl,
        maxTokens: 900,
      })
    )
    if (res) setText(res)
  }

  return (
    <AiGate>
      {!dataUrl ? (
        <ImageDropzone onFile={load} hint="La imagen se envía a la API de Claude para analizarla." />
      ) : (
        <div className="flex flex-col gap-5">
          <Panel title="Composición" actions={<div className="flex gap-2"><RunButton loading={loading} onClick={generate}>Criticar</RunButton><Button size="md" variant="secondary" onClick={() => setDataUrl('')}><RotateCcw size={15} strokeWidth={2} />Otra</Button></div>} bodyClass="grid place-items-center p-4">
            <img src={dataUrl} alt="" className="max-h-72 rounded-md border border-line object-contain" />
            {error && <p className="mt-2 text-xs text-error">{error}</p>}
          </Panel>
          {text && (
            <Panel title="Crítica">
              <div className="prose-filo" dangerouslySetInnerHTML={{ __html: markdownToHtml(text) }} />
            </Panel>
          )}
        </div>
      )}
    </AiGate>
  )
}
