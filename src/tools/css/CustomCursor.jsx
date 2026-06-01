import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function CustomCursor() {
  const [char, setChar] = useState('✨')
  const [size, setSize] = useState(32)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><text y="50%" x="50%" dy=".35em" text-anchor="middle" font-size="${Math.round(size * 0.8)}">${char}</text></svg>`
  const encoded = encodeURIComponent(svg).replace(/"/g, '%22')
  const css = `cursor: url("data:image/svg+xml,${encoded}") ${Math.round(size / 2)} ${Math.round(size / 2)}, auto;`

  return (
    <ToolColumns
      controls={
        <Panel title="Cursor personalizado">
          <div className="flex flex-col gap-4">
            <Field label="Emoji o carácter">{(id) => <TextInput id={id} value={char} onChange={(e) => setChar(e.target.value.slice(0, 2))} />}</Field>
            <Field label="Tamaño">{(id) => <Slider id={id} value={size} min={16} max={64} onChange={setSize} suffix="px" />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Pruébalo" bodyClass="grid min-h-40 place-items-center p-8">
            <div className="grid h-32 w-full place-items-center rounded-md border border-dashed border-line-strong text-sm text-ink-faint" style={{ cursor: `url("data:image/svg+xml,${encoded}") ${Math.round(size / 2)} ${Math.round(size / 2)}, auto` }}>
              Mueve el ratón por aquí
            </div>
          </Panel>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
