import { parse, converter, formatHex } from 'culori'

const toRgb = converter('rgb')

// Classic simulation matrices (Wickline / HCIRN), applied on sRGB channels.
// Orientative, as the spec notes; good enough to spot risky pairs.
const MATRICES = {
  protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
  deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
  tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
}

export const BLINDNESS_TYPES = [
  { id: 'normal', label: 'Visión normal' },
  { id: 'protanopia', label: 'Protanopía (rojo)' },
  { id: 'deuteranopia', label: 'Deuteranopía (verde)' },
  { id: 'tritanopia', label: 'Tritanopía (azul)' },
  { id: 'achromatopsia', label: 'Acromatopsia (sin color)' },
]

export function simulate(input, type) {
  const c = parse(input)
  if (!c) return '#000000'
  const { r, g, b } = toRgb(c)
  if (type === 'normal') return formatHex(c)
  if (type === 'achromatopsia') {
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    return formatHex({ mode: 'rgb', r: y, g: y, b: y })
  }
  const m = MATRICES[type]
  if (!m) return formatHex(c)
  return formatHex({
    mode: 'rgb',
    r: Math.min(1, Math.max(0, m[0] * r + m[1] * g + m[2] * b)),
    g: Math.min(1, Math.max(0, m[3] * r + m[4] * g + m[5] * b)),
    b: Math.min(1, Math.max(0, m[6] * r + m[7] * g + m[8] * b)),
  })
}
