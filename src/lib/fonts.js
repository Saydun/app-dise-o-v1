// Curated Google Fonts catalogue + on-demand loader. We inject a stylesheet
// link per family the first time it's used, so previews are live without
// bundling any fonts.

export const GOOGLE_FONTS = [
  { name: 'Inter', cat: 'sans' }, { name: 'Roboto', cat: 'sans' }, { name: 'Open Sans', cat: 'sans' },
  { name: 'Montserrat', cat: 'sans' }, { name: 'Poppins', cat: 'sans' }, { name: 'Work Sans', cat: 'sans' },
  { name: 'DM Sans', cat: 'sans' }, { name: 'Manrope', cat: 'sans' }, { name: 'Outfit', cat: 'sans' },
  { name: 'Plus Jakarta Sans', cat: 'sans' }, { name: 'Sora', cat: 'sans' }, { name: 'Figtree', cat: 'sans' },
  { name: 'Space Grotesk', cat: 'sans' }, { name: 'Lexend', cat: 'sans' }, { name: 'Albert Sans', cat: 'sans' },
  { name: 'Playfair Display', cat: 'serif' }, { name: 'Merriweather', cat: 'serif' }, { name: 'Lora', cat: 'serif' },
  { name: 'Cormorant Garamond', cat: 'serif' }, { name: 'EB Garamond', cat: 'serif' }, { name: 'Fraunces', cat: 'serif' },
  { name: 'Source Serif 4', cat: 'serif' }, { name: 'Libre Baskerville', cat: 'serif' }, { name: 'Bitter', cat: 'serif' },
  { name: 'Spectral', cat: 'serif' }, { name: 'Crimson Pro', cat: 'serif' },
  { name: 'Archivo', cat: 'display' }, { name: 'Bebas Neue', cat: 'display' }, { name: 'Anton', cat: 'display' },
  { name: 'Syne', cat: 'display' }, { name: 'Clash Grotesk', cat: 'display' }, { name: 'Unbounded', cat: 'display' },
  { name: 'Fredoka', cat: 'display' }, { name: 'Righteous', cat: 'display' },
  { name: 'JetBrains Mono', cat: 'mono' }, { name: 'Fira Code', cat: 'mono' }, { name: 'IBM Plex Mono', cat: 'mono' },
  { name: 'Space Mono', cat: 'mono' }, { name: 'Source Code Pro', cat: 'mono' }, { name: 'DM Mono', cat: 'mono' },
  { name: 'Caveat', cat: 'handwriting' }, { name: 'Dancing Script', cat: 'handwriting' }, { name: 'Pacifico', cat: 'handwriting' },
]

export const FONT_CATEGORIES = [
  { value: 'all', label: 'Todas' },
  { value: 'sans', label: 'Sans' },
  { value: 'serif', label: 'Serif' },
  { value: 'display', label: 'Display' },
  { value: 'mono', label: 'Mono' },
  { value: 'handwriting', label: 'Manuscrita' },
]

const loaded = new Set()

export function loadFont(family) {
  if (loaded.has(family) || typeof document === 'undefined') return
  loaded.add(family)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`
  document.head.appendChild(link)
}

export function importLine(family) {
  const f = family.replace(/ /g, '+')
  return `@import url('https://fonts.googleapis.com/css2?family=${f}:wght@400;600;700&display=swap');`
}

export function linkTag(family) {
  const f = family.replace(/ /g, '+')
  return `<link href="https://fonts.googleapis.com/css2?family=${f}:wght@400;600;700&display=swap" rel="stylesheet">`
}
