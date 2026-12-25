import { expect, test } from 'vitest'
import headers from '../../public/_headers?raw'
import manifest from '../../public/videos/manifest.json?raw'

const csp = /Content-Security-Policy: (.*)/.exec(headers)![1]
const allowed = (directive: string) =>
  csp
    .split('; ')
    .find((d) => d.startsWith(`${directive} `))!
    .split(' ')

test('the security headers allow every address the videos are on', () => {
  const hosts = new Set([...manifest.matchAll(/"(https:\/\/[^/"]+)[^"]*\.mp4"/g)].map((m) => m[1]))
  expect(hosts.size).toBeGreaterThan(0)
  for (const host of hosts) expect(allowed('media-src')).toContain(host)
})

test('Google sign-in, an own Gemini key and AI animations are allowed; other sites can not frame MonPhy', () => {
  expect(allowed('script-src')).toContain('https://accounts.google.com/gsi/client')
  expect(allowed('script-src')).toContain("'unsafe-inline'") // AI animation frames inherit this policy
  expect(allowed('frame-src')).toContain('https://accounts.google.com/gsi/')
  expect(allowed('connect-src')).toContain('https://generativelanguage.googleapis.com')
  expect(allowed('connect-src')).toContain('data:') // saving a diagram as a picture
  expect(allowed('frame-ancestors')).toEqual(['frame-ancestors', "'none'"])
  expect(headers.split('\n').every((l) => l.length <= 2000)).toBe(true) // Cloudflare's limit
})
