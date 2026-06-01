// Client-side image helpers. Everything runs on a canvas in the browser; no
// upload leaves the device. Used by the Imagen module.

export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('No es una imagen'))
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => resolve({ img, url, name: file.name, type: file.type, size: file.size })
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('No se pudo cargar la imagen'))
    }
    img.src = url
  })
}

export function drawToCanvas(img, w, h, sx, sy, sw, sh) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w))
  canvas.height = Math.max(1, Math.round(h))
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  if (sx != null) ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)
  else ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas
}

export function canvasToBlob(canvas, mime = 'image/png', quality = 0.92) {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), mime, quality))
}

export function downloadBlob(blob, name) {
  if (!blob) return
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadDataUrl(dataUrl, name) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = name
  a.click()
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export const FORMATS = [
  { value: 'image/png', label: 'PNG', ext: 'png' },
  { value: 'image/jpeg', label: 'JPG', ext: 'jpg' },
  { value: 'image/webp', label: 'WebP', ext: 'webp' },
  { value: 'image/avif', label: 'AVIF', ext: 'avif' },
]

// Center-crop source rect for a target aspect ratio (w/h).
export function centerCropRect(imgW, imgH, ratioW, ratioH) {
  const target = ratioW / ratioH
  const current = imgW / imgH
  let sw, sh
  if (current > target) {
    sh = imgH
    sw = imgH * target
  } else {
    sw = imgW
    sh = imgW / target
  }
  return { sx: (imgW - sw) / 2, sy: (imgH - sh) / 2, sw, sh }
}
