import { create } from 'zustand'

// Persistence helpers. localStorage holds lightweight UI prefs; the heavier
// library (palettes, tokens, calc results) will move to IndexedDB later.
const KEYS = {
  theme: 'filo:theme',
  sidebar: 'filo:sidebar-collapsed',
  recents: 'filo:recents',
  apiKey: 'filo:anthropic-key',
  aiModel: 'filo:ai-model',
}

export const DEFAULT_AI_MODEL = 'claude-haiku-4-5-20251001'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw == null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or unavailable: prefs simply won't persist */
  }
}

function initialTheme() {
  const t = read(KEYS.theme, 'light')
  return t === 'dark' ? 'dark' : 'light'
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
}

const MAX_RECENTS = 6

export const useUIStore = create((set, get) => ({
  theme: initialTheme(),
  sidebarCollapsed: read(KEYS.sidebar, false),
  paletteOpen: false,
  recents: read(KEYS.recents, []), // array of tool paths, newest first

  // AI module config. The key lives only in this browser's localStorage and is
  // never committed or sent anywhere except Anthropic's API.
  apiKey: read(KEYS.apiKey, ''),
  aiModel: read(KEYS.aiModel, DEFAULT_AI_MODEL),

  setApiKey: (key) => {
    write(KEYS.apiKey, key)
    set({ apiKey: key })
  },
  setAiModel: (model) => {
    write(KEYS.aiModel, model)
    set({ aiModel: model })
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    write(KEYS.theme, next)
    set({ theme: next })
  },

  setTheme: (theme) => {
    applyTheme(theme)
    write(KEYS.theme, theme)
    set({ theme })
  },

  toggleSidebar: () => {
    const next = !get().sidebarCollapsed
    write(KEYS.sidebar, next)
    set({ sidebarCollapsed: next })
  },

  openPalette: () => set({ paletteOpen: true }),
  closePalette: () => set({ paletteOpen: false }),
  togglePalette: () => set((s) => ({ paletteOpen: !s.paletteOpen })),

  pushRecent: (path) => {
    const next = [path, ...get().recents.filter((p) => p !== path)].slice(0, MAX_RECENTS)
    write(KEYS.recents, next)
    set({ recents: next })
  },
}))
