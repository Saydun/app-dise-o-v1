import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askText, extractJson } from '../../lib/ai.js'

export default function AiNaming() {
  const [brief, setBrief] = useState('App de finanzas personales para autónomos')
  const [items, setItems] = useState([])
  const { loading, error, run } = useAi()

  async function generate() {
    const res = await run(() =>
      askText({
        system: 'Eres experto en naming de marca. Devuelve SOLO JSON: array de 8 objetos {"name":"...","tagline":"..."} en español. Sin markdown.',
        prompt: `Genera nombres de marca y un tagline corto para: "${brief}".`,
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
          <Panel title="Brief">
            <div className="flex flex-col gap-4">
              <Field label="Describe el producto">{(id) => <TextInput id={id} value={brief} onChange={(e) => setBrief(e.target.value)} />}</Field>
              <RunButton loading={loading} onClick={generate}>Generar nombres</RunButton>
              {error && <p className="text-xs text-error">{error}</p>}
            </div>
          </Panel>
        }
        result={
          items.length > 0 && (
            <Panel title="Ideas" bodyClass="p-0">
              <ul className="divide-y divide-line">
                {items.map((it, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{it.name}</p>
                      <p className="truncate text-xs text-ink-faint">{it.tagline}</p>
                    </div>
                    <Copyable value={it.name} mono={false} />
                  </li>
                ))}
              </ul>
            </Panel>
          )
        }
      />
    </AiGate>
  )
}
