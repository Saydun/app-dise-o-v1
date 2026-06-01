import { parse, differenceCiede2000 } from 'culori'

// A curated subset of Pantone Solid Coated approximations. Orientative only,
// as the spec notes; screen hex never matches a real ink chip exactly.
export const PANTONE = {
  'Pantone 100 C': '#f6eb61', 'Pantone 109 C': '#ffd100', 'Pantone 116 C': '#ffcd00',
  'Pantone 123 C': '#ffc72c', 'Pantone 1235 C': '#ffb81c', 'Pantone 137 C': '#ffa300',
  'Pantone 144 C': '#ed8b00', 'Pantone 151 C': '#ff8200', 'Pantone 165 C': '#ff6720',
  'Pantone 172 C': '#fa4616', 'Pantone 179 C': '#e03c31', 'Pantone 185 C': '#e4002b',
  'Pantone 186 C': '#c8102e', 'Pantone 199 C': '#d50032', 'Pantone 200 C': '#ba0c2f',
  'Pantone 209 C': '#6f263d', 'Pantone 219 C': '#da1884', 'Pantone 226 C': '#d0006f',
  'Pantone 233 C': '#c6007e', 'Pantone 248 C': '#9b26b6', 'Pantone 266 C': '#753bbd',
  'Pantone 286 C': '#0033a0', 'Pantone 293 C': '#0047bb', 'Pantone 300 C': '#005eb8',
  'Pantone 2925 C': '#009cde', 'Pantone 306 C': '#00b5e2', 'Pantone 312 C': '#00a3c7',
  'Pantone 319 C': '#2dccd3', 'Pantone 326 C': '#00b08b', 'Pantone 3405 C': '#00af66',
  'Pantone 348 C': '#00843d', 'Pantone 355 C': '#00a651', 'Pantone 361 C': '#43b02a',
  'Pantone 368 C': '#69be28', 'Pantone 376 C': '#84bd00', 'Pantone 382 C': '#c4d600',
  'Pantone Black C': '#2d2926', 'Pantone Cool Gray 6 C': '#a7a8aa', 'Pantone Cool Gray 11 C': '#53565a',
  'Pantone 877 C (plata)': '#8a8d8f', 'Pantone Warm Red C': '#f9423a', 'Pantone Process Blue C': '#0085ca',
  'Pantone Rubine Red C': '#ce0058', 'Pantone Violet C': '#440099', 'Pantone Reflex Blue C': '#001489',
}

const diff = differenceCiede2000()
const ENTRIES = Object.entries(PANTONE).map(([name, hex]) => ({ name, hex, c: parse(hex) }))

export function nearestPantone(input) {
  const c = parse(input)
  if (!c) return null
  let best = null
  let bestD = Infinity
  for (const e of ENTRIES) {
    const d = diff(c, e.c)
    if (d < bestD) {
      bestD = d
      best = e
    }
  }
  return best ? { name: best.name, hex: best.hex, distance: bestD } : null
}
