// Median-cut color quantization. Runs on a downscaled canvas so it stays fast.
// Returns up to `count` dominant colors as { hex, weight } (weight = share 0..1).

function toHex(r, g, b) {
  const h = (n) => Math.round(n).toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

function channelRange(pixels, ch) {
  let min = 255
  let max = 0
  for (const p of pixels) {
    if (p[ch] < min) min = p[ch]
    if (p[ch] > max) max = p[ch]
  }
  return max - min
}

function medianCut(pixels, depth, maxDepth, out) {
  if (depth === maxDepth || pixels.length === 0) {
    if (pixels.length === 0) return
    let r = 0
    let g = 0
    let b = 0
    for (const p of pixels) {
      r += p[0]
      g += p[1]
      b += p[2]
    }
    const n = pixels.length
    out.push({ hex: toHex(r / n, g / n, b / n), weight: n })
    return
  }
  const rR = channelRange(pixels, 0)
  const rG = channelRange(pixels, 1)
  const rB = channelRange(pixels, 2)
  const ch = rR >= rG && rR >= rB ? 0 : rG >= rB ? 1 : 2
  pixels.sort((a, b2) => a[ch] - b2[ch])
  const mid = pixels.length >> 1
  medianCut(pixels.slice(0, mid), depth + 1, maxDepth, out)
  medianCut(pixels.slice(mid), depth + 1, maxDepth, out)
}

export function extractPalette(imageData, count = 6) {
  const { data } = imageData
  const pixels = []
  // Sample every few pixels; skip near-transparent.
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 125) continue
    pixels.push([data[i], data[i + 1], data[i + 2]])
  }
  if (pixels.length === 0) return []
  const maxDepth = Math.ceil(Math.log2(count))
  const out = []
  medianCut(pixels, 0, maxDepth, out)
  const total = out.reduce((s, c) => s + c.weight, 0)
  return out
    .map((c) => ({ hex: c.hex, weight: c.weight / total }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, count)
}

// Draw a File/Image into a small offscreen canvas and return its ImageData.
export function imageToData(img, maxSide = 140) {
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  return ctx.getImageData(0, 0, w, h)
}
