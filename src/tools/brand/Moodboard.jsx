import { useState } from 'react'
import { Plus, Image as ImageIcon, Trash2 } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { useBrandStore } from '../../store/useBrandStore.js'
import { parse, fmt, readableInk } from '../../lib/color.js'

export default function Moodboard() {
  const tiles = useBrandStore((s) => s.moodboard)
  const addTile = useBrandStore((s) => s.addTile)
  const removeTile = useBrandStore((s) => s.removeTile)
  const [color, setColor] = useState('#c6f24e')
  const [url, setUrl] = useState('')

  function addImage(file) {
    const reader = new FileReader()
    reader.onload = () => addTile({ kind: 'image', value: reader.result })
    reader.readAsDataURL(file)
  }

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Añadir al tablero">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex items-end gap-2">
            <div className="flex-1"><ColorInput value={color} onChange={setColor} /></div>
            <Button size="md" variant="secondary" onClick={() => parse(color) && addTile({ kind: 'color', value: fmt.hex(parse(color)) })}><Plus size={15} strokeWidth={2} />Color</Button>
          </div>
          <div className="flex flex-1 items-end gap-2">
            <div className="flex-1"><TextInput value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL de imagen…" mono /></div>
            <Button size="md" variant="secondary" onClick={() => { if (url.trim()) { addTile({ kind: 'image', value: url.trim() }); setUrl('') } }}><Plus size={15} strokeWidth={2} />URL</Button>
            <label className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md border border-line-strong bg-surface text-ink-soft hover:bg-surface-2" title="Subir imagen">
              <ImageIcon size={16} />
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && addImage(e.target.files[0])} />
            </label>
          </div>
        </div>
      </Panel>

      {tiles.length === 0 ? (
        <Panel bodyClass="grid place-items-center p-12"><p className="text-sm text-ink-faint">Tablero vacío. Añade colores e imágenes; se guardan en este dispositivo.</p></Panel>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tiles.map((t) => (
            <div key={t.id} className="group relative aspect-square overflow-hidden rounded-lg border border-line">
              {t.kind === 'color' ? (
                <div className="grid size-full place-items-end p-2" style={{ backgroundColor: t.value, color: readableInk(parse(t.value) || parse('#888')) }}>
                  <span className="value text-2xs uppercase">{t.value}</span>
                </div>
              ) : (
                <img src={t.value} alt="" className="size-full object-cover" />
              )}
              <button type="button" onClick={() => removeTile(t.id)} className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-md bg-black/40 text-white opacity-0 transition-opacity hover:bg-black/60 group-hover:opacity-100" aria-label="Quitar"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
