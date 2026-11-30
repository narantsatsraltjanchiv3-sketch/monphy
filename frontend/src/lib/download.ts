import type { ImageItem } from '../content/types'

const EXT: Record<string, string> = {
  'image/svg+xml': 'svg',
  'image/webp': 'webp',
  'image/png': 'png',
  'image/jpeg': 'jpg',
}

/** Downloads through a blob so it also works for images on another domain (S3/CloudFront). */
export async function downloadImage(item: ImageItem) {
  const res = await fetch(item.src)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const blob = await res.blob()
  const type = blob.type.split(';')[0]
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${item.id}.${EXT[type] ?? 'img'}`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
