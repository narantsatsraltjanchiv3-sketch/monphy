import { looksLikeGoogleApiKey, MAX_FAVORITES, parseProgressUpdate } from '../src/lib/validate'

const ok = (body: unknown) => parseProgressUpdate(JSON.stringify(body))

test('accepts favorites and lastOpened, removes duplicate favorites', () => {
  expect(ok({ favorites: ['mechanics-newton-2', 'optics-thin-lens', 'mechanics-newton-2'] })).toEqual({
    ok: true,
    value: { favorites: ['mechanics-newton-2', 'optics-thin-lens'] },
  })
  expect(ok({ lastOpened: { kind: 'image', id: '7-motion-01' } })).toEqual({ ok: true, value: { lastOpened: { kind: 'image', id: '7-motion-01' } } })
})

test.each([
  ['empty body', undefined],
  ['not JSON', '{oops'],
  ['array', '[]'],
  ['unknown field (e.g. userId from the client)', JSON.stringify({ userId: 'someone-else', favorites: [] })],
  ['a Gemini key anywhere', JSON.stringify({ favorites: ['AIzaSyA1234567890abcdefghijklmnopqrstu'] })],
  ['bad favorite id', JSON.stringify({ favorites: ['<script>'] })],
  ['too many favorites', JSON.stringify({ favorites: Array.from({ length: MAX_FAVORITES + 1 }, (_, i) => `f-${i}`) })],
  ['bad lastOpened', JSON.stringify({ lastOpened: { kind: 'video', id: 'x' } })],
  ['nothing to update', '{}'],
  ['too large', JSON.stringify({ favorites: ['a'], pad: 'x'.repeat(9000) })],
])('rejects: %s', (_n, raw) => {
  expect(parseProgressUpdate(raw as string | undefined).ok).toBe(false)
})

test('Gemini key detector', () => {
  expect(looksLikeGoogleApiKey('key=AIzaSyA1234567890abcdefghijklmnop')).toBe(true)
  expect(looksLikeGoogleApiKey('AIza short')).toBe(false)
})
