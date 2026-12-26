/**
 * MonPhy AI: one request from the app → check who it is → check the allowance → ask Gemini →
 * stream the answer back. Used by the Lambda (function URL, streaming) and the local server.
 *
 * Response:
 *   errors before the answer: normal HTTP status + JSON { error, message?, usage? }
 *     401 no token · 403 bad token · 400 bad request · 429 limit / plan_required / free_cap / budget · 503 not configured
 *   the answer: 200 text/event-stream, events "data: {json}\n\n":
 *     { t: "text piece" } … then { done: true, usage } or { error: "blocked" | "server" | … }
 *
 * Never logged: tokens, questions, answers, photos, keys. Logged: token COUNTS for cost tracking.
 */
import { bearerToken, verifyGoogleIdToken, type Identity } from '../lib/auth'
import { env } from '../lib/env'
import { AiError, noTokens, streamGemini, type GenerateRequest, type StreamFn } from './gemini'
import { fixLetters } from './letters'
import { animationPrompt, buildSystemInstruction, diagramPrompt, ONE_PROBLEM_RULE, VISUAL_SYSTEM } from './prompts'
import { parseAiRequest, type AiRequest } from './request'
import { costMicros, estimateTokens, microsToMongo } from './pricing'
import { routeChat, type Route } from './router/router'
import { addCost, getPlan, getUsage, reserve, type Meter } from './usage'

export interface Sink {
  /** Send the status line and headers (once, before any write). */
  start(status: number, headers: Record<string, string>): void
  write(text: string): void
  end(): void
}

export type Deps = {
  /** Short-term limit per student (Cloudflare: cf/rateLimit.ts). Missing = no such limit. */
  allow?: (userId: string) => Promise<boolean>
  verify: (token: string) => Promise<Identity>
  stream: StreamFn
  now: () => Date
  /** For tests: how long the best model may take before its first text (default from env). */
  firstTextTimeoutMs?: number
}

class FirstTextTimeout extends Error {}

/** The first piece of the answer, or give up after `ms` (then the request is cancelled). */
function firstWithin<T>(p: Promise<T>, ms: number, ctrl: AbortController): Promise<T> {
  if (!(ms > 0)) return p
  let timer: ReturnType<typeof setTimeout>
  return Promise.race([
    p,
    new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        ctrl.abort()
        reject(new FirstTextTimeout('first text too slow'))
      }, ms)
    }),
  ]).finally(() => clearTimeout(timer))
}

/** Overloaded, rate-limited, retired or too slow: try the standard model instead. */
const shouldFallBack = (e: unknown) =>
  e instanceof FirstTextTimeout || (e instanceof AiError && (e.kind === 'server' || e.kind === 'quota' || e.kind === 'model-unavailable' || e.kind === 'network'))

export const defaultDeps: Deps = {
  verify: (token) => verifyGoogleIdToken(token, env.googleClientId),
  stream: (req, signal, seen) => streamGemini(req, signal, undefined, seen),
  now: () => new Date(),
}

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
const STREAM_HEADERS = { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }

function sendJson(sink: Sink, status: number, body: unknown) {
  sink.start(status, JSON_HEADERS)
  sink.write(JSON.stringify(body))
  sink.end()
}

const MAX_TOKENS = { answer: 3072, steps: 3072, full: 4096 } as const
/** Free plan: enough for one problem, not for a whole test in one photo. */
const MAX_TOKENS_FREE = { answer: 1536, steps: 1536, full: 2048 } as const

export const meterFor = (r: AiRequest): Meter => (r.kind === 'animation' ? 'animation' : 'question')

/** The exact Gemini request for an app request (the system prompt is always built here). */
export function buildGeminiRequest(r: AiRequest, best: boolean, free = false): GenerateRequest {
  const model = best ? env.bestModel : env.standardModel
  if (r.kind === 'chat') {
    const system = buildSystemInstruction(r.grade, r.difficulty, r.style)
    return {
      model,
      contents: r.contents,
      systemInstruction: free ? `${system}\n\n${ONE_PROBLEM_RULE}` : system,
      temperature: 0.4,
      // shorter styles → shorter, cheaper answers (thinking tokens count here too)
      maxOutputTokens: (free ? MAX_TOKENS_FREE : MAX_TOKENS)[r.style],
    }
  }
  const prompt = r.kind === 'diagram' ? diagramPrompt(r.topic, r.lang) : animationPrompt(r.topic, r.lang)
  return {
    model,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    systemInstruction: VISUAL_SYSTEM,
    temperature: 0.3,
    maxOutputTokens: r.kind === 'diagram' ? 8192 : 12000,
  }
}

function log(entry: Record<string, unknown>) {
  console.log(JSON.stringify({ level: 'info', where: 'ai', ...entry }))
}
function logError(e: unknown) {
  const err = e as { name?: string; message?: string; kind?: string; status?: number }
  console.error(JSON.stringify({ level: 'error', where: 'ai', name: err?.name, kind: err?.kind, status: err?.status, message: err?.message }))
}

export async function handleAi(input: { authorization?: string; user?: Identity; body?: string; signal?: AbortSignal }, sink: Sink, deps: Deps = defaultDeps) {
  // 1. Who is asking (same rules as the API authorizer; `user` = the Worker already checked a session cookie)
  let user = input.user
  if (!user) {
    const token = bearerToken(input.authorization)
    if (!token) return sendJson(sink, 401, { error: 'unauthorized' })
    try {
      user = await deps.verify(token)
    } catch {
      return sendJson(sink, 403, { error: 'forbidden' })
    }
  }

  // Too many at once (a script, or a stuck button): stop before anything is counted or paid for
  if (deps.allow && !(await deps.allow(user.sub))) return sendJson(sink, 429, { error: 'busy' })

  // 2. What they ask
  const parsed = parseAiRequest(input.body)
  if (!parsed.ok) return sendJson(sink, 400, { error: 'bad_request', message: parsed.message })
  const req = parsed.value
  const meter = meterFor(req)

  // 3. Smart model choice: is it an easy question? (only matters on Pro/Max; free always uses standard)
  const route: Route | null = req.kind === 'chat' && env.smartRouting ? routeChat(req.contents) : null

  // 4. Take one from their allowance
  const now = deps.now()
  let refund: () => Promise<void>
  let giveBackBest: () => Promise<void>
  let planId: string
  let until: string | null
  let best: boolean
  try {
    const current = await getPlan(user.sub, now)
    const plan = current.plan
    planId = plan.id
    until = current.until
    const r = await reserve(user.sub, plan, meter, now, { wantBest: route ? route.hard : true, until })
    if (!r.ok) return sendJson(sink, 429, { error: r.reason, usage: await getUsage(user.sub, now) })
    refund = r.refund
    giveBackBest = r.refundBest
    best = r.best
  } catch (e) {
    logError(e)
    return sendJson(sink, 500, { error: 'server_error' })
  }

  // 5. Ask Gemini and stream the answer. If the best model is overloaded or too slow to start,
  //    answer with the standard model instead (and give the best-model share back).
  const started = Date.now()
  const attempts = best ? [buildGeminiRequest(req, true), buildGeminiRequest(req, false)] : [buildGeminiRequest(req, false, planId === 'free')]
  let sentText = false
  let streamStarted = false
  const event = (data: unknown) => sink.write(`data: ${JSON.stringify(data)}\n\n`)
  const begin = () => {
    if (!streamStarted) {
      sink.start(200, STREAM_HEADERS)
      streamStarted = true
    }
  }
  try {
    for (let i = 0; i < attempts.length; i++) {
      const gen = attempts[i]
      const canFallBack = i < attempts.length - 1
      const ctrl = new AbortController()
      const stopIfClosed = () => ctrl.abort()
      input.signal?.addEventListener('abort', stopIfClosed)
      const attemptStarted = Date.now()
      const seen = noTokens()
      const corrections = noTokens()
      let counted = false
      try {
        const raw = deps.stream(gen, ctrl.signal, seen)
        const it = req.kind === 'chat' ? fixLetters(raw, deps.stream, ctrl.signal, corrections) : raw
        let step = await (canFallBack ? firstWithin(it.next(), deps.firstTextTimeoutMs ?? env.firstTextTimeoutMs, ctrl) : it.next())
        for (;;) {
          if (step.done) {
            begin()
            if (!sentText) await refund() // empty answer: don't charge the student
            const cost = costMicros(gen.model, step.value)
            const costMongo = microsToMongo(cost, env.mntPerUsd)
            counted = true
            await addCost(user.sub, costMongo, now, until)
            event({ done: true, usage: await getUsage(user.sub, deps.now()) })
            log({ kind: req.kind, model: gen.model, plan: planId, fallback: i > 0, pHard: route ? Math.round(route.p * 100) / 100 : undefined, ms: Date.now() - started, costUsd: cost / 1e6, costMnt: costMongo / 100, ...step.value })
            break
          }
          begin()
          sentText = true
          event({ t: step.value })
          step = await it.next()
        }
        break
      } catch (e) {
        // Stopped, cut off or too slow: Google still charges for what it did, so it counts for the budget
        if (!counted) {
          const used = seen.prompt === 0 && ctrl.signal.aborted ? estimateTokens(gen, Date.now() - attemptStarted) : seen
          const cost = costMicros(gen.model, used) + costMicros(env.standardModel, corrections)
          const costMongo = microsToMongo(cost, env.mntPerUsd)
          await addCost(user.sub, costMongo, now, until).catch(logError)
          if (cost > 0) log({ kind: req.kind, model: gen.model, plan: planId, stopped: true, ms: Date.now() - attemptStarted, costUsd: cost / 1e6, costMnt: costMongo / 100, ...used })
        }
        if (canFallBack && !sentText && !input.signal?.aborted && shouldFallBack(e)) {
          log({ kind: req.kind, model: gen.model, plan: planId, fallbackBecause: e instanceof AiError ? e.kind : 'timeout' })
          await giveBackBest()
          continue
        }
        throw e
      } finally {
        input.signal?.removeEventListener('abort', stopIfClosed)
      }
    }
  } catch (e) {
    logError(e)
    if (!sentText) await refund()
    const kind = e instanceof AiError ? e.kind : 'server'
    if (!streamStarted) {
      const status = kind === 'config' ? 503 : kind === 'blocked' ? 422 : kind === 'quota' ? 503 : 502
      return sendJson(sink, status, { error: kind === 'quota' ? 'busy' : kind })
    }
    event({ error: kind === 'quota' ? 'busy' : kind })
  }
  sink.end()
}
