import {
  parse as culoriParse,
  converter,
  formatHex,
  formatHex8,
  wcagLuminance,
  wcagContrast,
  random as culoriRandom,
} from 'culori'

const toRgb = converter('rgb')
const toHsl = converter('hsl')
const toHsv = converter('hsv')
const toLab = converter('lab')
const toLch = converter('lch')
const toOklch = converter('oklch')
const toOklab = converter('oklab')

const r2 = (n, d = 2) => {
  const f = 10 ** d
  return Math.round(n * f) / f
}
const r0 = (n) => Math.round(n)
const pct = (n) => `${r0(n * 100)}%`

// Accept hex, rgb(), hsl(), named, oklch(), etc. Returns a culori color or null.
export function parse(input) {
  if (!input) return null
  try {
    return culoriParse(String(input).trim()) || null
  } catch {
    return null
  }
}

export function isValid(input) {
  return parse(input) != null
}

// ---- Formatters (each takes a culori color) ----
export const fmt = {
  hex: (c) => formatHex(c) || '#000000',
  hex8: (c) => formatHex8(c) || '#000000ff',
  rgb(c) {
    const { r, g, b, alpha = 1 } = toRgb(c)
    const R = r0(r * 255)
    const G = r0(g * 255)
    const B = r0(b * 255)
    return alpha < 1 ? `rgba(${R}, ${G}, ${B}, ${r2(alpha)})` : `rgb(${R}, ${G}, ${B})`
  },
  hsl(c) {
    const { h = 0, s, l, alpha = 1 } = toHsl(c)
    const H = r0(h)
    return alpha < 1
      ? `hsla(${H}, ${pct(s)}, ${pct(l)}, ${r2(alpha)})`
      : `hsl(${H}, ${pct(s)}, ${pct(l)})`
  },
  hsv(c) {
    const { h = 0, s, v } = toHsv(c)
    return `hsv(${r0(h)}, ${pct(s)}, ${pct(v)})`
  },
  cmyk(c) {
    const { r, g, b } = toRgb(c)
    const k = 1 - Math.max(r, g, b)
    if (k >= 1) return 'cmyk(0%, 0%, 0%, 100%)'
    const cy = (1 - r - k) / (1 - k)
    const m = (1 - g - k) / (1 - k)
    const y = (1 - b - k) / (1 - k)
    return `cmyk(${pct(cy)}, ${pct(m)}, ${pct(y)}, ${pct(k)})`
  },
  lab(c) {
    const { l, a, b } = toLab(c)
    return `lab(${r2(l, 1)}% ${r2(a, 1)} ${r2(b, 1)})`
  },
  lch(c) {
    const { l, c: ch = 0, h = 0 } = toLch(c)
    return `lch(${r2(l, 1)}% ${r2(ch, 1)} ${r2(h, 1)})`
  },
  oklch(c) {
    const { l, c: ch = 0, h = 0 } = toOklch(c)
    return `oklch(${r2(l, 3)} ${r2(ch, 3)} ${r2(h, 1)})`
  },
  oklab(c) {
    const { l, a, b } = toOklab(c)
    return `oklab(${r2(l, 3)} ${r2(a, 3)} ${r2(b, 3)})`
  },
}

// rgba() string from any color input plus an explicit alpha (0..1).
export function rgbaString(input, alpha) {
  const c = parse(input)
  if (!c) return `rgba(0, 0, 0, ${alpha})`
  const { r, g, b } = toRgb(c)
  return `rgba(${r0(r * 255)}, ${r0(g * 255)}, ${r0(b * 255)}, ${r2(alpha, 3)})`
}

// All conversions for the converter tool, as label/value rows.
export function allFormats(c) {
  return [
    { id: 'hex', label: 'HEX', value: fmt.hex(c) },
    { id: 'rgb', label: 'RGB', value: fmt.rgb(c) },
    { id: 'hsl', label: 'HSL', value: fmt.hsl(c) },
    { id: 'hsv', label: 'HSV / HSB', value: fmt.hsv(c) },
    { id: 'cmyk', label: 'CMYK (orientativo)', value: fmt.cmyk(c) },
    { id: 'lab', label: 'LAB', value: fmt.lab(c) },
    { id: 'lch', label: 'LCH', value: fmt.lch(c) },
    { id: 'oklch', label: 'OKLCH', value: fmt.oklch(c) },
    { id: 'oklab', label: 'OKLAB', value: fmt.oklab(c) },
  ]
}

// ---- Contrast (WCAG 2.x via culori) ----
export function luminance(c) {
  return wcagLuminance(c)
}

export function contrast(a, b) {
  return wcagContrast(a, b)
}

// Pick the readable foreground (black or white) for a background color.
export function readableInk(c) {
  const onWhite = wcagContrast(c, '#ffffff')
  const onBlack = wcagContrast(c, '#000000')
  return onBlack >= onWhite ? '#000000' : '#ffffff'
}

export function wcagLevels(ratio) {
  return {
    normalAA: ratio >= 4.5,
    normalAAA: ratio >= 7,
    largeAA: ratio >= 3,
    largeAAA: ratio >= 4.5,
    ui: ratio >= 3,
  }
}

// ---- Generation ----
export function randomHex() {
  // Pleasant random: constrained lightness/chroma in OKLCH, any hue.
  const h = Math.floor(seededAngle())
  const l = 0.55 + (h % 7) / 28 // 0.55..0.80 spread by hue
  const c = 0.09 + (h % 5) / 40 // 0.09..0.19
  return formatHex({ mode: 'oklch', l: Math.min(0.82, l), c, h }) || '#888888'
}

// Math.random is fine at runtime (this only runs in the browser, never in the
// workflow sandbox), but we wrap it so intent is clear.
function seededAngle() {
  return Math.random() * 360
}

export function randomPalette(n = 5) {
  return Array.from({ length: n }, () => randomHex())
}

const HARMONY_RULES = {
  complementary: [0, 180],
  analogous: [-30, 0, 30],
  triad: [0, 120, 240],
  'split-complementary': [0, 150, 210],
  tetrad: [0, 60, 180, 240],
  square: [0, 90, 180, 270],
  monochromatic: null,
}

export const HARMONY_OPTIONS = [
  { value: 'complementary', label: 'Complementario' },
  { value: 'analogous', label: 'Análogo' },
  { value: 'triad', label: 'Tríada' },
  { value: 'split-complementary', label: 'Split' },
  { value: 'tetrad', label: 'Tétrada' },
  { value: 'square', label: 'Cuadrado' },
  { value: 'monochromatic', label: 'Monocromático' },
]

export function harmony(baseHex, rule) {
  const base = parse(baseHex)
  if (!base) return [baseHex]
  if (rule === 'monochromatic') {
    const { l, c, h = 0 } = toOklch(base)
    const steps = [0.92, 0.78, l, 0.45, 0.28]
    return steps.map((L) => formatHex({ mode: 'oklch', l: L, c: c * (L > 0.85 || L < 0.3 ? 0.6 : 1), h }))
  }
  const hsl = toHsl(base)
  const offsets = HARMONY_RULES[rule] || [0]
  return offsets.map((off) => {
    const h = ((hsl.h || 0) + off) % 360
    return formatHex({ ...hsl, h: h < 0 ? h + 360 : h })
  })
}

// Tints & shades: a 50..950 token scale anchored on the base hue/chroma.
const SCALE_STEPS = [
  { key: '50', l: 0.97 },
  { key: '100', l: 0.93 },
  { key: '200', l: 0.86 },
  { key: '300', l: 0.77 },
  { key: '400', l: 0.68 },
  { key: '500', l: 0.6 },
  { key: '600', l: 0.52 },
  { key: '700', l: 0.43 },
  { key: '800', l: 0.34 },
  { key: '900', l: 0.26 },
  { key: '950', l: 0.18 },
]

export function tintsShades(baseHex) {
  const base = parse(baseHex)
  if (!base) return []
  const { c, h = 0 } = toOklch(base)
  return SCALE_STEPS.map(({ key, l }) => {
    // Pull chroma down at the extremes so light/dark steps don't look garish.
    const edge = Math.min(l, 1 - l)
    const chroma = c * Math.min(1, 0.35 + edge * 1.8)
    return { key, hex: formatHex({ mode: 'oklch', l, c: chroma, h }) }
  })
}

// Mix two colors in N steps through OKLCH (perceptually even).
export function mixSteps(aHex, bHex, steps = 5) {
  const a = toOklch(parse(aHex))
  const b = toOklch(parse(bHex))
  if (!a || !b) return []
  const out = []
  for (let i = 0; i < steps; i++) {
    const t = steps === 1 ? 0 : i / (steps - 1)
    out.push(
      formatHex({
        mode: 'oklch',
        l: a.l + (b.l - a.l) * t,
        c: (a.c || 0) + ((b.c || 0) - (a.c || 0)) * t,
        h: (a.h || 0) + (((b.h || 0) - (a.h || 0)) * t),
      })
    )
  }
  return out
}

// Numeric sRGB 0–255 channels of any color (for canvas pixel work).
export function rgb255(input) {
  const c = parse(input)
  if (!c) return [0, 0, 0]
  const { r, g, b } = toRgb(c)
  return [r0(r * 255), r0(g * 255), r0(b * 255)]
}

// Numeric OKLCH components of any color (for tools that need the hue, etc.).
export function oklchOf(input) {
  const c = parse(input)
  if (!c) return null
  const { l, c: ch = 0, h = 0 } = toOklch(c)
  return { l, c: ch, h }
}

// Warm/cool reading from hue. Warmest near 60deg (orange), coolest near 240.
export function temperature(input) {
  const o = oklchOf(input)
  if (!o) return null
  const d = Math.cos(((o.h - 60) * Math.PI) / 180) // 1 at warm, -1 at cool
  const warmth = Math.round(((d + 1) / 2) * 100)
  return { warmth, label: warmth >= 55 ? 'Cálido' : warmth <= 45 ? 'Frío' : 'Neutro', hue: o.h }
}

// Shift hue by degrees, keeping lightness/chroma.
export function shiftHue(input, deg) {
  const o = oklchOf(input)
  if (!o) return input
  let h = (o.h + deg) % 360
  if (h < 0) h += 360
  return formatHex({ mode: 'oklch', l: o.l, c: o.c, h })
}

export { culoriRandom }
