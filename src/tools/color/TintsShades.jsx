import { useState } from 'react'
import { tintsShades, parse, readableInk, fmt } from '../../lib/color.js'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import { TextInput, Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const FORMATS = [
  { value: 'css', label: 'CSS' },
  { value: 'scss', label: 'SCSS' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'json', label: 'JSON' },
]

function buildExport(scale, name, format) {
  if (format === 'css') {
    return `:root {\n${scale.map((s) => `  --${name}-${s.key}: ${s.hex};`).join('\n')}\n}`
  }
  if (format === 'scss') {
    return scale.map((s) => `$${name}-${s.key}: ${s.hex};`).join('\n')
  }
  if (format === 'tailwind') {
    return `${name}: {\n${scale.map((s) => `  ${s.key}: '${s.hex}',`).join('\n')}\n}`
  }
  return JSON.stringify(
    scale.reduce((acc, s) => ({ ...acc, [s.key]: s.hex }), {}),
    null,
    2
  )
}

export default function TintsShades() {
  const [value, setValue] = useState('#c6f24e')
  const [name, setName] = useState('brand')
  const [format, setFormat] = useState('css')
  const parsed = parse(value)
  const scale = parsed ? tintsShades(value) : []
  const safeName = (name || 'brand').replace(/[^a-z0-9-]/gi, '-').toLowerCase()

  return (
    <ToolColumns
      controls={
        <Panel title="Color base" desc="Genera una escala 50–950 lista para tokens.">
          <div className="flex flex-col gap-4">
            <Field label="Color">
              {(id) => <ColorInput id={id} value={value} onChange={setValue} invalid={!parsed} />}
            </Field>
            <Field label="Nombre del token" hint="Se usa como prefijo: --brand-500, etc.">
              {(id) => <TextInput id={id} value={name} onChange={(e) => setName(e.target.value)} mono />}
            </Field>
            {scale.length > 0 && (
              <SaveButton
                size="sm"
                className="self-start"
                type="token"
                name={`${safeName} (escala)`}
                data={{ name: safeName, scale }}
              />
            )}
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Escala" bodyClass="p-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {scale.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  title={`Copiar ${s.hex}`}
                  onClick={() => navigator.clipboard?.writeText(s.hex)}
                  className="flex h-16 flex-col justify-between rounded-md border border-line p-2 text-left"
                  style={{ backgroundColor: s.hex, color: readableInk(parse(s.hex)) }}
                >
                  <span className="text-2xs font-semibold opacity-80">{s.key}</span>
                  <span className="value text-xs">{s.hex}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel
            title="Exportar"
            actions={<Segmented size="sm" ariaLabel="Formato" options={FORMATS} value={format} onChange={setFormat} />}
          >
            <CodeBlock label={format} code={buildExport(scale, safeName, format)} />
          </Panel>
        </>
      }
    />
  )
}
