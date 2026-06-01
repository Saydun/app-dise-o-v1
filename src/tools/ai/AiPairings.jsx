import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askText, extractJson } from '../../lib/ai.js'

export default function AiPairings() {
  const [brief, setBrief] = useState('Marca editorial, elegante pero moderna')
  const [items, setItems] = useState([])
  const { loading, error, run } = useAi()

  async function generate() {
    const res = await run(() =>
      askText({
        system: 'Eres tipógrafo. Devuelve SOLO JSON: array de 5 objetos {"display":"Fuente titular","body":"Fuente cuerpo","why":"por qué encaja (1 frase, español)"}. Usa fuentes reales de Google Fonts. Sin markdown.',
        prompt: `Sugiere pares tipográficos para: "${brief}".`,
        maxTokens: 700,
      })
    )
    if (res) {
      const json = extractJson(res)
      if (Array.isArray(json)) setItems(json)
    }
  }

  return (
    <AiGate>
      <ToolColumns
        controls={
          <Panel title="Brief de marca">
            <div className="flex flex-col gap-4">
              <Field label="Describe el carácter">{(id) => <TextInput id={id} value={brief} onChange={(e) => setBrief(e.target.value)} />}</Field>
              <RunButton loading={loading} onClick={generate}>Sugerir pares</RunButton>
              {error && <p className="text-xs text-error">{error}</p>}
            </div>
          </Panel>
        }
        result={
          items.length > 0 && (
            <div className="flex flex-col gap-3">
              {items.map((it, i) => (
                <Panel key={i} bodyClass="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-ink"><span className="font-semibold">{it.display}</span> <span className="text-ink-faint">+</span> {it.body}</p>
                      <p className="mt-1 text-xs text-ink-faint">{it.why}</p>
                    </div>
                    <Copyable value={`${it.display} + ${it.body}`} mono={false} />
                  </div>
                </Panel>
              ))}
            </div>
          )
        }
      />
    </AiGate>
  )
}
