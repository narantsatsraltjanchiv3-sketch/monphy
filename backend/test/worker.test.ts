/**
 * Cloudflare Worker + D1, tested on a real SQLite database (node:sqlite) with the real migration and the
 * real content seed. Gemini is faked (no network, no key).
 */
import { readFileSync } from 'node:fs'
import { DatabaseSync, type SQLInputValue } from 'node:sqlite'
import worker, { type Env } from '../src/cf/worker'
import { seedSql } from '../src/cf/seedSql'
import { d1UsageStore, deleteExpiredUsage, type D1Like, type D1Stmt } from '../src/store/d1'
import { dynamoUsageStore } from '../src/store/dynamo'
import { setUsageStore } from '../src/store/usageStore'
import { monthKey } from '../src/ai/plans'

function fakeD1(): D1Like & { sqlite: DatabaseSync } {
  const sqlite = new DatabaseSync(':memory:')
  sqlite.exec(readFileSync(new URL('../cf/migrations/0001_init.sql', import.meta.url), 'utf8'))
  const stmt = (sql: string, params: unknown[] = []): D1Stmt => {
    for (const p of params) if (p === undefined) throw new Error('D1_TYPE_ERROR: undefined is not supported') // like real D1
    const values = params as SQLInputValue[]
    return {
      bind: (...v) => stmt(sql, v),
      first: async <T,>() => (sqlite.prepare(sql).get(...values) as T | undefined) ?? null,
      all: async <T,>() => ({ results: sqlite.prepare(sql).all(...values) as T[] }),
      run: async () => sqlite.prepare(sql).run(...values),
    }
  }
  return { sqlite, prepare: (sql) => stmt(sql), batch: async (list) => Promise.all(list.map((s) => s.run())) }
}

const TOKEN = 't'.repeat(40)
const TEST_SUB = '100000000000000000001'
let db: ReturnType<typeof fakeD1>
let env: Env
let pending: Promise<unknown>[]
const ctx = { waitUntil: (p: Promise<unknown>) => void pending.push(p) }
const call = (path: string, init: RequestInit & { token?: string | null } = {}) => {
  const headers = new Headers(init.headers)
  if (init.token !== null) headers.set('authorization', `Bearer ${init.token ?? TOKEN}`)
  return worker.fetch(new Request(`https://monphy.test${path}`, { ...init, headers }), env, ctx)
}
const KEYS = ['GOOGLE_CLIENT_ID', 'MONPHY_LOCAL', 'LOCAL_TEST_TOKEN', 'GEMINI_API_KEY', 'AI_GLOBAL_FREE_DAILY_LIMIT', 'AI_SMART_ROUTING', 'ALLOWED_ORIGINS']

beforeEach(() => {
  db = fakeD1()
  db.sqlite.exec(seedSql())
  pending = []
  env = { DB: db, MONPHY_LOCAL: '1', LOCAL_TEST_TOKEN: TOKEN, GEMINI_API_KEY: 'test-key', AI_GLOBAL_FREE_DAILY_LIMIT: '0', ALLOWED_ORIGINS: 'http://localhost:5173' }
})
afterEach(() => {
  for (const k of KEYS) delete process.env[k]
  vi.unstubAllGlobals()
  setUsageStore(dynamoUsageStore) // the other test files use the AWS store
})

describe('routing and sign-in (same rules as API Gateway + authorizer)', () => {
  test('health needs no token; unknown routes are 404; the app is served for other paths', async () => {
    expect(await (await call('/api/health', { token: null })).json()).toEqual({ ok: true })
    expect((await call('/api/nope')).status).toBe(404)
    env.ASSETS = { fetch: async () => new Response('<html>app</html>') }
    expect(await (await call('/formulas/optics', { token: null })).text()).toBe('<html>app</html>')
  })

  test('no token → 401, bad token → 403, and the test token works only with MONPHY_LOCAL=1', async () => {
    expect((await call('/api/formulas', { token: null })).status).toBe(401)
    expect((await call('/api/formulas', { token: 'x'.repeat(40) })).status).toBe(403)
    env.MONPHY_LOCAL = undefined
    expect((await call('/api/formulas')).status).toBe(403)
  })

  test('CORS only for allowed origins (local Vite dev)', async () => {
    const ok = await call('/api/health', { token: null, headers: { origin: 'http://localhost:5173' } })
    expect(ok.headers.get('access-control-allow-origin')).toBe('http://localhost:5173')
    const other = await call('/api/health', { token: null, headers: { origin: 'https://evil.example' } })
    expect(other.headers.get('access-control-allow-origin')).toBeNull()
  })
})

describe('content from D1', () => {
  test('formulas: all topics in order, with formulas; one topic; bad topic → 400', async () => {
    const all = await (await call('/api/formulas')).json()
    expect(all.topics.length).toBeGreaterThanOrEqual(12)
    expect(all.formulas.length).toBeGreaterThan(50)
    const first = all.topics[0].id
    const one = await (await call(`/api/formulas?topic=${first}`)).json()
    expect(one.topics.map((t: { id: string }) => t.id)).toEqual([first])
    expect(one.formulas.every((f: { topicId: string }) => f.topicId === first)).toBe(true)
    expect((await call('/api/formulas?topic=Bad Topic')).status).toBe(400)
  })

  test('images: by grade, cacheable, src kept (files are static assets); bad grade → 400', async () => {
    const res = await call('/api/images?grade=7')
    expect(res.headers.get('cache-control')).toContain('max-age=300')
    const data = await res.json()
    expect(data.images.length).toBeGreaterThan(0)
    expect(data.images.every((i: { grade: number; src: string }) => i.grade === 7 && i.src)).toBe(true)
    expect((await call('/api/images?grade=13')).status).toBe(400)
    expect((await call('/api/images?topic=motion')).status).toBe(400)
  })
})

describe('progress in D1', () => {
  test('empty at first; favorites and lastOpened are saved separately; keys and junk are refused', async () => {
    expect(await (await call('/api/progress')).json()).toEqual({ favorites: [], lastOpened: null, updatedAt: null })
    const put = (body: unknown) => call('/api/progress', { method: 'PUT', body: JSON.stringify(body) })
    expect((await (await put({ favorites: ['newton-2', 'newton-2', 'ohm'] })).json()).favorites).toEqual(['newton-2', 'ohm'])
    const after = await (await put({ lastOpened: { kind: 'formula', id: 'ohm' } })).json()
    expect(after.favorites).toEqual(['newton-2', 'ohm']) // not wiped by the second update
    expect(after.lastOpened).toMatchObject({ kind: 'formula', id: 'ohm' })
    expect((await (await call('/api/progress')).json()).lastOpened.id).toBe('ohm')
    expect((await put({ favorites: ['AIza' + 'x'.repeat(35)] })).status).toBe(400)
    expect((await put({ hack: 1 })).status).toBe(400)
  })
})

describe('delete my account', () => {
  test('DELETE /api/account removes this student\'s progress, plan, counters and cost, and nobody else\'s', async () => {
    const store = d1UsageStore(db)
    await call('/api/progress', { method: 'PUT', body: JSON.stringify({ favorites: ['ohm'] }) })
    await store.put(TEST_SUB, 'plan', { plan: 'pro', until: '2099-01-01T00:00:00.000Z' })
    await store.add(TEST_SUB, 'm#2026-12', 500, 4_102_444_800)
    await store.increment(TEST_SUB, 'q#2026-12-16', 10)
    await store.put('someone-else', 'plan', { plan: 'max', until: '2099-01-01T00:00:00.000Z' })
    const count = (user: string) =>
      (db.sqlite.prepare('SELECT (SELECT COUNT(*) FROM ai_usage WHERE user_id = ?1) + (SELECT COUNT(*) FROM progress WHERE user_id = ?1) AS n').get(user) as { n: number }).n
    expect(count(TEST_SUB)).toBe(4)

    expect((await call('/api/account', { method: 'DELETE', token: null })).status).toBe(401)
    expect((await call('/api/account', { method: 'DELETE', token: 'x'.repeat(40) })).status).toBe(403)
    expect(count(TEST_SUB)).toBe(4) // nothing deleted without a valid sign-in

    const res = await call('/api/account', { method: 'DELETE' })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ deleted: true })
    expect(count(TEST_SUB)).toBe(0)
    expect(count('someone-else')).toBe(1)
    expect((await (await call('/api/usage')).json()).plan).toBe('free') // back to a fresh free account
    expect((await call('/api/account', { method: 'GET' })).status).toBe(404)
  })

  test('the browser may send DELETE from the app', async () => {
    const res = await call('/api/account', { method: 'OPTIONS', token: null, headers: { origin: 'http://localhost:5173' } })
    expect(res.headers.get('access-control-allow-methods')).toContain('DELETE')
  })
})

describe('D1 usage store', () => {
  test('counts atomically up to the limit, refunds never go below 0, costs add up, plan row round-trips', async () => {
    const s = d1UsageStore(db)
    expect(await s.increment('u', 'q#d', 2, 100)).toBe(1)
    expect(await s.increment('u', 'q#d', 2)).toBe(2)
    expect(await s.increment('u', 'q#d', 2)).toBeNull() // at the limit
    expect((await s.get('u', 'q#d'))?.n).toBe(2)
    await s.decrement('u', 'q#d')
    await s.decrement('u', 'q#d')
    await s.decrement('u', 'q#d')
    expect((await s.get('u', 'q#d'))?.n).toBe(0)
    await s.add('u', 'c#m', 250, 100)
    await s.add('u', 'c#m', 50, 100)
    expect((await s.get('u', 'c#m'))?.n).toBe(300)
    await s.put('u', 'plan', { plan: 'pro', until: '2099-01-01T00:00:00.000Z', note: undefined })
    expect(await s.get('u', 'plan')).toEqual({ plan: 'pro', until: '2099-01-01T00:00:00.000Z' })
    expect(await s.get('u', 'nothing')).toBeNull()
  })

  test('the daily cleanup deletes only expired counters', async () => {
    const s = d1UsageStore(db)
    await s.increment('u', 'old', 5, 100)
    await s.increment('u', 'new', 5, 999)
    await s.put('u', 'plan', { plan: 'max', until: null })
    await deleteExpiredUsage(db, 500)
    expect(await s.get('u', 'old')).toBeNull()
    expect(await s.get('u', 'new')).not.toBeNull()
    expect(await s.get('u', 'plan')).not.toBeNull()
  })
})

describe('MonPhy AI on the Worker', () => {
  const geminiCalls: string[] = []
  beforeEach(() => {
    geminiCalls.length = 0
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        geminiCalls.push(String(url))
        const events = [
          { candidates: [{ content: { parts: [{ text: 'Хурд = ' }] } }] },
          { candidates: [{ content: { parts: [{ text: '8 м/с' }] }, finishReason: 'STOP' }], usageMetadata: { promptTokenCount: 40, candidatesTokenCount: 5 } },
        ]
        return new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(''), { status: 200 })
      }),
    )
  })
  const ask = (text: string) =>
    call('/api/ai', { method: 'POST', body: JSON.stringify({ kind: 'chat', grade: 8, difficulty: 'medium', contents: [{ role: 'user', parts: [{ text }] }] }) })

  test('streams the answer, counts the question in D1, and stops at the free limit (10 a day)', async () => {
    const res = await ask('Гүйгч 400 м-ийг 50 с-д гүйв. Дундаж хурдыг ол.')
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/event-stream')
    const text = await res.text()
    await Promise.all(pending)
    expect(text).toContain('"t":"Хурд = "')
    expect(text).toContain('"done":true')
    expect(geminiCalls[0]).toContain('gemini-3.5-flash-lite') // free plan: standard model
    const usage = await (await call('/api/usage')).json()
    expect(usage.questions).toMatchObject({ used: 1, limit: 10 })

    for (let i = 0; i < 9; i++) await (await ask('Хурд гэж юу вэ?')).text()
    const over = await ask('Нэг асуулт')
    expect(over.status).toBe(429)
    expect((await over.json()).error).toBe('limit')
  })

  test('Pro: an easy question goes to the cheaper model, a hard one to the best model (smart model choice)', async () => {
    await d1UsageStore(db).put(TEST_SUB, 'plan', { plan: 'pro', until: '2099-01-01T00:00:00.000Z' })
    await (await ask('Хурд гэж юу вэ?')).text()
    await (await ask('a) Чулууг 20 м/с хурдтай 30° өнцгөөр шидэв. Хамгийн их өндөр, нислэгийн хугацаа, хол зай ба буух үеийн хурдыг ол. b) 45° үед хэд вэ?')).text()
    expect(geminiCalls[0]).toContain('gemini-3.5-flash-lite')
    expect(geminiCalls[1]).toContain('gemini-3.8-flash')
  })

  test('Pro with 10 000₮ used this month → 429 "budget", Gemini not called; next month it answers again', async () => {
    await d1UsageStore(db).put(TEST_SUB, 'plan', { plan: 'pro', until: '2099-01-01T00:00:00.000Z' })
    const month = monthKey(new Date())
    await d1UsageStore(db).add(TEST_SUB, `m#${month}`, 1_000_000, 4_102_444_800) // 10 000₮ in мөнгө
    const res = await ask('Хурд гэж юу вэ?')
    expect(res.status).toBe(429)
    const body = await res.json()
    expect(body.error).toBe('budget')
    expect(body.usage.budget).toMatchObject({ used: 1_000_000, limit: 1_000_000 })
    expect(geminiCalls).toHaveLength(0)
    // a new month starts from 0: last month's row doesn't count
    db.sqlite.prepare('UPDATE ai_usage SET sk = ?1 WHERE sk = ?2').run('m#2000-01', `m#${month}`)
    expect((await ask('Хурд гэж юу вэ?')).status).toBe(200)
  })

  test('no token → 401 before Gemini is called; bad body → 400', async () => {
    const res = await call('/api/ai', { method: 'POST', token: null, body: '{}' })
    expect(res.status).toBe(401)
    expect((await call('/api/ai', { method: 'POST', body: '{"kind":"nope"}' })).status).toBe(400)
    expect(geminiCalls).toHaveLength(0)
  })
})
