import { parse, converter } from 'culori'

const toRgb = converter('rgb')

// APCA (Accessible Perceptual Contrast Algorithm), WCAG 3 draft, version 0.1.9.
// Port of the Myndex reference. Returns Lc (lightness contrast), signed:
// positive = dark text on light bg, negative = light text on dark bg.
const Rco = 0.2126729
const Gco = 0.7151522
const Bco = 0.072175
const mainTRC = 2.4
const blkThrs = 0.022
const blkClmp = 1.414
const deltaYmin = 0.0005
const scaleBoW = 1.14
const scaleWoB = 1.14
const loBoWoffset = 0.027
const loWoBoffset = 0.027
const loClip = 0.1

function toY(input) {
  const c = parse(input)
  if (!c) return 0
  const { r, g, b } = toRgb(c)
  const lin = (v) => Math.max(0, Math.min(1, v)) ** mainTRC
  return Rco * lin(r) + Gco * lin(g) + Bco * lin(b)
}

export function apcaLc(textColor, bgColor) {
  let txtY = toY(textColor)
  let bgY = toY(bgColor)
  txtY = txtY > blkThrs ? txtY : txtY + (blkThrs - txtY) ** blkClmp
  bgY = bgY > blkThrs ? bgY : bgY + (blkThrs - bgY) ** blkClmp
  if (Math.abs(bgY - txtY) < deltaYmin) return 0

  let out
  if (bgY > txtY) {
    const sapc = (bgY ** 0.56 - txtY ** 0.57) * scaleBoW
    out = sapc < loClip ? 0 : sapc - loBoWoffset
  } else {
    const sapc = (bgY ** 0.65 - txtY ** 0.62) * scaleWoB
    out = sapc > -loClip ? 0 : sapc + loWoBoffset
  }
  return out * 100
}

// Rough font-size guidance from the APCA "bronze" lookup, simplified.
export function apcaGuidance(lc) {
  const a = Math.abs(lc)
  if (a >= 90) return 'Excelente: vale hasta texto fino y pequeño.'
  if (a >= 75) return 'Bueno: cuerpo de texto normal (≈16px/400).'
  if (a >= 60) return 'Aceptable para texto algo mayor (≈18px) o seminegrita.'
  if (a >= 45) return 'Solo titulares grandes o texto en negrita.'
  if (a >= 30) return 'Solo elementos grandes o no esenciales.'
  if (a >= 15) return 'Apenas perceptible; evita para texto.'
  return 'Insuficiente para cualquier texto.'
}
