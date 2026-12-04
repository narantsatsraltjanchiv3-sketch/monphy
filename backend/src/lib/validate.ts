/** Input validation. Anything unexpected is rejected, never stored. */

export const isGrade = (n: number) => Number.isInteger(n) && n >= 6 && n <= 12
export const isSlug = (s: unknown): s is string => typeof s === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length <= 80

/** A Gemini/Google API key looks like "AIza" + 35 characters. MonPhy must never receive one. */
export const looksLikeGoogleApiKey = (text: string) => /AIza[0-9A-Za-z_-]{20,}/.test(text)

export const MAX_PROGRESS_BYTES = 8 * 1024
export const MAX_FAVORITES = 300

export type ProgressUpdate = {
  favorites?: string[]
  lastOpened?: { kind: 'formula' | 'image'; id: string }
}

export function parseProgressUpdate(raw: string | undefined): { ok: true; value: ProgressUpdate } | { ok: false; message: string } {
  if (!raw) return { ok: false, message: 'Body is required' }
  if (Buffer.byteLength(raw) > MAX_PROGRESS_BYTES) return { ok: false, message: 'Body too large' }
  if (looksLikeGoogleApiKey(raw)) return { ok: false, message: 'Never send API keys to MonPhy' }
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return { ok: false, message: 'Body must be JSON' }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, message: 'Body must be an object' }
  const obj = data as Record<string, unknown>
  const unknownKeys = Object.keys(obj).filter((k) => k !== 'favorites' && k !== 'lastOpened')
  if (unknownKeys.length) return { ok: false, message: `Unknown field: ${unknownKeys[0].slice(0, 40)}` }

  const value: ProgressUpdate = {}
  if ('favorites' in obj) {
    const f = obj.favorites
    if (!Array.isArray(f) || f.length > MAX_FAVORITES || !f.every(isSlug)) return { ok: false, message: 'favorites must be a list of ids' }
    value.favorites = [...new Set(f as string[])]
  }
  if ('lastOpened' in obj) {
    const l = obj.lastOpened as Record<string, unknown> | null
    if (!l || (l.kind !== 'formula' && l.kind !== 'image') || !isSlug(l.id)) return { ok: false, message: 'lastOpened must be { kind, id }' }
    value.lastOpened = { kind: l.kind, id: l.id }
  }
  if (!value.favorites && !value.lastOpened) return { ok: false, message: 'Nothing to update' }
  return { ok: true, value }
}
