import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from 'jose'
import { AuthError, bearerToken, verifyGoogleIdToken } from '../src/lib/auth'

const CLIENT = '123-abc.apps.googleusercontent.com'
let keys: ReturnType<typeof createLocalJWKSet>
let sign: (claims: Record<string, unknown>, opts?: { exp?: string; key?: CryptoKey; alg?: string }) => Promise<string>
let otherKey: CryptoKey

beforeAll(async () => {
  const google = await generateKeyPair('RS256')
  const attacker = await generateKeyPair('RS256')
  otherKey = attacker.privateKey
  const jwk = { ...(await exportJWK(google.publicKey)), kid: 'g1', alg: 'RS256', use: 'sig' }
  keys = createLocalJWKSet({ keys: [jwk] })
  sign = (claims, opts = {}) =>
    new SignJWT({ email: 'student@example.com', email_verified: true, ...claims })
      .setProtectedHeader({ alg: opts.alg ?? 'RS256', kid: 'g1' })
      .setIssuer((claims.iss as string) ?? 'https://accounts.google.com')
      .setAudience((claims.aud as string) ?? CLIENT)
      .setSubject((claims.sub as string) ?? '1234567890')
      .setIssuedAt()
      .setExpirationTime(opts.exp ?? '1h')
      .sign(opts.key ?? google.privateKey)
})

test('accepts a valid Google ID token and returns sub + email', async () => {
  expect(await verifyGoogleIdToken(await sign({}), CLIENT, keys)).toEqual({ sub: '1234567890', email: 'student@example.com' })
  expect(await verifyGoogleIdToken(await sign({ iss: 'accounts.google.com' }), CLIENT, keys)).toBeTruthy()
})

test.each([
  ['wrong audience (another app)', async () => sign({ aud: 'someone-else.apps.googleusercontent.com' })],
  ['wrong issuer', async () => sign({ iss: 'https://evil.example' })],
  ['expired', async () => sign({}, { exp: '-10m' })],
  ['signed by another key', async () => sign({}, { key: otherKey })],
  ['email not verified', async () => sign({ email_verified: false })],
  ['garbage', async () => 'not.a.jwt'],
])('rejects: %s', async (_name, make) => {
  await expect(verifyGoogleIdToken(await make(), CLIENT, keys)).rejects.toBeInstanceOf(AuthError)
})

test('rejects when the client id is not configured', async () => {
  await expect(verifyGoogleIdToken(await sign({}), '', keys)).rejects.toThrow(/not configured/)
})

test('bearerToken parses only well-formed headers', () => {
  expect(bearerToken('Bearer abcdefghijklmnopqrstuvwxyz.123')).toBe('abcdefghijklmnopqrstuvwxyz.123')
  expect(bearerToken('bearer   abcdefghijklmnopqrstuvwxyz.123')).toBe('abcdefghijklmnopqrstuvwxyz.123')
  expect(bearerToken('Basic abc')).toBeNull()
  expect(bearerToken('Bearer short')).toBeNull()
  expect(bearerToken(undefined)).toBeNull()
})
