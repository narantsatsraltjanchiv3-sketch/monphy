/**
 * Verifies Google ID tokens (from "Sign in with Google").
 * Checks the signature against Google's public keys, the issuer, the audience (our client ID),
 * expiry and that the email is verified. The user id we trust is the token's `sub`, never anything
 * the client sends in the body.
 */
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose'

const GOOGLE_JWKS_URL = new URL('https://www.googleapis.com/oauth2/v3/certs')
const ISSUERS = ['https://accounts.google.com', 'accounts.google.com']

// Cached for the life of the Lambda container; jose refreshes keys when Google rotates them.
let googleKeys: JWTVerifyGetKey | null = null
const defaultKeys = () => (googleKeys ??= createRemoteJWKSet(GOOGLE_JWKS_URL, { cooldownDuration: 30_000, cacheMaxAge: 6 * 3600_000 }))

export type Identity = { sub: string; email: string }

export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export function bearerToken(header: string | undefined): string | null {
  const m = /^Bearer\s+([A-Za-z0-9._-]{20,4096})$/i.exec((header ?? '').trim())
  return m ? m[1] : null
}

export async function verifyGoogleIdToken(token: string, clientId: string, keys: JWTVerifyGetKey = defaultKeys()): Promise<Identity> {
  if (!clientId) throw new AuthError('GOOGLE_CLIENT_ID is not configured')
  try {
    const { payload } = await jwtVerify(token, keys, { issuer: ISSUERS, audience: clientId, clockTolerance: 30, algorithms: ['RS256'] })
    if (typeof payload.sub !== 'string' || !payload.sub) throw new AuthError('missing sub')
    if (payload.email_verified !== true || typeof payload.email !== 'string') throw new AuthError('email not verified')
    return { sub: payload.sub, email: payload.email }
  } catch (e) {
    throw e instanceof AuthError ? e : new AuthError('invalid token')
  }
}
