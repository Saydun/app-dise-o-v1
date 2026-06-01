import { create } from 'zustand'

// The persistent personal library: the "continuity" that turns a set of tools
// into one app. localStorage for now; the spec moves this to IndexedDB (Dexie)
// in Fase 2 for larger payloads. The API here stays the same when it does.
const KEY = 'filo:library'

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function write(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    /* quota or unavailable */
  }
}

function uid() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID()
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export const TYPE_LABEL = {
  palette: 'Paleta',
  gradient: 'Gradiente',
  color: 'Color',
  shadow: 'Sombra',
  typeScale: 'Escala tipográfica',
  token: 'Tokens',
  printCalc: 'Cálculo print',
  snippet: 'Snippet',
}

export const useLibraryStore = create((set, get) => ({
  items: read(),

  addItem: ({ type, name, data }) => {
    const item = { id: uid(), type, name, data, createdAt: Date.now() }
    const next = [item, ...get().items]
    write(next)
    set({ items: next })
    return item.id
  },

  removeItem: (id) => {
    const next = get().items.filter((i) => i.id !== id)
    write(next)
    set({ items: next })
  },

  clear: () => {
    write([])
    set({ items: [] })
  },

  exportJSON: () => JSON.stringify({ app: 'FILO', version: 1, items: get().items }, null, 2),

  importJSON: (json) => {
    try {
      const parsed = JSON.parse(json)
      const incoming = Array.isArray(parsed) ? parsed : parsed.items
      if (!Array.isArray(incoming)) return false
      const next = [...incoming, ...get().items]
      write(next)
      set({ items: next })
      return true
    } catch {
      return false
    }
  },
}))
