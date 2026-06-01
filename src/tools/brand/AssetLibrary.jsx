import { useState } from 'react'
import { Plus, Trash2, ExternalLink, FileText } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import Button from '../../components/Button.jsx'
import { useBrandStore } from '../../store/useBrandStore.js'

export default function AssetLibrary() {
  const assets = useBrandStore((s) => s.assets)
  const addAsset = useBrandStore((s) => s.addAsset)
  const removeAsset = useBrandStore((s) => s.removeAsset)
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [client, setClient] = useState('')

  function add() {
    if (!name.trim()) return
    addAsset({ name: name.trim(), url: url.trim(), client: client.trim() })
    setName('')
    setUrl('')
  }

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Añadir asset">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1"><TextInput value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" /></div>
          <div className="flex-1"><TextInput value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL o ruta" mono /></div>
          <div className="w-32"><TextInput value={client} onChange={(e) => setClient(e.target.value)} placeholder="Cliente" /></div>
          <Button size="md" variant="primary" onClick={add}><Plus size={15} strokeWidth={2} />Añadir</Button>
        </div>
      </Panel>

      {assets.length === 0 ? (
        <Panel bodyClass="grid place-items-center p-12"><p className="text-sm text-ink-faint">Sin assets. Guarda enlaces y rutas por cliente; se guardan en este dispositivo.</p></Panel>
      ) : (
        <Panel bodyClass="p-0">
          <ul className="divide-y divide-line">
            {assets.map((a) => (
              <li key={a.id} className="flex items-center gap-3 px-4 py-3">
                <FileText size={16} className="shrink-0 text-ink-faint" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{a.name}</p>
                  {a.url && <p className="truncate text-xs text-ink-faint">{a.url}</p>}
                </div>
                {a.client && <span className="shrink-0 rounded bg-surface-2 px-1.5 py-0.5 text-2xs text-ink-soft">{a.client}</span>}
                {a.url && /^https?:\/\//.test(a.url) && (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="grid size-8 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-ink" aria-label="Abrir"><ExternalLink size={15} /></a>
                )}
                <button type="button" onClick={() => removeAsset(a.id)} className="grid size-8 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-surface-2 hover:text-error" aria-label="Quitar"><Trash2 size={15} /></button>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  )
}
