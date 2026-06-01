import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import AiGate from '../../components/ui/AiGate.jsx'
import RunButton from '../../components/ui/RunButton.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { useAi } from '../../hooks/useAi.js'
import { askText, extractJson } from '../../lib/ai.js'
import { parse, readableInk } from '../../lib/color.js'
import { useClipboard } from '../../hooks/useClipboard.js'
import { Copy, Check } from 'lucide-react'

function Swatch({ hex, name }) {
  const { copied, copy } = useClipboard()
  return (
    <button type="button" onClick={() => copy(hex)} className="group flex flex-col overflow-hidden rounded-md border border-line" title="Copiar">
      <span className="flex h-20 items-end justify-between p-2" style={{ backgroundColor: hex, color: readableInk(parse(hex) || parse('#888')) }}>
        <span className="value text-2xs uppercase">{hex}</span>
        {copied ? <Check size={13} strokeWidth={2.5} /> : <Copy size={13} strokeWidth={2} className="opacity-0 group-hover:opacity-70" />}
      </span>
      <span className="bg-bg px-2 py-1 text-left text-2xs text-ink-soft">{name}</span>
    </button>
  )
}

export default function AiPalette() {
  const [idea, setIdea] = useState('Otoñal y elegante, para una marca de café de especialidad')
  const [palette, setPalette] = useState([])
  const { loading, error, run } = useAi()

  async function generate() {
    const res = await run(() =>
      askText({
        system: 'Eres un director de arte. Devuelve SOLO JSON válido: un array de exactamente 5 objetos {"hex":"#rrggbb","name":"nombre corto en español"}. Sin texto adicional, sin markdown.',
        prompt: `Crea una paleta de 5 colores para esta idea: "${idea}".`,
        maxTokens: 500,
      })
    )
    if (res) {
      const json = extractJson(res)
      if (Array.isArray(json)) setPalette(json.filter((c) => parse(c.hex)))
    }
  }

  return (
    <AiGate>
      <ToolColumns
        controls={
          <Panel title="Idea">
            <div className="flex flex-col gap-4">
              <Field label="Describe la paleta">{(id) => <TextInput id={id} value={idea} onChange={(e) => setIdea(e.target.value)} />}</Field>
              <RunButton loading={loading} onClick={generate}>Generar paleta</RunButton>
              {error && <p className="text-xs text-error">{error}</p>}
            </div>
          </Panel>
        }
        result={
          palette.length > 0 && (
            <Panel title="Paleta" actions={<SaveButton size="sm" type="palette" name={idea.slice(0, 40)} data={palette.map((c) => c.hex)} />} bodyClass="p-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {palette.map((c, i) => (
                  <Swatch key={i} hex={c.hex} name={c.name} />
                ))}
              </div>
            </Panel>
          )
        }
      />
    </AiGate>
  )
}
