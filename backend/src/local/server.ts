/**
 * Local API for development: runs the SAME Lambda handlers behind a tiny HTTP server, against
 * DynamoDB Local. It also verifies real Google ID tokens, like the deployed authorizer.
 *   GOOGLE_CLIENT_ID=… DYNAMODB_ENDPOINT=http://localhost:8000 npm run dev:local
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { bearerToken, verifyGoogleIdToken } from '../lib/auth'
import { env } from '../lib/env'
import { handler as formulas } from '../handlers/formulas'
import { handler as images } from '../handlers/images'
import { handler as progress } from '../handlers/progress'
import { handler as usage } from '../handlers/usage'
import { handler as account } from '../handlers/account'
import '../store/dynamo'
import '../ai/ssmKey'
import { defaultDeps, handleAi } from '../ai/service'
import { MAX_BODY_BYTES } from '../ai/request'
import type { AuthedEvent } from '../handlers/types'

const PORT = Number(process.env.PORT || 3001)

/**
 * LOCAL ONLY: a long random test token (backend/.env or CI) that the local server accepts in place of a
 * Google token, so Postman/Newman can test every endpoint automatically. The AWS authorizer and the AI
 * Lambda never read this variable. It must be at least 32 characters.
 */
const LOCAL_TEST_TOKEN = (process.env.LOCAL_TEST_TOKEN ?? '').trim()
const TEST_IDENTITY = { sub: '100000000000000000001', email: 'postman-test@monphy.local' }
async function verify(token: string) {
  if (LOCAL_TEST_TOKEN.length >= 32 && token === LOCAL_TEST_TOKEN) return TEST_IDENTITY
  return verifyGoogleIdToken(token, env.googleClientId)
}
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:8080').split(',').map((s) => s.trim())
const ROUTES: Record<string, (e: AuthedEvent) => Promise<unknown>> = {
  'GET /images': images,
  'GET /formulas': formulas,
  'GET /progress': progress,
  'PUT /progress': progress,
  'DELETE /account': account,
  'GET /usage': usage,
}

function cors(req: IncomingMessage, res: ServerResponse) {
  const origin = req.headers.origin
  if (origin && ORIGINS.includes(origin)) {
    res.setHeader('access-control-allow-origin', origin)
    res.setHeader('vary', 'origin')
    res.setHeader('access-control-allow-methods', 'GET, PUT, POST, OPTIONS')
    res.setHeader('access-control-allow-headers', 'authorization, content-type')
    res.setHeader('access-control-max-age', '600')
  }
}

const readBody = (req: IncomingMessage, max = 64 * 1024) =>
  new Promise<string>((resolve, reject) => {
    let size = 0
    const chunks: Buffer[] = []
    req.on('data', (c: Buffer) => {
      size += c.length
      if (size > max) reject(new Error('too large'))
      else chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })

createServer(async (req, res) => {
  cors(req, res)
  const url = new URL(req.url ?? '/', 'http://localhost')
  const send = (status: number, body: unknown, headers: Record<string, string> = {}) => {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', ...headers })
    res.end(typeof body === 'string' ? body : JSON.stringify(body))
  }
  if (req.method === 'OPTIONS') return send(204, '')
  if (url.pathname === '/health') return send(200, { ok: true })

  // MonPhy AI: streams like the Lambda function URL (it checks the token itself)
  if (req.method === 'POST' && (url.pathname === '/ai' || url.pathname === '/ai/')) {
    let body: string
    try {
      body = await readBody(req, MAX_BODY_BYTES)
    } catch {
      return send(413, { error: 'too_large' })
    }
    const ctrl = new AbortController()
    res.on('close', () => ctrl.abort())
    return handleAi(
      { authorization: req.headers.authorization, body, signal: ctrl.signal },
      {
        start: (status, headers) => res.writeHead(status, headers),
        write: (text) => void res.write(text),
        end: () => res.end(),
      },
      { ...defaultDeps, verify },
    )
  }

  const route = ROUTES[`${req.method} ${url.pathname}`]
  if (!route) return send(404, { error: 'not_found' })

  // Same rules as API Gateway + authorizer: no token → 401, bad token → 403
  const token = bearerToken(req.headers.authorization)
  if (!token) return send(401, { message: 'Unauthorized' })
  let identity
  try {
    identity = await verify(token)
  } catch {
    return send(403, { message: 'Forbidden' })
  }

  let body: string | undefined
  try {
    body = req.method === 'PUT' ? await readBody(req) : undefined
  } catch {
    return send(413, { error: 'too_large' })
  }
  const event = {
    rawPath: url.pathname,
    queryStringParameters: Object.fromEntries(url.searchParams),
    body,
    isBase64Encoded: false,
    headers: {},
    requestContext: { http: { method: req.method! }, authorizer: { lambda: identity } },
  } as unknown as AuthedEvent
  const out = (await route(event)) as { statusCode: number; headers?: Record<string, string>; body: string }
  send(out.statusCode, out.body, out.headers)
}).listen(PORT, () =>
  console.log(
    `MonPhy local API on http://localhost:${PORT} (DynamoDB: ${env.dynamoEndpoint || 'AWS'})${LOCAL_TEST_TOKEN.length >= 32 ? ' · test token ON' : ''}`,
  ),
)
