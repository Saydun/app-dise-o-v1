// Map ASCII letters/digits to Unicode pseudo-styles (for bios and social).
// Uses the Mathematical Alphanumeric Symbols block plus enclosed alphanumerics.

function mapper(upperBase, lowerBase, digitBase, overrides = {}) {
  return (str) =>
    [...str]
      .map((ch) => {
        if (overrides[ch]) return overrides[ch]
        const code = ch.codePointAt(0)
        if (code >= 65 && code <= 90 && upperBase) return String.fromCodePoint(upperBase + (code - 65))
        if (code >= 97 && code <= 122 && lowerBase) return String.fromCodePoint(lowerBase + (code - 97))
        if (code >= 48 && code <= 57 && digitBase) return String.fromCodePoint(digitBase + (code - 48))
        return ch
      })
      .join('')
}

export const UNICODE_STYLES = [
  { id: 'bold', label: 'Negrita', fn: mapper(0x1d400, 0x1d41a, 0x1d7ce) },
  { id: 'italic', label: 'Cursiva', fn: mapper(0x1d434, 0x1d44e, null, { h: 'ℎ' }) },
  { id: 'bolditalic', label: 'Negrita cursiva', fn: mapper(0x1d468, 0x1d482, null) },
  { id: 'sans', label: 'Sans-serif', fn: mapper(0x1d5a0, 0x1d5ba, 0x1d7e2) },
  { id: 'sansbold', label: 'Sans negrita', fn: mapper(0x1d5d4, 0x1d5ee, 0x1d7ec) },
  { id: 'mono', label: 'Monoespaciada', fn: mapper(0x1d670, 0x1d68a, 0x1d7f6) },
  {
    id: 'circled',
    label: 'Circulado',
    fn: (str) =>
      [...str]
        .map((ch) => {
          const code = ch.codePointAt(0)
          if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + (code - 65))
          if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + (code - 97))
          if (code === 48) return '⓪'
          if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + (code - 49))
          return ch
        })
        .join(''),
  },
]
