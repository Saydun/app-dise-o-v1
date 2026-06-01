import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'

export default function UtmBuilder() {
  const [url, setUrl] = useState('https://ejemplo.com')
  const [p, setP] = useState({ source: 'instagram', medium: 'social', campaign: 'verano', term: '', content: '' })
  const set = (k, v) => setP((prev) => ({ ...prev, [k]: v }))

  let built = url
  try {
    const u = new URL(url)
    const map = { utm_source: p.source, utm_medium: p.medium, utm_campaign: p.campaign, utm_term: p.term, utm_content: p.content }
    for (const [k, v] of Object.entries(map)) if (v) u.searchParams.set(k, v)
    built = u.toString()
  } catch {
    built = '(URL no válida)'
  }

  const fields = [
    { k: 'source', label: 'Source', hint: 'utm_source · de dónde viene (instagram, newsletter)' },
    { k: 'medium', label: 'Medium', hint: 'utm_medium · tipo de tráfico (social, cpc, email)' },
    { k: 'campaign', label: 'Campaign', hint: 'utm_campaign · nombre de la campaña' },
    { k: 'term', label: 'Term', hint: 'utm_term · palabra clave (opcional)' },
    { k: 'content', label: 'Content', hint: 'utm_content · variante del anuncio (opcional)' },
  ]

  return (
    <ToolColumns
      controls={
        <Panel title="Parámetros UTM">
          <div className="flex flex-col gap-4">
            <Field label="URL base">{(id) => <TextInput id={id} value={url} onChange={(e) => setUrl(e.target.value)} mono />}</Field>
            {fields.map((f) => (
              <Field key={f.k} label={f.label} hint={f.hint}>
                {(id) => <TextInput id={id} value={p[f.k]} onChange={(e) => set(f.k, e.target.value)} mono />}
              </Field>
            ))}
          </div>
        </Panel>
      }
      result={
        <Panel title="URL de campaña" actions={<SaveButton size="sm" type="snippet" name="URL UTM" data={{ css: built }} />}>
          <CodeBlock label="URL" code={built} />
        </Panel>
      }
    />
  )
}
