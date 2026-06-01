import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askText } from '../../lib/ai.js'
import { markdownToHtml } from '../../lib/markdown.js'

export default function AiAudit() {
  const [text, setText] = useState('Fondo #f7f8f5, texto #8a8f98, acento #c6f24e usado en botones y enlaces.')
  const [out, setOut] = useState('')
  const { loading, error, run } = useAi()

  async function generate() {
    const res = await run(() =>
      askText({
        system: 'Eres auditor de accesibilidad. Analiza la paleta/combinaciones que describe el usuario. Responde en español, en markdown breve: problemas de contraste (con ratios aproximados y nivel WCAG), riesgos para daltonismo, y correcciones concretas con HEX sugeridos.',
        prompt: `Audita estos colores y combinaciones:\n${text}`,
        maxTokens: 800,
      })
    )
    if (res) setOut(res)
  }

  return (
    <AiGate>
      <div className="flex flex-col gap-5">
        <Panel title="Paleta o combinaciones">
          <Field label="Describe colores y dónde se usan">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              className="w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
            />
          </Field>
          <div className="mt-3">
            <RunButton loading={loading} onClick={generate}>Auditar</RunButton>
            {error && <p className="mt-2 text-xs text-error">{error}</p>}
          </div>
        </Panel>
        {out && (
          <Panel title="Auditoría">
            <div className="prose-filo" dangerouslySetInnerHTML={{ __html: markdownToHtml(out) }} />
          </Panel>
        )}
      </div>
    </AiGate>
  )
}
