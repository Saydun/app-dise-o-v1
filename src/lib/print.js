// Print / prepress math. All internal work happens in inches.
// 1 in = 25.4 mm = 2.54 cm = 72 pt = 6 pica.

export const PER_INCH = { mm: 25.4, cm: 2.54, in: 1, pt: 72, pica: 6 }

export const UNIT_LABEL = { mm: 'mm', cm: 'cm', in: 'pulgadas', pt: 'pt', pica: 'pica' }

export function toInch(value, unit) {
  return value / PER_INCH[unit]
}
export function fromInch(inch, unit) {
  return inch * PER_INCH[unit]
}

// Convert a physical length to every unit (plus px at a given dpi).
export function convertLength(value, unit, dpi = 300) {
  const inch = toInch(value, unit)
  return {
    mm: inch * PER_INCH.mm,
    cm: inch * PER_INCH.cm,
    in: inch,
    pt: inch * PER_INCH.pt,
    pica: inch * PER_INCH.pica,
    px: inch * dpi,
  }
}

export function round(n, d = 2) {
  const f = 10 ** d
  return Math.round(n * f) / f
}

// "Does it print well?": max print size in cm at a target dpi, and a verdict
// for the requested size.
export function printability(px, requestedCm, dpi = 300) {
  const maxInch = px / dpi
  const maxCm = maxInch * PER_INCH.cm
  const requestedInch = requestedCm / PER_INCH.cm
  const effectiveDpi = requestedInch > 0 ? px / requestedInch : Infinity
  let verdict = 'good'
  if (effectiveDpi < dpi * 0.66) verdict = 'bad'
  else if (effectiveDpi < dpi) verdict = 'warn'
  return { maxCm, effectiveDpi, verdict }
}

export function megapixels(w, h) {
  return (w * h) / 1_000_000
}
