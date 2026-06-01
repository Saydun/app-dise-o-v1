import { create } from 'zustand'

// Local persistence for the brand module's moodboard tiles and asset links.
const KEYS = { moodboard: 'filo:moodboard', assets: 'filo:assets' }

function read(key) {
  try {
    const raw = localStorage.getItem(key)
    const v = raw ? JSON.parse(raw) : []
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
function write(key, v) {
  try {
    localStorage.setItem(key, JSON.stringify(v))
  } catch {
    /* ignore */
  }
}
function uid() {
  return globalThis.crypto?.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2)
}

export const useBrandStore = create((set, get) => ({
  moodboard: read(KEYS.moodboard),
  assets: read(KEYS.assets),

  addTile: (tile) => {
    const next = [...get().moodboard, { id: uid(), ...tile }]
    write(KEYS.moodboard, next)
    set({ moodboard: next })
  },
  removeTile: (id) => {
    const next = get().moodboard.filter((t) => t.id !== id)
    write(KEYS.moodboard, next)
    set({ moodboard: next })
  },

  addAsset: (asset) => {
    const next = [{ id: uid(), ...asset }, ...get().assets]
    write(KEYS.assets, next)
    set({ assets: next })
  },
  removeAsset: (id) => {
    const next = get().assets.filter((a) => a.id !== id)
    write(KEYS.assets, next)
    set({ assets: next })
  },
}))
