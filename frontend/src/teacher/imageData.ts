/**
 * Turn a photo (File) or an image URL (gallery image, SVG placeholder, S3) into a small JPEG
 * that Gemini accepts. Gemini does not accept SVG, and phone photos are huge, so we always
 * redraw on a canvas at most MAX_SIDE pixels on the longest side.
 */
export const MAX_SIDE = 1280
const QUALITY = 0.85

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous' // needed for S3/CloudFront images later
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Image could not be loaded'))
    img.src = src
  })
}

async function toJpeg(src: string): Promise<{ mimeType: string; data: string }> {
  const img = await loadImage(src)
  const w0 = img.naturalWidth || img.width || MAX_SIDE
  const h0 = img.naturalHeight || img.height || MAX_SIDE
  const scale = Math.min(1, MAX_SIDE / Math.max(w0, h0))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w0 * scale))
  canvas.height = Math.max(1, Math.round(h0 * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.fillStyle = '#fff' // transparent PNG/SVG → white, not black
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  const dataUrl = canvas.toDataURL('image/jpeg', QUALITY)
  return { mimeType: 'image/jpeg', data: dataUrl.slice(dataUrl.indexOf(',') + 1) }
}

export async function imageFromFile(file: File) {
  if (!file.type.startsWith('image/')) throw new Error('Not an image')
  const url = URL.createObjectURL(file)
  try {
    return await toJpeg(url)
  } finally {
    URL.revokeObjectURL(url)
  }
}

export const imageFromUrl = (src: string) => toJpeg(src)
