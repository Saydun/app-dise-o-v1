import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, TextInput } from '../../components/ui/inputs.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askText } from '../../lib/ai.js'

const KINDS = [
  { value: 'titular', label: 'Titulares' },
  { value: 'claim', label: 'Claims' },
  { value: 'descripcion', label: 'Descripción' },
]

export default function AiCopy() {
  const [brief, setBrief] = useState('Plataforma de reservas para restaurantes')
  const [tone, setTone] = useState('cercano y claro')
  const [kind, setKind] = useState('titular')
  const [out, setOut] = useState('')
  const { loading, error, run } = useAi()

  async function generate() {
    const labels = { titular: '6 titulares', claim: '6 claims cortos', descripcion: '3 descripciones de 1-2 frases' }
    const res = await run(() =>
      askText({
        system: 'Eres copywriter. Responde en español, sin emojis, sin markdown, una opción por línea, sin numeración. Nada de buzzwords vacíos.',
        prompt: `Producto: "${brief}". Tono: ${tone}. Escribe ${labels[kind]}.`,
        maxTokens: 600,
      })
    )
    if (res) setOut(res)
  }

  return (
    <AiGate>
      <ToolColumns
        controls={
          <Panel title="Brief">
            <div className="flex flex-col gap-4">
              <Field label="Producto o idea">{(id) => <TextInput id={id} value={brief} onChange={(e) => setBrief(e.target.value)} />}</Field>
              <Field label="Tono">{(id) => <TextInput id={id} value={tone} onChange={(e) => setTone(e.target.value)} />}</Field>
              <Field label="Tipo"><Segmented ariaLabel="Tipo" size="sm" options={KINDS} value={kind} onChange={setKind} /></Field>
              <RunButton loading={loading} onClick={generate}>Generar copy</RunButton>
              {error && <p className="text-xs text-error">{error}</p>}
            </div>
          </Panel>
        }
        result={
          out && (
            <Panel title="Propuestas">
              <ul className="flex flex-col gap-2">
                {out.split('\n').filter((l) => l.trim()).map((line, i) => (
                  <li key={i} className="rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink">{line.replace(/^[-•\d.]+\s*/, '')}</li>
                ))}
              </ul>
            </Panel>
          )
        }
      />
    </AiGate>
  )
}
