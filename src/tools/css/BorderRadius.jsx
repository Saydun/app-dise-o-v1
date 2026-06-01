import { useState } from 'react'
import { Link2, Link2Off } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Button from '../../components/Button.jsx'

const CORNERS = [
  { key: 'tl', label: 'Superior izq.' },
  { key: 'tr', label: 'Superior der.' },
  { key: 'br', label: 'Inferior der.' },
  { key: 'bl', label: 'Inferior izq.' },
]

export default function BorderRadius() {
  const [r, setR] = useState({ tl: 12, tr: 12, br: 12, bl: 12 })
  const [linked, setLinked] = useState(true)

  const setCorner = (key, v) => {
    if (linked) setR({ tl: v, tr: v, br: v, bl: v })
    else setR((p) => ({ ...p, [key]: v }))
  }

  const allEqual = r.tl === r.tr && r.tr === r.br && r.br === r.bl
  const value = allEqual ? `${r.tl}px` : `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px`
  const style = { borderRadius: `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px` }

  return (
    <ToolColumns
      controls={
        <Panel
          title="Esquinas"
          actions={
            <Button size="sm" variant="ghost" onClick={() => setLinked((l) => !l)}>
              {linked ? <Link2 size={15} strokeWidth={2} /> : <Link2Off size={15} strokeWidth={2} />}
              {linked ? 'Unidas' : 'Libres'}
            </Button>
          }
        >
          <div className="flex flex-col gap-4">
            {(linked ? [CORNERS[0]] : CORNERS).map((c) => (
              <Field key={c.key} label={linked ? 'Todas las esquinas' : c.label}>
                {(id) => <Slider id={id} value={r[c.key]} min={0} max={80} onChange={(v) => setCorner(c.key, v)} suffix="px" />}
              </Field>
            ))}
          </div>
        </Panel>
      }
      result={
        <>
          <div className="grid place-items-center rounded-lg border border-line bg-bg p-12">
            <div className="size-40 border border-line-strong bg-accent-wash" style={style} />
          </div>
          <Panel title="CSS" actions={<SaveButton size="sm" type="snippet" name="Border radius" data={{ css: `border-radius: ${value};` }} />}>
            <CodeBlock label="border-radius" code={`border-radius: ${value};`} />
          </Panel>
        </>
      }
    />
  )
}
