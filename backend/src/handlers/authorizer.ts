/**
 * HTTP API Lambda authorizer (payload 2.0, simple responses).
 * No Authorization header → API Gateway answers 401 before calling us.
 * Invalid/expired token → we return isAuthorized:false → 403.
 */
import type { APIGatewayRequestAuthorizerEventV2, APIGatewaySimpleAuthorizerWithContextResult } from 'aws-lambda'
import { bearerToken, verifyGoogleIdToken, type Identity } from '../lib/auth'
import { env } from '../lib/env'

export type AuthContext = { sub: string; email: string }

export async function handler(event: APIGatewayRequestAuthorizerEventV2): Promise<APIGatewaySimpleAuthorizerWithContextResult<AuthContext>> {
  const header = event.headers?.authorization ?? event.headers?.Authorization
  const token = bearerToken(header)
  const deny = { isAuthorized: false, context: { sub: '', email: '' } }
  if (!token) return deny
  try {
    const id: Identity = await verifyGoogleIdToken(token, env.googleClientId)
    return { isAuthorized: true, context: { sub: id.sub, email: id.email } }
  } catch {
    return deny // never log the token
  }
}
