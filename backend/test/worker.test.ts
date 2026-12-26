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
import { monthKey, paidMonth, PLAN_MONTH_DAYS, PLANS } from '../src/ai/plans'
import { addCost, getPlan, getUsage, reserve, setPlan } from '../src/ai/usage'

function fakeD1(): D1Like & { sqlite: DatabaseSync } {
  const sqlite = new DatabaseSync(':memory:')
  for (const f of ['0001_init', '0002_sessions', '0003_reports']) sqlite.exec(readFileSync(new URL(`../cf/migrations/${f}.sql`, import.meta.url), 'utf8'))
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

describe('security', () => {
  /** Like Cloudflare's limiter: `max` calls per key, then no. */
  const limiter = (max: number) => {
    const seen = new Map<string, number>()
    return {
      seen,
      limit: async ({ key }: { key: string }) => {
        seen.set(key, (seen.get(key) ?? 0) + 1)
        return { success: seen.get(key)! <= max }
      },
    }
  }

  test('the live server (no MONPHY_LOCAL) lets no other address in, not even localhost', async () => {
    env.MONPHY_LOCAL = undefined
    const res = await call('/api/health', { token: null, headers: { origin: 'http://localhost:5173' } })
    expect(res.headers.get('access-control-allow-origin')).toBeNull()
  })

  test('every API answer has the security headers', async () => {
    for (const res of [await call('/api/health', { token: null }), await call('/api/usage', { token: null }), await call('/api/usage'), await call('/api/ai', { method: 'POST', body: '{}' })]) {
      expect(res.headers.get('content-security-policy')).toContain("frame-ancestors 'none'")
      expect(res.headers.get('x-frame-options')).toBe('DENY')
      expect(res.headers.get('strict-transport-security')).toContain('max-age=')
      expect(res.headers.get('x-content-type-options')).toBe('nosniff')
    }
  })

  test('too many calls from one address → 429 before the token is even checked', async () => {
    env.RATE_ADDRESS = limiter(2)
    const from = (ip: string) => call('/api/usage', { token: 'x'.repeat(40), headers: { 'cf-connecting-ip': ip } })
    expect([(await from('1.1.1.1')).status, (await from('1.1.1.1')).status]).toEqual([403, 403])
    const res = await from('1.1.1.1')
    expect(res.status).toBe(429)
    expect(res.headers.get('retry-after')).toBe('60')
    expect((await from('2.2.2.2')).status).toBe(403) // another address is not affected
  })

  test('too many calls from one student → 429', async () => {
    env.RATE_STUDENT = limiter(1)
    expect((await call('/api/usage')).status).toBe(200)
    expect((await call('/api/usage')).status).toBe(429)
  })

  test('too many AI questions at once → 429 "busy", and no question is used up', async () => {
    const rate = limiter(0)
    env.RATE_AI = rate
    const gemini = vi.fn()
    vi.stubGlobal('fetch', gemini)
    const body = JSON.stringify({ kind: 'chat', grade: 9, difficulty: 'medium', contents: [{ role: 'user', parts: [{ text: 'F = ma?' }] }] })
    const res = await call('/api/ai', { method: 'POST', body })
    expect(res.status).toBe(429)
    expect(await res.json()).toEqual({ error: 'busy' })
    expect([...rate.seen.keys()]).toEqual([TEST_SUB])
    expect(gemini).not.toHaveBeenCalled()
    expect((await (await call('/api/usage')).json()).questions.used).toBe(0)
  })

  test('a broken limiter does not lock students out', async () => {
    env.RATE_STUDENT = { limit: async () => Promise.reject(new Error('down')) }
    expect((await call('/api/usage')).status).toBe(200)
  })

  test('a body that hides its size is cut off at the limit', async () => {
    let sent = 0
    const body = new ReadableStream<Uint8Array>({
      pull(c) {
        sent++
        if (sent > 100) c.close()
        else c.enqueue(new Uint8Array(1024 * 1024).fill(97))
      },
    })
    const res = await call('/api/ai', { method: 'POST', body, duplex: 'half' } as RequestInit)
    expect(res.status).toBe(413)
    expect(sent).toBeLessThan(12)
  })

  test('only the 10 newest sign-ins of a student are kept', async () => {
    for (let i = 0; i < 12; i++) await call('/api/session', { method: 'POST', headers: { origin: 'https://monphy.test' } })
    expect(db.sqlite.prepare('SELECT count(*) n FROM sessions').get()).toEqual({ n: 10 })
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

describe('stay signed in (session cookie)', () => {
  const ORIGIN = 'https://monphy.test'
  const start = async () => {
    const res = await call('/api/session', { method: 'POST', headers: { origin: ORIGIN } })
    expect(res.status).toBe(200)
    return res.headers.get('set-cookie')!
  }
  /** Like a browser after a reload: the cookie, no Google token. */
  const withCookie = (setCookie: string, path: string, init: RequestInit = {}) =>
    call(path, { ...init, token: null, headers: { cookie: `other=1; ${setCookie.split(';')[0]}`, origin: ORIGIN, ...(init.headers as Record<string, string>) } })
  const rows = () => db.sqlite.prepare('SELECT * FROM sessions').all() as { id_hash: string; user_id: string; expires_at: number }[]
  afterEach(() => {
    vi.useRealTimers()
  })

  test('a checked Google token gives a safe cookie; only its hash is stored', async () => {
    const c = await start()
    expect(c).toMatch(/^__Host-monphy=[a-f0-9]{64}; Max-Age=2592000; Path=\/; Secure; HttpOnly; SameSite=Strict$/)
    expect(rows()).toHaveLength(1)
    expect(rows()[0].user_id).toBe(TEST_SUB)
    expect(JSON.stringify(rows())).not.toContain(c.split(';')[0].split('=')[1])
    expect((await call('/api/session', { method: 'POST', token: null, headers: { origin: ORIGIN } })).status).toBe(401)
    expect((await call('/api/session', { method: 'POST', token: 'x'.repeat(40), headers: { origin: ORIGIN } })).status).toBe(403)
    expect(rows()).toHaveLength(1)
  })

  test('the cookie alone works for reading and saving, as the same student', async () => {
    const c = await start()
    expect((await withCookie(c, '/api/progress', { method: 'PUT', body: JSON.stringify({ favorites: ['ohm'] }) })).status).toBe(200)
    expect((await (await call('/api/progress')).json()).favorites).toEqual(['ohm'])
    expect((await withCookie(c, '/api/usage')).status).toBe(200)
  })

  test('the cookie works for MonPhy AI', async () => {
    const c = await start()
    vi.stubGlobal('fetch', async () => new Response('data: {"candidates":[{"content":{"parts":[{"text":"Сайн"}]}}]}\n\n'))
    const body = JSON.stringify({ kind: 'chat', grade: 8, difficulty: 'easy', contents: [{ role: 'user', parts: [{ text: 'q' }] }] })
    const res = await withCookie(c, '/api/ai', { method: 'POST', body })
    expect(res.status).toBe(200)
    expect(await res.text()).toContain('Сайн')
    expect((await call('/api/ai', { method: 'POST', body, token: null })).status).toBe(401)
  })

  test('another site cannot use it, and a made-up cookie is refused and removed', async () => {
    const c = await start()
    for (const origin of ['https://evil.example', 'http://localhost:5173', 'null']) {
      expect((await withCookie(c, '/api/progress', { method: 'PUT', body: '{"favorites":[]}', headers: { origin } })).status).toBe(403)
      expect((await withCookie(c, '/api/account', { method: 'DELETE', headers: { origin } })).status).toBe(403)
      expect((await withCookie(c, '/api/ai', { method: 'POST', body: '{}', headers: { origin } })).status).toBe(403)
      expect((await withCookie(c, '/api/session', { method: 'DELETE', headers: { origin } })).status).toBe(403)
    }
    expect(rows()).toHaveLength(1)
    const fake = await withCookie(`__Host-monphy=${'a'.repeat(64)}`, '/api/usage')
    expect(fake.status).toBe(401)
    expect(fake.headers.get('set-cookie')).toContain('Max-Age=0')
  })

  test('signing out ends it at once; signing in again replaces the old one', async () => {
    const c = await start()
    const again = await withCookie(c, '/api/session', { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` } })
    expect(rows()).toHaveLength(1)
    const c2 = again.headers.get('set-cookie')!
    expect((await withCookie(c, '/api/usage')).status).toBe(401)
    const out = await withCookie(c2, '/api/session', { method: 'DELETE' })
    expect(out.headers.get('set-cookie')).toContain('Max-Age=0')
    expect((await withCookie(c2, '/api/usage')).status).toBe(401)
  })

  test('30 days after the LAST use; the daily job deletes old ones', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-01T00:00:00Z') })
    const c = await start()
    expect((await withCookie(c, '/api/usage')).headers.get('set-cookie')).toBeNull() // same day: no extra write
    vi.setSystemTime(new Date('2027-01-21T00:00:00Z'))
    expect((await withCookie(c, '/api/usage')).headers.get('set-cookie')).toContain('Max-Age=2592000')
    vi.setSystemTime(new Date('2027-02-15T00:00:00Z')) // 45 days after sign-in, 25 after the last use
    expect((await withCookie(c, '/api/usage')).status).toBe(200)
    vi.setSystemTime(new Date('2027-03-18T00:00:00Z')) // 31 days without use
    expect((await withCookie(c, '/api/usage')).status).toBe(401)
    await worker.scheduled({}, env)
    expect(rows()).toHaveLength(0)
  })

  test('deleting the account signs out every device, and nobody else', async () => {
    const phone = await start()
    const laptop = await start()
    db.sqlite.prepare("INSERT INTO sessions VALUES ('x', 'someone-else', 4102444800)").run()
    expect((await withCookie(phone, '/api/account', { method: 'DELETE' })).status).toBe(200)
    expect((await withCookie(laptop, '/api/usage')).status).toBe(401)
    expect(rows().map((r) => r.user_id)).toEqual(['someone-else'])
  })
})

describe('report a mistake', () => {
  const good = { reason: 'wrong', grade: 10, style: 'answer', photo: false, question: 'Гүйдэл?', answer: '**Хариу:** 2 А' }
  const send = (body: unknown, init: { token?: string | null } = {}) => call('/api/report', { method: 'POST', body: JSON.stringify(body), ...init })
  const rows = () => db.sqlite.prepare('SELECT * FROM reports').all() as Record<string, unknown>[]

  test('saves the question and answer, and nothing about the student', async () => {
    expect((await send(good)).status).toBe(200)
    expect(rows()).toHaveLength(1)
    expect(rows()[0]).toMatchObject({ reason: 'wrong', grade: 10, style: 'answer', photo: 0, question: 'Гүйдэл?', answer: '**Хариу:** 2 А' })
    expect(JSON.stringify(rows()[0])).not.toContain(TEST_SUB)
    expect(Object.keys(rows()[0]).sort()).toEqual(['answer', 'day', 'expires_at', 'grade', 'id', 'photo', 'question', 'reason', 'style'])
  })

  test('needs sign-in; junk, keys, extra fields and huge bodies are refused', async () => {
    expect((await send(good, { token: null })).status).toBe(401)
    const bad = [{ ...good, reason: 'x' }, { ...good, grade: 13 }, { ...good, style: 'x' }, { ...good, photo: 'data' }, { ...good, answer: ' ' }, { ...good, email: 'a@b.c' }, { ...good, question: `AIza${'x'.repeat(35)}` }, { ...good, question: 'x'.repeat(70_000) }, [], null]
    for (const b of bad) expect((await send(b)).status, JSON.stringify(b)?.slice(0, 60)).toBe(400)
    expect(rows()).toHaveLength(0)
  })

  test('at most 10 a day for one student; the AI questions are not touched', async () => {
    for (let i = 0; i < 10; i++) expect((await send(good)).status).toBe(200)
    expect((await send(good)).status).toBe(429)
    expect(rows()).toHaveLength(10)
    expect((await (await call('/api/usage')).json()).questions.used).toBe(0)
  })

  test('the daily cleanup deletes reports after 90 days', async () => {
    await send(good)
    await worker.scheduled({}, env)
    expect(rows()).toHaveLength(1)
    db.sqlite.exec("UPDATE reports SET expires_at = strftime('%s', 'now') - 1")
    await worker.scheduled({}, env)
    expect(rows()).toHaveLength(0)
  })
})

describe('delete my account', () => {
  test('DELETE /api/account removes this student\'s progress, old plan, counters and cost, and nobody else\'s', async () => {
    const store = d1UsageStore(db)
    await call('/api/progress', { method: 'PUT', body: JSON.stringify({ favorites: ['ohm'] }) })
    await store.put(TEST_SUB, 'plan', { plan: 'pro', until: '2020-01-01T00:00:00.000Z' })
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
    expect((db.sqlite.prepare('SELECT COUNT(*) AS n FROM ai_usage').get() as { n: number }).n).toBe(1) // nothing kept under another name
    expect((await (await call('/api/usage')).json()).plan).toBe('free') // back to a fresh free account
    expect((await call('/api/account', { method: 'GET' })).status).toBe(404)
  })

  test('used free questions stay used after deleting the account and signing in again', async () => {
    const store = d1UsageStore(db)
    const key = `f#${monthKey(new Date())}`
    const later = Math.floor(Date.now() / 1000) + 40 * 86_400
    for (let i = 0; i < 10; i++) await store.increment(TEST_SUB, key, 10, later)
    expect((await call('/api/account', { method: 'DELETE' })).status).toBe(200)
    const kept = db.sqlite.prepare('SELECT user_id, sk, n, expires_at FROM ai_usage').all() as { user_id: string; expires_at: number }[]
    expect(kept).toMatchObject([{ sk: key, n: 10, expires_at: later }])
    expect(kept[0].user_id).toMatch(/^deleted:[0-9a-f]{64}$/)
    expect(JSON.stringify(kept)).not.toContain(TEST_SUB)
    expect((await (await call('/api/usage')).json()).questions).toMatchObject({ used: 10, limit: 10 })
    // deleting twice changes nothing, and it goes away by itself
    await call('/api/account', { method: 'DELETE' })
    expect((await (await call('/api/usage')).json()).questions.used).toBe(10)
    await call('/api/account', { method: 'DELETE' })
    await deleteExpiredUsage(db, later + 1)
    expect((await (await call('/api/usage')).json()).questions.used).toBe(0)
  })

  test('a paid plan and what was used of it come back; kept only until the plan ends, without the note', async () => {
    const store = d1UsageStore(db)
    const until = new Date(Date.now() + 20 * 86_400_000).toISOString()
    const end = Math.floor(Date.parse(until) / 1000)
    await store.put(TEST_SUB, 'plan', { plan: 'pro', until, note: 'paid by QPay #123' })
    await store.add(TEST_SUB, `m#${paidMonth(until, new Date()).key}`, 300_000, end + 86_400)
    await call('/api/account', { method: 'DELETE' })
    const plan = db.sqlite.prepare("SELECT data, expires_at FROM ai_usage WHERE sk = 'plan'").get() as { data: string; expires_at: number }
    expect(plan.expires_at).toBe(end)
    expect(plan.data).not.toContain('QPay')
    expect(await (await call('/api/usage')).json()).toMatchObject({ plan: 'pro', until, budget: { used: 300_000 } })
    expect(db.sqlite.prepare("SELECT user_id, expires_at FROM ai_usage WHERE sk = 'plan'").get()).toEqual({ user_id: TEST_SUB, expires_at: null })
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

  test('Pro with 10 000₮ used this paid month → 429 "budget", Gemini not called; next paid month it answers again', async () => {
    await d1UsageStore(db).put(TEST_SUB, 'plan', { plan: 'pro', until: '2099-01-01T00:00:00.000Z' })
    const month = paidMonth('2099-01-01T00:00:00.000Z', new Date()).key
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

describe('one payment = one budget', () => {
  const at = (s: string) => new Date(s)
  const spendAll = async (now: Date) => {
    const { plan, until } = await getPlan('42', now)
    let mnt = 0
    while (mnt < 100_000 && (await reserve('42', plan, 'question', now, { until })).ok) {
      await addCost('42', 50_000, now, until) // 500₮
      mnt += 500
    }
    return mnt
  }
  beforeEach(() => setUsageStore(d1UsageStore(db)))

  test('Pro bought on 20 December: the budget does not start again on 1 January', async () => {
    await setPlan('42', 'pro', '2027-01-20T04:00:00.000Z')
    expect(await spendAll(at('2026-12-20T04:00:00Z'))).toBe(10_000)
    expect(await spendAll(at('2027-01-10T04:00:00Z'))).toBe(0)
    const usage = await getUsage('42', at('2027-01-10T04:00:00Z'))
    expect(usage.budget).toMatchObject({ used: 1_000_000, limit: 1_000_000, resetsAt: '2027-01-20T04:00:00.000Z' })
    expect(usage.best.used).toBe(20)
    // paying again gives a new budget at once, even before the old month ends
    await setPlan('42', 'pro', '2027-02-10T05:00:00.000Z')
    expect(await spendAll(at('2027-01-10T05:00:00Z'))).toBe(10_000)
  })

  test('animations follow the paid month too', async () => {
    await setPlan('42', 'pro', '2027-01-20T04:00:00.000Z')
    const until = '2027-01-20T04:00:00.000Z'
    for (let i = 0; i < 30; i++) expect((await reserve('42', PLANS.pro, 'animation', at('2026-12-25T04:00:00Z'), { until })).ok).toBe(true)
    expect(await reserve('42', PLANS.pro, 'animation', at('2027-01-02T04:00:00Z'), { until })).toEqual({ ok: false, reason: 'limit' })
  })

  test('three months paid at once: three budgets, one per 31 days', async () => {
    const start = Date.parse('2026-12-20T04:00:00Z')
    const day = (n: number) => new Date(start + n * 86_400_000)
    await setPlan('42', 'max', day(3 * PLAN_MONTH_DAYS).toISOString())
    const spent: number[] = []
    for (const n of [0, 30.9, 31, 61.9, 62, 92.9]) spent.push(await spendAll(day(n)))
    expect(spent).toEqual([20_000, 0, 20_000, 0, 20_000, 0])
    expect((await getPlan('42', day(93))).plan.id).toBe('free')
  })
})
