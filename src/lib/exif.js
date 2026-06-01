// Minimal EXIF reader for JPEG. Extracts a handful of common tags from IFD0.
// Not exhaustive; enough to show the user what metadata an image carries.

const TAGS = {
  0x010f: 'Cámara (fabricante)',
  0x0110: 'Modelo',
  0x0131: 'Software',
  0x0132: 'Fecha',
  0x0112: 'Orientación',
}

function parseTiff(view, start) {
  const little = view.getUint16(start) === 0x4949
  const g16 = (o) => view.getUint16(start + o, little)
  const g32 = (o) => view.getUint32(start + o, little)
  const fields = {}
  try {
    const ifd0 = g32(4)
    const count = g16(ifd0)
    for (let i = 0; i < count; i++) {
      const entry = ifd0 + 2 + i * 12
      const tag = g16(entry)
      if (!TAGS[tag]) continue
      const type = g16(entry + 2)
      const num = g32(entry + 4)
      if (type === 2) {
        // ASCII
        const len = num - 1
        let valOff = len > 4 ? g32(entry + 8) : entry + 8
        let s = ''
        for (let j = 0; j < len; j++) s += String.fromCharCode(view.getUint8(start + valOff + j))
        fields[TAGS[tag]] = s.trim()
      } else if (type === 3) {
        fields[TAGS[tag]] = String(g16(entry + 8))
      }
    }
  } catch {
    /* tolerate malformed */
  }
  return fields
}

export function readExif(buffer) {
  try {
    const view = new DataView(buffer)
    if (view.getUint16(0) !== 0xffd8) return { jpeg: false, exif: false, fields: {} }
    let offset = 2
    const len = view.byteLength
    while (offset < len - 1) {
      const marker = view.getUint16(offset)
      if (marker === 0xffe1) {
        if (view.getUint32(offset + 4) === 0x45786966) {
          const fields = parseTiff(view, offset + 10)
          return { jpeg: true, exif: true, fields }
        }
        offset += 2 + view.getUint16(offset + 2)
      } else if ((marker & 0xff00) !== 0xff00) {
        break
      } else {
        offset += 2 + view.getUint16(offset + 2)
      }
    }
    return { jpeg: true, exif: false, fields: {} }
  } catch {
    return { jpeg: false, exif: false, fields: {} }
  }
}
