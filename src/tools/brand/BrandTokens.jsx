import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import { Segmented, TextInput } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'

const FORMATS = [
  { value: 'dtcg', label: 'W3C (DTCG)' },
  { value: 'style-dictionary', label: 'Style Dictionary' },
  { value: 'css', label: 'CSS' },
]

function slug(s) {
  return (s || 'color').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'color'
}

function build(tokens, format) {
  const t = tokens.map((x) => ({ name: slug(x.name), hex: x.hex }))
  if (format === 'css') return `:root {\n${t.map((x) => `  --color-${x.name}: ${x.hex};`).join('\n')}\n}`
  if (format === 'dtcg') {
    return JSON.stringify({ color: t.reduce((a, x) => ({ ...a, [x.name]: { $type: 'color', $value: x.hex } }), {}) }, null, 2)
  }
  return JSON.stringify({ color: t.reduce((a, x) => ({ ...a, [x.name]: { value: x.hex } }), {}) }, null, 2)
}

export default function BrandTokens() {
  const [tokens, setTokens] = useState([
    { name: 'primary', hex: '#c6f24e' },
    { name: 'ink', hex: '#1b1e16' },
    { name: 'surface', hex: '#f4f6ef' },
  ])
  const [format, setFormat] = useState('dtcg')
  const set = (i, patch) => setTokens((t) => t.map((x, j) => (j === i ? { ...x, ...patch } : x)))

  return (
    <ToolColumns
      controls={
        <Panel title="Tokens" desc="Exporta en formatos estándar de design tokens.">
          <div className="flex flex-col gap-3">
            {tokens.map((tk, i) => (
              <div key={i} className="flex items-center gap-2">
                <TextInput value={tk.name} onChange={(e) => set(i, { name: e.target.value })} mono className="w-28 shrink-0" />
                <ColorInput value={tk.hex} onChange={(hex) => set(i, { hex })} className="flex-1" />
                <button type="button" onClick={() => setTokens((t) => t.filter((_, j) => j !== i))} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar"><Trash2 size={16} strokeWidth={1.85} /></button>
              </div>
            ))}
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setTokens((t) => [...t, { name: `color-${t.length + 1}`, hex: '#888888' }])}><Plus size={15} strokeWidth={2} />Añadir</Button>
          </div>
        </Panel>
      }
      result={
        <Panel title="Exportar" actions={<Segmented size="sm" ariaLabel="Formato" options={FORMATS} value={format} onChange={setFormat} />}>
          <CodeBlock label={format} code={build(tokens, format)} />
        </Panel>
      }
    />
  )
}
