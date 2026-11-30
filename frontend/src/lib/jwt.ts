/** Decode the payload of a JWT WITHOUT verifying it (display only; the backend verifies). */
export function decodeJwtPayload<T = Record<string, unknown>>(token: string): T {
  const part = token.split('.')[1]
  if (!part) throw new Error('Malformed token')
  const base64 = part
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(part.length / 4) * 4, '=')
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
  return JSON.parse(new TextDecoder().decode(bytes)) as T // UTF-8 safe (Mongolian names)
}
