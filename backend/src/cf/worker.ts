/**
 * MonPhy on Cloudflare: ONE Worker serves the whole app.
 *   /api/*      the API (same rules and answers as the AWS Lambdas: see content/views.ts, ai/service.ts)
 *   everything else → the built frontend (Workers static assets, frontend/dist), single-page app fallback
 * Same address for app and API, so the browser needs no CORS (it is kept for local Vite dev on :5173).
 *
 *   GET  /api/health
 *   GET  /api/images[?grade=7[&topic=motion]]   GET /api/formulas[?topic=optics]
 *   GET  /api/progress    PUT /api/progress      GET /api/usage
 *   POST /api/ai          MonPhy AI, streamed word by word (text/event-stream)
 *   POST /api/report      "Report a mistake": one question and answer, only when the student agrees (cf/reports.ts)
 *   POST /api/session     Google token → 30-day session cookie      DELETE /api/session   sign out
 *
 * Every /api route except health needs a Google ID token (Authorization: Bearer …) or MonPhy's session cookie
 * (cf/session.ts): none or an old cookie → 401, bad token → 403. The user id is only ever the token's `sub`.
 * Config (wrangler.jsonc vars + secrets) is copied into process.env, so lib/env.ts works unchanged.
 * Never logged: tokens, questions, answers, keys.
 */
import { MAX_BODY_BYTES } from '../ai/request'
import { defaultDeps, handleAi, type Sink } from '../ai/service'
import { getUsage } from '../ai/usage'
import { formulasView, imagesView, parseImagesQuery, progressView } from '../content/views'
import { bearerToken, verifyGoogleIdToken, type Identity } from '../lib/auth'
import { env as config } from '../lib/env'
import { isSlug, MAX_PROGRESS_BYTES, parseProgressUpdate } from '../lib/validate'
import { d1UsageStore, deleteExpiredUsage, deleteProgress, formulaRows, getProgress, imageRows, updateProgress, type D1Like } from '../store/d1'
import { setUsageStore, usageStore } from '../store/usageStore'
import { forgetUsage, restoreUsage } from './deletedAccount'
import { allowed } from './rateLimit'
import { deleteExpiredReports, MAX_REPORT_BYTES, parseReport, saveReport } from './reports'
import { CLEAR_COOKIE, createSession, deleteExpiredSessions, deleteSession, deleteUserSessions, isOwnOrigin, readSession, sessionCookie } from './session'

export type Env = {
  DB: D1Like
  /** Static assets (the frontend). Missing in tests. */
  ASSETS?: { fetch(request: Request): Promise<Response> }
  /** Strings from wrangler.jsonc "vars" and secrets: GOOGLE_CLIENT_ID, GEMINI_API_KEY, AI_*, ALLOWED_ORIGINS… */
  [name: string]: unknown
}
type Ctx = { waitUntil(promise: Promise<unknown>): void }

/** For every API answer. The app's own pages have theirs in frontend/public/_headers. */
const SECURITY = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'x-frame-options': 'DENY',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
  'strict-transport-security': 'max-age=31536000',
}
const CACHEABLE = { 'cache-control': 'private, max-age=300' }

function json(status: number, body: unknown, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...SECURITY, ...headers } })
}
const badRequest = (message: string) => json(400, { error: 'bad_request', message })

function logError(where: string, e: unknown) {
  const err = e as { name?: string; message?: string }
  console.error(JSON.stringify({ level: 'error', where, name: err?.name, message: err?.message }))
}

/** Worker config → process.env (lib/env.ts reads process.env, as on AWS). */
function loadConfig(env: Env) {
  for (const [k, v] of Object.entries(env)) if (typeof v === 'string') process.env[k] = v
}

/** LOCAL ONLY (Vite on another port). The live app and API share one address, so no other site is ever let in. */
function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('origin')
  if (env.MONPHY_LOCAL !== '1' || !origin || !config.allowedOrigins.includes(origin)) return {}
  return {
    'access-control-allow-origin': origin,
    vary: 'origin',
    'access-control-allow-methods': 'GET, PUT, POST, DELETE, OPTIONS',
    'access-control-allow-headers': 'authorization, content-type',
    'access-control-max-age': '600',
  }
}

/**
 * LOCAL ONLY (wrangler dev): MONPHY_LOCAL=1 and a LOCAL_TEST_TOKEN of 32+ characters in .dev.vars let
 * Postman test every route without Google. .dev.vars is never uploaded by `wrangler deploy`.
 */
const TEST_IDENTITY: Identity = { sub: '100000000000000000001', email: 'postman-test@monphy.local' }
function verifier(env: Env) {
  const testToken = env.MONPHY_LOCAL === '1' && typeof env.LOCAL_TEST_TOKEN === 'string' && env.LOCAL_TEST_TOKEN.length >= 32 ? env.LOCAL_TEST_TOKEN : null
  return async (token: string): Promise<Identity> => {
    const user = testToken && token === testToken ? TEST_IDENTITY : await verifyGoogleIdToken(token, config.googleClientId)
    await restoreUsage(env.DB, user.sub).catch((e) => logError('restore', e)) // back after deleting the account
    return user
  }
}

async function readText(request: Request, max: number): Promise<string | null> {
  const declared = Number(request.headers.get('content-length') ?? 0)
  if (declared > max) return null
  if (!request.body) return ''
  // Counted while it arrives: the declared size can be missing or false
  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let size = 0
  let text = ''
  for (;;) {
    const { value, done } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.byteLength
    if (size > max) {
      await reader.cancel().catch(() => undefined)
      return null
    }
    text += decoder.decode(value, { stream: true })
  }
}

/** MonPhy AI: handleAi writes into a stream that the browser reads as it arrives. */
async function ai(request: Request, env: Env, ctx: Ctx, cors: Record<string, string>, user?: Identity): Promise<Response> {
  const body = await readText(request, MAX_BODY_BYTES)
  if (body === null) return json(413, { error: 'too_large' }, cors)

  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>()
  const writer = writable.getWriter()
  const encoder = new TextEncoder()
  let started = false
  let respond!: (r: Response) => void
  const response = new Promise<Response>((resolve) => (respond = resolve))
  const sink: Sink = {
    start: (status, headers) => {
      started = true
      respond(new Response(readable, { status, headers: { ...headers, ...SECURITY, ...cors } }))
    },
    write: (text) => {
      writer.write(encoder.encode(text)).catch(() => undefined) // browser left: nothing to do
    },
    end: () => {
      writer.close().catch(() => undefined)
    },
  }
  const run = handleAi({ authorization: request.headers.get('authorization') ?? undefined, user, body, signal: request.signal }, sink, { ...defaultDeps, verify: verifier(env), allow: (id) => allowed(env.RATE_AI, id) })
    .catch((e) => {
      logError('ai', e)
      if (started) writer.close().catch(() => undefined)
    })
    .finally(() => {
      if (!started) respond(json(500, { error: 'server_error' }, cors))
    })
  ctx.waitUntil(run) // keep streaming after the Response is returned
  return response
}

/** POST: a checked Google token becomes a session cookie. DELETE: sign out on this device. */
async function session(request: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  if (request.method !== 'POST' && request.method !== 'DELETE') return json(405, { error: 'method_not_allowed' }, cors)
  if (!isOwnOrigin(request)) return json(403, { error: 'forbidden' }, cors)
  try {
    const old = sessionCookie(request)
    if (request.method === 'DELETE') {
      if (old) await deleteSession(env.DB, old)
      return json(200, { ok: true }, { ...cors, 'set-cookie': CLEAR_COOKIE })
    }
    const token = bearerToken(request.headers.get('authorization') ?? undefined)
    if (!token) return json(401, { error: 'unauthorized' }, cors)
    let user: Identity
    try {
      user = await verifier(env)(token)
    } catch {
      return json(403, { error: 'forbidden' }, cors)
    }
    if (old) await deleteSession(env.DB, old)
    return json(200, { ok: true }, { ...cors, 'set-cookie': await createSession(env.DB, user.sub) })
  } catch (e) {
    logError('session', e)
    return json(500, { error: 'server_error' }, cors)
  }
}

async function api(request: Request, env: Env, ctx: Ctx, path: string): Promise<Response> {
  const cors = corsHeaders(request, env)
  const method = request.method
  if (method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (path === '/health') return json(200, { ok: true }, cors)
  const tooMany = () => json(429, { error: 'busy' }, { ...cors, 'retry-after': '60' })
  if (!(await allowed(env.RATE_ADDRESS, request.headers.get('cf-connecting-ip') ?? 'unknown'))) return tooMany()
  if (path === '/session') return session(request, env, cors)

  // A session cookie counts only when no Google token is sent
  let user: Identity | undefined
  const id = request.headers.has('authorization') ? null : sessionCookie(request)
  if (id) {
    if (method !== 'GET' && !isOwnOrigin(request)) return json(403, { error: 'forbidden' }, cors)
    const found = await readSession(env.DB, id)
    if (!found) return json(401, { error: 'unauthorized' }, { ...cors, 'set-cookie': CLEAR_COOKIE })
    user = { sub: found.userId, email: '' }
    if (found.setCookie) cors['set-cookie'] = found.setCookie // the 30 days start again
  }

  if (path === '/ai' || path === '/ai/') return method === 'POST' ? ai(request, env, ctx, cors, user) : json(405, { error: 'method_not_allowed' }, cors)

  const route = `${method} ${path}`
  const known = ['GET /images', 'GET /formulas', 'GET /progress', 'PUT /progress', 'GET /usage', 'DELETE /account', 'POST /report']
  if (!known.includes(route)) return json(404, { error: 'not_found' }, cors)

  if (!user) {
    const token = bearerToken(request.headers.get('authorization') ?? undefined)
    if (!token) return json(401, { message: 'Unauthorized' }, cors)
    try {
      user = await verifier(env)(token)
    } catch {
      return json(403, { message: 'Forbidden' }, cors) // never log the token
    }
  }

  if (!(await allowed(env.RATE_STUDENT, user.sub))) return tooMany()

  const q = Object.fromEntries(new URL(request.url).searchParams)
  try {
    switch (route) {
      case 'GET /images': {
        const p = parseImagesQuery(q)
        if (!p.ok) return badRequest(p.message)
        return json(200, imagesView(await imageRows(env.DB, p.grade), p.topic, config.imagesBaseUrl), { ...CACHEABLE, ...cors })
      }
      case 'GET /formulas': {
        if (q.topic !== undefined && !isSlug(q.topic)) return badRequest('topic is not valid')
        return json(200, formulasView(await formulaRows(env.DB, q.topic)), { ...CACHEABLE, ...cors })
      }
      case 'GET /progress':
        return json(200, progressView(await getProgress(env.DB, user.sub)), cors)
      case 'PUT /progress': {
        const raw = await readText(request, MAX_PROGRESS_BYTES * 2)
        const parsed = parseProgressUpdate(raw ?? undefined)
        if (!parsed.ok) return badRequest(raw === null ? 'Body too large' : parsed.message)
        const now = new Date().toISOString()
        return json(200, progressView(await updateProgress(env.DB, user.sub, parsed.value, now), now), cors)
      }
      case 'POST /report': {
        const parsed = parseReport(await readText(request, MAX_REPORT_BYTES))
        if (!parsed.ok) return json(400, { error: 'bad_request', message: parsed.message }, cors)
        return (await saveReport(env.DB, user.sub, parsed.value)) ? json(200, { ok: true }, cors) : json(429, { error: 'limit' }, cors)
      }
      case 'DELETE /account': // "Delete my account"
        await deleteProgress(env.DB, user.sub)
        await forgetUsage(env.DB, user.sub) // all but the free count and a paid plan, under a scrambled ID
        await deleteUserSessions(env.DB, user.sub) // signed out on every device
        return json(200, { deleted: true }, { ...cors, 'set-cookie': CLEAR_COOKIE })
      default: // GET /usage
        return json(200, await getUsage(user.sub), cors)
    }
  } catch (e) {
    logError(route, e)
    return json(500, { error: 'server_error', message: 'Something went wrong. Please try again.' }, cors)
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    loadConfig(env)
    setUsageStore(d1UsageStore(env.DB))
    const { pathname } = new URL(request.url)
    if (pathname === '/api' || pathname.startsWith('/api/')) return api(request, env, ctx, pathname.slice(4) || '/')
    return env.ASSETS ? env.ASSETS.fetch(request) : json(404, { error: 'not_found' })
  },

  /** Daily (wrangler.jsonc "triggers"): delete counters and sessions that no longer matter. */
  async scheduled(_event: unknown, env: Env) {
    await deleteExpiredSessions(env.DB, Math.floor(Date.now() / 1000))
    await deleteExpiredUsage(env.DB, Math.floor(Date.now() / 1000))
    await deleteExpiredReports(env.DB, Math.floor(Date.now() / 1000))
  },
}
