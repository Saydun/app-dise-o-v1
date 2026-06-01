// Common paper / format sizes in mm. px columns are derived at a given dpi.
export const PAPER_GROUPS = [
  {
    group: 'Serie A (ISO)',
    sizes: [
      { name: 'A0', w: 841, h: 1189 },
      { name: 'A1', w: 594, h: 841 },
      { name: 'A2', w: 420, h: 594 },
      { name: 'A3', w: 297, h: 420 },
      { name: 'A4', w: 210, h: 297 },
      { name: 'A5', w: 148, h: 210 },
      { name: 'A6', w: 105, h: 148 },
      { name: 'A7', w: 74, h: 105 },
    ],
  },
  {
    group: 'Serie B (ISO)',
    sizes: [
      { name: 'B0', w: 1000, h: 1414 },
      { name: 'B1', w: 707, h: 1000 },
      { name: 'B2', w: 500, h: 707 },
      { name: 'B3', w: 353, h: 500 },
      { name: 'B4', w: 250, h: 353 },
      { name: 'B5', w: 176, h: 250 },
    ],
  },
  {
    group: 'Norteamérica',
    sizes: [
      { name: 'Letter', w: 215.9, h: 279.4 },
      { name: 'Legal', w: 215.9, h: 355.6 },
      { name: 'Tabloid', w: 279.4, h: 431.8 },
    ],
  },
  {
    group: 'Comercial',
    sizes: [
      { name: 'Tarjeta de visita', w: 85, h: 55 },
      { name: 'Flyer A5', w: 148, h: 210 },
      { name: 'Díptico A4 (abierto)', w: 420, h: 297 },
      { name: 'Sobre DL', w: 220, h: 110 },
      { name: 'Sobre C5', w: 229, h: 162 },
    ],
  },
]

export function mmToPx(mm, dpi) {
  return Math.round((mm / 25.4) * dpi)
}
