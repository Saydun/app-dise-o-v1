import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import { Segmented, TextInput } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'

const FORMATS = [
  { value: 'css', label: 'CSS' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'json', label: 'JSON' },
  { value: 'figma', label: 'Figma' },
]

function slug(s) {
  return (s || 'color').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'color'
}

function build(tokens, format) {
  const t = tokens.map((x) => ({ name: slug(x.name), hex: x.hex }))
  if (format === 'css') return `:root {\n${t.map((x) => `  --color-${x.name}: ${x.hex};`).join('\n')}\n}`
  if (format === 'tailwind') return `colors: {\n${t.map((x) => `  '${x.name}': '${x.hex}',`).join('\n')}\n}`
  if (format === 'json') return JSON.stringify(t.reduce((a, x) => ({ ...a, [x.name]: x.hex }), {}), null, 2)
  return JSON.stringify(
    { color: t.reduce((a, x) => ({ ...a, [x.name]: { value: x.hex, type: 'color' } }), {}) },
    null,
    2
  )
}

export default function BrandNamer() {
  const [tokens, setTokens] = useState([
    { name: 'primary', hex: '#c6f24e' },
    { name: 'ink', hex: '#1b1e16' },
    { name: 'surface', hex: '#f4f6ef' },
  ])
  const [format, setFormat] = useState('css')

  const set = (i, patch) => setTokens((t) => t.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const add = () => setTokens((t) => [...t, { name: `color-${t.length + 1}`, hex: '#888888' }])
  const remove = (i) => setTokens((t) => t.filter((_, j) => j !== i))

  return (
    <ToolColumns
      controls={
        <Panel title="Tokens de marca" desc="Nombra cada color con su rol semántico.">
          <div className="flex flex-col gap-3">
            {tokens.map((tk, i) => (
              <div key={i} className="flex items-center gap-2">
                <TextInput value={tk.name} onChange={(e) => set(i, { name: e.target.value })} mono className="w-28 shrink-0" />
                <ColorInput value={tk.hex} onChange={(hex) => set(i, { hex })} className="flex-1" />
                <button type="button" onClick={() => remove(i)} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar">
                  <Trash2 size={16} strokeWidth={1.85} />
                </button>
              </div>
            ))}
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={add}><Plus size={15} strokeWidth={2} />Añadir</Button>
              <SaveButton size="sm" type="token" name="Tokens de marca" data={{ tokens }} />
            </div>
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
