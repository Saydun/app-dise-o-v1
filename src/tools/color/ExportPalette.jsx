import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import { parse, fmt } from '../../lib/color.js'

const FORMATS = [
  { value: 'css', label: 'CSS' },
  { value: 'scss', label: 'SCSS' },
  { value: 'json', label: 'JSON' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'svg', label: 'SVG' },
]

function build(hexes, format) {
  const named = hexes.map((h, i) => ({ key: `color-${i + 1}`, hex: h }))
  if (format === 'css') return `:root {\n${named.map((n) => `  --${n.key}: ${n.hex};`).join('\n')}\n}`
  if (format === 'scss') return named.map((n) => `$${n.key}: ${n.hex};`).join('\n')
  if (format === 'json') return JSON.stringify(named.reduce((a, n) => ({ ...a, [n.key]: n.hex }), {}), null, 2)
  if (format === 'tailwind') return `colors: {\n${named.map((n) => `  '${n.key}': '${n.hex}',`).join('\n')}\n}`
  const sw = hexes.map((h, i) => `  <rect x="${i * 64}" y="0" width="64" height="64" fill="${h}"/>`).join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${hexes.length * 64}" height="64">\n${sw}\n</svg>`
}

export default function ExportPalette() {
  const [colors, setColors] = useState(['#c6f24e', '#1b1e16', '#f4f6ef', '#e85d75'])
  const [format, setFormat] = useState('css')
  const norm = colors.map((c) => (parse(c) ? fmt.hex(parse(c)) : c))

  const set = (i, hex) => setColors((c) => c.map((x, j) => (j === i ? hex : x)))
  const add = () => setColors((c) => [...c, '#888888'])
  const remove = (i) => setColors((c) => (c.length > 1 ? c.filter((_, j) => j !== i) : c))

  return (
    <ToolColumns
      controls={
        <Panel title="Colores">
          <div className="flex flex-col gap-2.5">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <ColorInput value={c} onChange={(hex) => set(i, hex)} className="flex-1" />
                <button type="button" onClick={() => remove(i)} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar"><Trash2 size={16} strokeWidth={1.85} /></button>
              </div>
            ))}
            <Button size="sm" variant="secondary" className="self-start" onClick={add}><Plus size={15} strokeWidth={2} />Añadir</Button>
          </div>
        </Panel>
      }
      result={
        <Panel title="Exportar" actions={<Segmented size="sm" ariaLabel="Formato" options={FORMATS} value={format} onChange={setFormat} />}>
          <CodeBlock label={format} code={build(norm, format)} />
        </Panel>
      }
    />
  )
}
