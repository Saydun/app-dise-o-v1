import { useRef } from 'react'
import { Library, Trash2, Download, Upload } from 'lucide-react'
import { useLibraryStore, TYPE_LABEL } from '../store/useLibraryStore.js'
import { parse, readableInk } from '../lib/color.js'
import EmptyState from '../components/EmptyState.jsx'
import Button from '../components/Button.jsx'
import CopyButton from '../components/ui/CopyButton.jsx'

function Preview({ item }) {
  const { type, data } = item
  if (type === 'palette' && Array.isArray(data)) {
    return (
      <div className="flex h-9 overflow-hidden rounded-md border border-line">
        {data.map((hex, i) => (
          <span key={i} className="flex-1" style={{ backgroundColor: hex }} title={hex} />
        ))}
      </div>
    )
  }
  if (type === 'gradient' && data?.css) {
    return <div className="h-9 rounded-md border border-line" style={{ background: data.css }} />
  }
  if (type === 'color' && data?.hex) {
    return (
      <div className="flex h-9 items-center rounded-md border border-line px-3" style={{ backgroundColor: data.hex, color: readableInk(parse(data.hex)) }}>
        <span className="value text-xs">{data.hex}</span>
      </div>
    )
  }
  if (type === 'shadow' && data?.css) {
    return (
      <div className="grid h-12 place-items-center rounded-md border border-line bg-bg">
        <span className="size-7 rounded bg-surface" style={{ boxShadow: data.css }} />
      </div>
    )
  }
  if (type === 'token' && data?.scale) {
    return (
      <div className="flex h-9 overflow-hidden rounded-md border border-line">
        {data.scale.slice(0, 11).map((s, i) => (
          <span key={i} className="flex-1" style={{ backgroundColor: s.hex || 'var(--surface-2)' }} />
        ))}
      </div>
    )
  }
  return null
}

function primaryValue(item) {
  const { type, data } = item
  if (type === 'palette' && Array.isArray(data)) return data.join(', ')
  if (type === 'color') return data?.hex
  if ((type === 'gradient' || type === 'shadow' || type === 'snippet') && data?.css) return data.css
  return JSON.stringify(data)
}

export default function LibraryPage() {
  const items = useLibraryStore((s) => s.items)
  const removeItem = useLibraryStore((s) => s.removeItem)
  const clear = useLibraryStore((s) => s.clear)
  const exportJSON = useLibraryStore((s) => s.exportJSON)
  const importJSON = useLibraryStore((s) => s.importJSON)
  const fileRef = useRef(null)

  function doExport() {
    const blob = new Blob([exportJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'filo-biblioteca.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function doImport(file) {
    if (!file) return
    file.text().then((t) => importJSON(t))
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Biblioteca</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {items.length > 0
              ? `${items.length} elemento${items.length === 1 ? '' : 's'} guardado${items.length === 1 ? '' : 's'}, reutilizables entre proyectos.`
              : 'Guarda paletas, escalas, gradientes y cálculos para reutilizarlos.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="ghost" onClick={() => fileRef.current?.click()}>
            <Upload size={15} strokeWidth={2} />
            Importar
          </Button>
          {items.length > 0 && (
            <Button size="sm" variant="secondary" onClick={doExport}>
              <Download size={15} strokeWidth={2} />
              Exportar
            </Button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-6 rounded-lg border border-line bg-surface">
          <EmptyState
            icon={Library}
            title="La biblioteca está vacía"
            actions={<Button to="/" variant="secondary" size="sm">Explorar herramientas</Button>}
          >
            Cuando guardes una paleta, una escala o un cálculo con el botón Guardar, aparecerá aquí.
            La persistencia es local en este dispositivo; puedes exportarla a JSON como copia.
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="rounded-lg border border-line bg-surface p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                    {TYPE_LABEL[item.type] || item.type}
                  </span>
                  <p className="truncate text-sm font-medium text-ink">{item.name}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <CopyButton size="sm" variant="ghost" value={primaryValue(item)} />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="grid size-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-2 hover:text-error"
                    aria-label="Eliminar"
                  >
                    <Trash2 size={16} strokeWidth={1.85} />
                  </button>
                </div>
              </div>
              <div className="mt-2.5">
                <Preview item={item} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <div className="mt-6">
          <Button size="sm" variant="ghost" onClick={clear} className="text-ink-faint hover:text-error">
            <Trash2 size={15} strokeWidth={2} />
            Vaciar biblioteca
          </Button>
        </div>
      )}

      <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => doImport(e.target.files?.[0])} />
    </div>
  )
}
