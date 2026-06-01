import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput, Select } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { parse, fmt, readableInk } from '../../lib/color.js'
import { GOOGLE_FONTS, loadFont } from '../../lib/fonts.js'

export default function BrandKit() {
  const [name, setName] = useState('Marca')
  const [display, setDisplay] = useState('Fraunces')
  const [body, setBody] = useState('Inter')
  const [colors, setColors] = useState([
    { name: 'Primario', hex: '#c6f24e' },
    { name: 'Tinta', hex: '#1b1e16' },
    { name: 'Fondo', hex: '#f4f6ef' },
  ])

  useEffect(() => {
    loadFont(display)
    loadFont(body)
  }, [display, body])

  const setColor = (i, patch) => setColors((c) => c.map((x, j) => (j === i ? { ...x, ...patch } : x)))

  return (
    <ToolColumns
      controls={
        <Panel title="Marca">
          <div className="flex flex-col gap-4">
            <Field label="Nombre">{(id) => <TextInput id={id} value={name} onChange={(e) => setName(e.target.value)} />}</Field>
            <Field label="Tipografía titular">{(id) => <Select id={id} value={display} onChange={(e) => setDisplay(e.target.value)}>{GOOGLE_FONTS.filter((f) => f.cat !== 'mono').map((f) => <option key={f.name}>{f.name}</option>)}</Select>}</Field>
            <Field label="Tipografía cuerpo">{(id) => <Select id={id} value={body} onChange={(e) => setBody(e.target.value)}>{GOOGLE_FONTS.map((f) => <option key={f.name}>{f.name}</option>)}</Select>}</Field>
            <p className="text-2xs uppercase tracking-wide text-ink-faint">Colores</p>
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <TextInput value={c.name} onChange={(e) => setColor(i, { name: e.target.value })} className="w-24 shrink-0" />
                <ColorInput value={c.hex} onChange={(hex) => setColor(i, { hex })} className="flex-1" />
                <button type="button" onClick={() => setColors((cs) => cs.filter((_, j) => j !== i))} className="grid size-9 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar"><Trash2 size={16} strokeWidth={1.85} /></button>
              </div>
            ))}
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setColors((c) => [...c, { name: 'Color', hex: '#888888' }])}><Plus size={15} strokeWidth={2} />Color</Button>
              <SaveButton size="sm" type="token" name={`Brand kit ${name}`} data={{ name, display, body, colors }} />
            </div>
          </div>
        </Panel>
      }
      result={
        <Panel title="Ficha de marca" bodyClass="p-0">
          <div className="border-b border-line p-6" style={{ backgroundColor: parse(colors[0]?.hex) ? fmt.hex(parse(colors[0].hex)) : '#fff' }}>
            <p className="text-4xl" style={{ fontFamily: `'${display}', serif`, fontWeight: 600, color: parse(colors[0]?.hex) ? readableInk(parse(colors[0].hex)) : '#000' }}>{name}</p>
          </div>
          <div className="p-5">
            <p className="mb-2 text-2xs uppercase tracking-wide text-ink-faint">Colores</p>
            <div className="flex gap-2">
              {colors.map((c, i) => (
                <div key={i} className="flex-1">
                  <div className="h-14 rounded-md border border-line" style={{ backgroundColor: c.hex }} />
                  <p className="mt-1 truncate text-2xs text-ink-soft">{c.name}</p>
                  <p className="value text-2xs text-ink-faint">{parse(c.hex) ? fmt.hex(parse(c.hex)) : c.hex}</p>
                </div>
              ))}
            </div>
            <p className="mb-2 mt-5 text-2xs uppercase tracking-wide text-ink-faint">Tipografía</p>
            <p className="text-2xl text-ink" style={{ fontFamily: `'${display}', serif`, fontWeight: 600 }}>{display}</p>
            <p className="mt-1 text-base text-ink-soft" style={{ fontFamily: `'${body}', sans-serif` }}>{body} · El zorro veloz salta sobre el perro perezoso.</p>
          </div>
        </Panel>
      }
    />
  )
}
