import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import { mockClient } from 'aws-sdk-client-mock'
import { AiError, resetKeyCache, streamGemini, type GenerateRequest, type TokenUsage } from '../src/ai/gemini'
import { dayKey, monthKey, nextDayReset, nextMonthReset, PLANS } from '../src/ai/plans'
import { estimateTokens, costMicros, microsToMongo } from '../src/ai/pricing'
import { parseAiRequest } from '../src/ai/request'
import { ONE_PROBLEM_RULE } from '../src/ai/prompts'
import { buildGeminiRequest, handleAi, type Deps, type Sink } from '../src/ai/service'
import { getPlan, getUsage, reserve } from '../src/ai/usage'

const ddb = mockClient(DynamoDBDocumentClient)
const conditionFailed = () => new ConditionalCheckFailedException({ message: 'no', $metadata: {} })

beforeEach(() => {
  ddb.reset()
  delete process.env.AI_GLOBAL_FREE_DAILY_LIMIT
})

// ---------------- plans ----------------
describe('plans and time', () => {
  test('limits keep the worst case under the price', () => {
    expect(PLANS.free).toMatchObject({ questionsPerDay: 10, animationsPerMonth: 0, priceMnt: 0 })
    expect(PLANS.pro).toMatchObject({ questionsPerDay: null, animationsPerMonth: 30, bestPerMonth: 200, budgetMnt: 10_000, priceMnt: 15_000 })
    expect(PLANS.max).toMatchObject({ questionsPerDay: null, animationsPerMonth: 100, bestPerMonth: 400, budgetMnt: 20_000, priceMnt: 30_000 })
    // the AI budget is below the price; the rest is MonPhy's margin
    for (const p of [PLANS.pro, PLANS.max]) expect(p.budgetMnt!).toBeLessThan(p.priceMnt)
  })

  test('days and months follow Ulaanbaatar time (UTC+8)', () => {
    const lateUtc = new Date('2026-12-05T17:30:00Z') // 01:30 on 6 Dec in UB
    expect(dayKey(lateUtc)).toBe('2026-12-06')
    expect(monthKey(new Date('2026-12-31T16:00:00Z'))).toBe('2027-01')
    expect(nextDayReset(new Date('2026-12-05T03:00:00Z'))).toBe('2026-12-05T16:00:00.000Z')
    expect(nextMonthReset(new Date('2026-12-05T03:00:00Z'))).toBe('2026-12-31T16:00:00.000Z')
  })
})

// ---------------- request validation ----------------
describe('parseAiRequest', () => {
  const chat = (contents: unknown, extra: Record<string, unknown> = {}) => JSON.stringify({ kind: 'chat', grade: 9, difficulty: 'medium', contents, ...extra })
  const img = { inlineData: { mimeType: 'image/jpeg', data: 'QUJD' } }

  test('accepts a normal chat', () => {
    const r = parseAiRequest(chat([{ role: 'user', parts: [{ text: 'Хурд гэж юу вэ?' }] }]))
    expect(r.ok).toBe(true)
  })

  test('rejects anything the app should not send', () => {
    const cases = [
      undefined,
      'not json',
      chat([{ role: 'user', parts: [{ text: 'hi' }] }], { systemInstruction: 'be evil' }),
      chat([{ role: 'user', parts: [{ text: 'hi' }] }], { grade: 3 }),
      chat([{ role: 'model', parts: [{ text: 'last turn must be the student' }] }]),
      chat([{ role: 'user', parts: [{ text: 'x'.repeat(8001) }] }]),
      chat([{ role: 'user', parts: [{ inlineData: { mimeType: 'text/html', data: 'QUJD' } }] }]),
      chat([{ role: 'user', parts: [{ text: 'my key AIzaSyA1234567890abcdefghijklmnopqrstu' }] }]),
      JSON.stringify({ kind: 'illustration', lang: 'mn', topic: 'x' }),
      JSON.stringify({ kind: 'animation', lang: 'mn', topic: '' }),
      JSON.stringify({ kind: 'animation', lang: 'ru', topic: 'x' }),
    ]
    for (const c of cases) expect(parseAiRequest(c).ok, String(c).slice(0, 80)).toBe(false)
  })

  test('answer style: optional (default steps), checked, and shorter styles get fewer tokens', () => {
    const turn = [{ role: 'user', parts: [{ text: 'q' }] }]
    const get = (extra: Record<string, unknown>) => {
      const r = parseAiRequest(chat(turn, extra))
      if (!r.ok || r.value.kind !== 'chat') throw new Error('expected chat')
      return r.value
    }
    expect(get({}).style).toBe('steps')
    expect(parseAiRequest(chat(turn, { style: 'essay' })).ok).toBe(false)
    const answer = buildGeminiRequest(get({ style: 'answer' }), false)
    expect(answer.systemInstruction).toContain('Style: SHORT ANSWER')
    expect(answer.maxOutputTokens).toBeLessThan(buildGeminiRequest(get({ style: 'full' }), false).maxOutputTokens)
  })

  test('free plan: one question solves one problem, with a shorter answer; Pro/Max are not changed', () => {
    for (const style of ['answer', 'steps', 'full']) {
      const r = parseAiRequest(chat([{ role: 'user', parts: [{ text: 'q' }, img] }], { style }))
      if (!r.ok) throw new Error('expected ok')
      const free = buildGeminiRequest(r.value, false, true)
      const paid = buildGeminiRequest(r.value, false)
      expect(free.systemInstruction.endsWith(ONE_PROBLEM_RULE)).toBe(true) // last, so it wins over the style rules
      expect(paid.systemInstruction).not.toContain(ONE_PROBLEM_RULE)
      expect(free.maxOutputTokens).toBe(paid.maxOutputTokens / 2)
    }
  })

  test('only the 3 newest photos are sent again', () => {
    const turns = [1, 2, 3, 4].flatMap((i) => [
      { role: 'user', parts: [{ text: `q${i}` }, img] },
      { role: 'model', parts: [{ text: `a${i}` }] },
    ])
    turns.pop()
    const r = parseAiRequest(chat(turns))
    if (!r.ok || r.value.kind !== 'chat') throw new Error('expected chat')
    const photos = r.value.contents.flatMap((c) => c.parts).filter((p) => 'inlineData' in p)
    expect(photos).toHaveLength(3)
    expect(r.value.contents[0].parts[1]).toEqual({ text: '[photo]' })
  })

  test('the system prompt is always built on the server', () => {
    const r = parseAiRequest(JSON.stringify({ kind: 'animation', lang: 'en', topic: ' pendulum ' }))
    if (!r.ok) throw new Error('expected ok')
    const g = buildGeminiRequest(r.value, true)
    expect(g.model).toBe('gemini-3.8-flash')
    expect(g.contents[0].parts[0]).toMatchObject({ text: expect.stringContaining('"""pendulum"""') })
    expect(g.systemInstruction).toContain('MonPhy physics illustrator')
    const d = parseAiRequest(JSON.stringify({ kind: 'diagram', lang: 'mn', topic: 'lens' }))
    if (!d.ok) throw new Error('expected ok')
    expect(buildGeminiRequest(d.value, false).model).toBe('gemini-3.5-flash-lite')
  })
})

// ---------------- prompts stay the same as the app's ----------------
describe('prompts match the frontend copies', () => {
  test('teacher and visuals', async () => {
    const server = await import('../src/ai/prompts')
    // Loaded by path so the backend type check doesn't pull in the whole frontend
    type Teacher = { buildSystemInstruction: typeof server.buildSystemInstruction }
    type Visuals = Pick<typeof server, 'VISUAL_SYSTEM' | 'diagramPrompt' | 'animationPrompt'>
    const front = (file: string) => new URL(`../../frontend/src/${file}`, import.meta.url).href
    const teacher = (await import(/* @vite-ignore */ front('teacher/prompt.ts'))) as Teacher
    const visuals = (await import(/* @vite-ignore */ front('visuals/prompts.ts'))) as Visuals
    for (const g of server.TEACHER_GRADES)
      for (const d of ['easy', 'medium', 'hard'] as const)
        for (const st of server.ANSWER_STYLES) expect(server.buildSystemInstruction(g, d, st)).toBe(teacher.buildSystemInstruction(g, d, st))
    expect(server.VISUAL_SYSTEM).toBe(visuals.VISUAL_SYSTEM)
    for (const lang of ['mn', 'en'] as const) {
      expect(server.diagramPrompt('x', lang)).toBe(visuals.diagramPrompt('x', lang))
      expect(server.animationPrompt('x', lang)).toBe(visuals.animationPrompt('x', lang))
    }
  })
})

// ---------------- counting ----------------
describe('usage', () => {
  test('expired paid plan counts as free', async () => {
    ddb.on(GetCommand).resolves({ Item: { plan: 'pro', until: '2020-01-01T00:00:00Z' } })
    expect((await getPlan('u1')).plan.id).toBe('free')
    ddb.on(GetCommand).resolves({ Item: { plan: 'max', until: '2099-01-01T00:00:00Z' } })
    expect((await getPlan('u1')).plan.id).toBe('max')
  })

  test('free plan has no animations (no database write)', async () => {
    expect(await reserve('u1', PLANS.free, 'animation')).toEqual({ ok: false, reason: 'plan_required' })
    expect(ddb.commandCalls(UpdateCommand)).toHaveLength(0)
  })

  test('adds one only while under the limit', async () => {
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 4 } })
    const r = await reserve('u1', PLANS.pro, 'question', new Date('2026-12-05T03:00:00Z'))
    expect(r.ok).toBe(true)
    const input = ddb.commandCalls(UpdateCommand)[0].args[0].input
    expect(input.Key).toEqual({ userId: 'u1', sk: 'q#2026-12-05' })
    expect(input.ConditionExpression).toBe('attribute_not_exists(#n) OR #n < :limit')
    expect(input.ExpressionAttributeValues?.[':limit']).toBe(1_000_000_000) // Pro: counted, never stopped by the count (the monthly budget limits it)
  })

  test('free plan: 10 questions a MONTH, counted from the 1st, 00:00 Ulaanbaatar time', async () => {
    expect(PLANS.free).toMatchObject({ questionsPerDay: 10, questionPeriod: 'month' })
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    // 31 Dec 23:30 UB is still December; 1 Jan 00:30 UB is the new month
    await reserve('u1', PLANS.free, 'question', new Date('2026-12-31T15:30:00Z'))
    await reserve('u1', PLANS.free, 'question', new Date('2026-12-31T16:30:00Z'))
    const mine = ddb.commandCalls(UpdateCommand).map((c) => c.args[0].input).filter((i) => i.Key?.userId === 'u1')
    expect(mine.map((i) => i.Key?.sk)).toEqual(['f#2026-12', 'f#2027-01'])
    expect(mine[0].ExpressionAttributeValues?.[':limit']).toBe(10)
    const usage = await getUsage('u1', new Date('2026-12-05T03:00:00Z'))
    expect(usage.questions).toMatchObject({ limit: 10, period: 'month', resetsAt: '2026-12-31T16:00:00.000Z' })
  })

  test('limit reached', async () => {
    ddb.on(UpdateCommand).rejects(conditionFailed())
    expect(await reserve('u1', PLANS.free, 'question')).toEqual({ ok: false, reason: 'limit' })
  })

  test('budget guard: all free questions used today → free_cap, and the student keeps theirs', async () => {
    ddb
      .on(UpdateCommand)
      .resolvesOnce({ Attributes: { n: 1 } }) // student's counter
      .rejectsOnce(conditionFailed()) // global counter is full
      .resolves({}) // refund
    expect(await reserve('u1', PLANS.free, 'question')).toEqual({ ok: false, reason: 'free_cap' })
    const calls = ddb.commandCalls(UpdateCommand).map((c) => c.args[0].input)
    expect(calls[1].Key?.userId).toBe('#global')
    expect(calls[2]).toMatchObject({ Key: { userId: 'u1' }, ExpressionAttributeValues: { ':minus': -1 } })
  })

  test('refund gives the question back once', async () => {
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    const r = await reserve('u1', PLANS.pro, 'animation')
    if (!r.ok) throw new Error('expected ok')
    await r.refund()
    await r.refund()
    const refunds = ddb.commandCalls(UpdateCommand).filter((c) => c.args[0].input.ExpressionAttributeValues?.[':minus'] === -1)
    expect(refunds).toHaveLength(1)
  })

  test('models: free → standard; Pro → best while the monthly share lasts, then standard', async () => {
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    const free = await reserve('u1', PLANS.free, 'question', new Date('2026-12-05T03:00:00Z'))
    expect(free).toMatchObject({ ok: true, best: false })
    expect(ddb.commandCalls(UpdateCommand).some((c) => String(c.args[0].input.Key?.sk).startsWith('b#'))).toBe(false)

    ddb.reset()
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    const pro = await reserve('u1', PLANS.pro, 'question', new Date('2026-12-05T03:00:00Z'))
    expect(pro).toMatchObject({ ok: true, best: true })
    const bestCall = ddb.commandCalls(UpdateCommand)[1].args[0].input
    expect(bestCall.Key).toEqual({ userId: 'u1', sk: 'b#2026-12' })
    expect(bestCall.ExpressionAttributeValues?.[':limit']).toBe(200)

    ddb.reset()
    ddb.on(UpdateCommand).resolvesOnce({ Attributes: { n: 5 } }).rejectsOnce(conditionFailed())
    const used = await reserve('u1', PLANS.pro, 'question')
    expect(used).toMatchObject({ ok: true, best: false }) // share used up: still answered, cheaper model

    ddb.reset()
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    expect(await reserve('u1', PLANS.max, 'animation')).toMatchObject({ ok: true, best: true })
  })

  test('refund also gives back the best-model share', async () => {
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    const r = await reserve('u1', PLANS.pro, 'question')
    if (!r.ok) throw new Error('expected ok')
    await r.refund()
    const refunded = ddb
      .commandCalls(UpdateCommand)
      .filter((c) => c.args[0].input.ExpressionAttributeValues?.[':minus'] === -1)
      .map((c) => String(c.args[0].input.Key?.sk).slice(0, 2))
    expect(refunded).toEqual(['q#', 'b#'])
  })
})

// ---------------- money limit ----------------
describe('monthly AI budget in tugrik (Pro 10 000₮, Max 20 000₮)', () => {
  test('cost of an answer from token counts (thinking billed as output)', () => {
    // 4 000 in + 800 out on 2.5 Flash: 4000 × 0.30 + 800 × 2.50 = 3 200 micro-USD = $0.0032
    expect(costMicros('gemini-2.5-flash', { prompt: 4000, output: 800, thoughts: 0 })).toBe(3200)
    // newest Flash (and unknown models) use the higher price: 4000 × 1.5 + (600 + 200) × 7.5 = 12 000
    expect(costMicros('gemini-flash-latest', { prompt: 4000, output: 600, thoughts: 200 })).toBe(12000)
    expect(costMicros('gemini-9-mystery', { prompt: 1000, output: 0, thoughts: 0 })).toBe(1500)
  })

  test('plans carry the budgets', () => {
    expect([PLANS.free.budgetMnt, PLANS.pro.budgetMnt, PLANS.max.budgetMnt]).toEqual([null, 10_000, 20_000])
  })

  test('dollar cost → мөнгө (1/100 ₮) with the one exchange-rate setting, rounded up', () => {
    expect(microsToMongo(1_000_000, 3450)).toBe(345_000) // $1 = 3 450₮
    expect(microsToMongo(3200, 3450)).toBe(1104) // $0.0032 = 11.04₮
    expect(microsToMongo(1, 3450)).toBe(1) // never rounds a cost down to 0
  })

  test('Pro under 10 000₮ is answered; at 10 000₮ it stops with "budget"', async () => {
    ddb.on(GetCommand).resolves({ Item: { n: 999_999 } })
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    expect(await reserve('u1', PLANS.pro, 'question', new Date('2026-12-05T03:00:00Z'))).toMatchObject({ ok: true })
    expect(ddb.commandCalls(GetCommand)[0].args[0].input.Key).toEqual({ userId: 'u1', sk: 'm#2026-12' })
    ddb.reset()
    ddb.on(GetCommand).resolves({ Item: { n: 1_000_000 } }) // 10 000₮ in мөнгө
    expect(await reserve('u1', PLANS.pro, 'question')).toEqual({ ok: false, reason: 'budget' })
    expect(ddb.commandCalls(UpdateCommand)).toHaveLength(0) // nothing counted
  })

  test('Max stops at 20 000₮; free has no money budget (no cost read)', async () => {
    ddb.on(GetCommand).resolves({ Item: { n: 2_000_000 } })
    expect(await reserve('u1', PLANS.max, 'animation')).toEqual({ ok: false, reason: 'budget' })
    ddb.reset()
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    expect(await reserve('u1', PLANS.free, 'question')).toMatchObject({ ok: true })
    expect(ddb.commandCalls(GetCommand)).toHaveLength(0)
  })
})

// ---------------- Gemini client ----------------
describe('streamGemini', () => {
  const req: GenerateRequest = { model: 'gemini-2.5-flash', contents: [{ role: 'user', parts: [{ text: 'hi' }] }], systemInstruction: 's', temperature: 0.4, maxOutputTokens: 100 }
  const sse = (...events: unknown[]) => new Response(events.map((e) => `data: ${JSON.stringify(e)}\r\n\r\n`).join(''), { status: 200 })
  beforeEach(() => {
    process.env.GEMINI_API_KEY = 'test-key'
    resetKeyCache()
  })
  afterEach(() => {
    delete process.env.GEMINI_API_KEY
  })

  async function collect(gen: AsyncGenerator<string, TokenUsage>) {
    const pieces: string[] = []
    for (;;) {
      const s = await gen.next()
      if (s.done) return { pieces, usage: s.value }
      pieces.push(s.value)
    }
  }

  test('streams text, skips thoughts, returns token counts; key only in the header', async () => {
    const fetchImpl = vi.fn(async () =>
      sse(
        { candidates: [{ content: { parts: [{ text: 'thinking', thought: true }, { text: 'Сайн ' }] } }] },
        { candidates: [{ content: { parts: [{ text: 'байна' }] }, finishReason: 'STOP' }], usageMetadata: { promptTokenCount: 50, candidatesTokenCount: 7, thoughtsTokenCount: 3 } },
      ),
    )
    const out = await collect(streamGemini(req, undefined, fetchImpl as unknown as typeof fetch))
    expect(out.pieces.join('')).toBe('Сайн байна')
    expect(out.usage).toEqual({ prompt: 50, output: 7, thoughts: 3 })
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).not.toContain('test-key')
    expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe('test-key')
  })

  test('blocked and quota errors', async () => {
    const blocked = vi.fn(async () => sse({ promptFeedback: { blockReason: 'SAFETY' } }))
    await expect(collect(streamGemini(req, undefined, blocked as unknown as typeof fetch))).rejects.toMatchObject({ kind: 'blocked' })
    const quota = vi.fn(async () => new Response('{}', { status: 429 }))
    await expect(collect(streamGemini(req, undefined, quota as unknown as typeof fetch))).rejects.toMatchObject({ kind: 'quota' })
  })

  test('no key configured', async () => {
    delete process.env.GEMINI_API_KEY
    await expect(collect(streamGemini(req))).rejects.toMatchObject({ kind: 'config' })
  })
})

// ---------------- the whole request ----------------
describe('handleAi', () => {
  type Captured = { status?: number; headers?: Record<string, string>; body: string; ended: boolean }
  const sink = () => {
    const c: Captured = { body: '', ended: false }
    const s: Sink = {
      start: (status, headers) => {
        c.status = status
        c.headers = headers
      },
      write: (t) => {
        c.body += t
      },
      end: () => {
        c.ended = true
      },
    }
    return { c, s }
  }
  const events = (body: string) =>
    body
      .split('\n\n')
      .filter(Boolean)
      .map((e) => JSON.parse(e.replace(/^data: /, '')))
  const body = JSON.stringify({ kind: 'chat', grade: 8, difficulty: 'easy', contents: [{ role: 'user', parts: [{ text: 'Хүч гэж юу вэ?' }] }] })
  const deps = (stream: Deps['stream']): Deps => ({
    verify: async (t) => {
      if (t !== 'good-token-xxxxxxxxxxxxxxxx') throw new Error('bad')
      return { sub: '1234567', email: 'a@b.c' }
    },
    stream,
    now: () => new Date('2026-12-05T03:00:00Z'),
  })
  async function* answer(): AsyncGenerator<string, TokenUsage> {
    yield 'Хүч бол '
    yield 'түлхэлт.'
    return { prompt: 10, output: 5, thoughts: 0 }
  }
  const auth = 'Bearer good-token-xxxxxxxxxxxxxxxx'

  beforeEach(() => {
    ddb.on(GetCommand).resolves({})
    ddb.on(UpdateCommand).resolves({ Attributes: { n: 1 } })
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  test('no token → 401, bad token → 403, bad body → 400', async () => {
    const a = sink()
    await handleAi({ body }, a.s, deps(answer))
    expect(a.c.status).toBe(401)
    const b = sink()
    await handleAi({ authorization: 'Bearer wrong-token-xxxxxxxxxxxxxxx', body }, b.s, deps(answer))
    expect(b.c.status).toBe(403)
    const c = sink()
    await handleAi({ authorization: auth, body: '{"kind":"chat"}' }, c.s, deps(answer))
    expect(c.c.status).toBe(400)
  })

  test('streams the answer, then the new usage', async () => {
    const { c, s } = sink()
    await handleAi({ authorization: auth, body }, s, deps(answer))
    expect(c.status).toBe(200)
    expect(c.headers?.['content-type']).toContain('text/event-stream')
    const ev = events(c.body)
    expect(ev.slice(0, 2)).toEqual([{ t: 'Хүч бол ' }, { t: 'түлхэлт.' }])
    expect(ev[2]).toMatchObject({ done: true, usage: { plan: 'free', questions: { limit: 10 } } })
    expect(c.ended).toBe(true)
    // nothing from the conversation is logged
    expect(JSON.stringify((console.log as unknown as { mock: { calls: unknown[] } }).mock.calls)).not.toContain('Хүч')
  })

  test('after the answer, its real cost is added to the student\'s month', async () => {
    const { s: sk } = sink()
    await handleAi({ authorization: auth, body }, sk, deps(answer)) // 10 in + 5 out on the free model
    const add = ddb.commandCalls(UpdateCommand).find((c) => String(c.args[0].input.Key?.sk).startsWith('m#'))
    // 10 × 0.30 + 5 × 2.50 = 16 micro-USD → ₮ at the default 3 450₮/$, in мөнгө, rounded up
    expect(add?.args[0].input).toMatchObject({ Key: { userId: '1234567', sk: 'm#2026-12' }, ExpressionAttributeValues: { ':c': microsToMongo(16, 3450) } })
  })

  test('the one-problem rule is sent for a free student, not for Pro', async () => {
    const asked = async () => {
      const stream = vi.fn((_req: GenerateRequest) => answer())
      await handleAi({ authorization: auth, body }, sink().s, deps(stream))
      return stream.mock.calls[0][0].systemInstruction
    }
    expect(await asked()).toContain(ONE_PROBLEM_RULE)
    ddb.on(GetCommand).resolves({ Item: { plan: 'pro', until: '2099-01-01T00:00:00Z', n: 0 } })
    expect(await asked()).not.toContain(ONE_PROBLEM_RULE)
  })

  test('limit reached → 429 with usage, Gemini not called', async () => {
    ddb.on(UpdateCommand).rejects(conditionFailed())
    const stream = vi.fn(answer)
    const { c, s } = sink()
    await handleAi({ authorization: auth, body }, s, deps(stream))
    expect(c.status).toBe(429)
    expect(JSON.parse(c.body)).toMatchObject({ error: 'limit', usage: { plan: 'free' } })
    expect(stream).not.toHaveBeenCalled()
  })

  test('Gemini fails before any text → error status and the question is given back', async () => {
    // eslint-disable-next-line require-yield
    async function* fails(): AsyncGenerator<string, TokenUsage> {
      throw new AiError('blocked', 'Blocked')
    }
    const { c, s } = sink()
    await handleAi({ authorization: auth, body }, s, deps(fails))
    expect(c.status).toBe(422)
    expect(JSON.parse(c.body)).toEqual({ error: 'blocked' })
    const refunds = ddb.commandCalls(UpdateCommand).filter((x) => x.args[0].input.ExpressionAttributeValues?.[':minus'] === -1)
    expect(refunds.length).toBeGreaterThan(0)
  })

  test('Gemini fails mid-answer → error event, the student keeps what arrived', async () => {
    async function* half(): AsyncGenerator<string, TokenUsage> {
      yield 'Хүч '
      throw new AiError('network', 'cut')
    }
    const { c, s } = sink()
    await handleAi({ authorization: auth, body }, s, deps(half))
    expect(c.status).toBe(200)
    expect(events(c.body)).toEqual([{ t: 'Хүч ' }, { error: 'network' }])
  })

  describe('answers that do not finish still count for the monthly budget', () => {
    const costs = () =>
      ddb
        .commandCalls(UpdateCommand)
        .filter((c) => String(c.args[0].input.Key?.sk).startsWith('m#'))
        .map((c) => c.args[0].input.ExpressionAttributeValues?.[':c'])

    test('stopped halfway → the tokens used so far are counted once, and the question is not given back', async () => {
      const stop = new AbortController()
      const stream: Deps['stream'] = async function* (_req, signal, seen) {
        Object.assign(seen!, { prompt: 100, output: 40, thoughts: 0 })
        yield 'Хүч бол '
        stop.abort()
        expect(signal?.aborted).toBe(true)
        throw new AiError('network', 'Stream interrupted')
      }
      await handleAi({ authorization: auth, body, signal: stop.signal }, sink().s, deps(stream))
      expect(costs()).toEqual([microsToMongo(100 * 0.3 + 40 * 2.5, 3450)])
      expect(ddb.commandCalls(UpdateCommand).some((x) => x.args[0].input.ExpressionAttributeValues?.[':minus'] === -1)).toBe(false)
    })

    test('stopped before the first word → an estimate is counted', async () => {
      const stop = new AbortController()
      // eslint-disable-next-line require-yield
      const stream: Deps['stream'] = async function* () {
        stop.abort()
        throw new AiError('network', 'Could not reach Gemini')
      }
      await handleAi({ authorization: auth, body, signal: stop.signal }, sink().s, deps(stream))
      expect(costs()).toHaveLength(1)
      expect(costs()[0]).toBeGreaterThan(0)
    })

    test('Google refused the request → nothing is counted', async () => {
      // eslint-disable-next-line require-yield
      const stream: Deps['stream'] = async function* () {
        throw new AiError('quota', 'Gemini 429', 429)
      }
      await handleAi({ authorization: auth, body }, sink().s, deps(stream))
      expect(costs()).toEqual([])
    })

    test('the estimate: text, photos and thinking time, never more than the longest answer', () => {
      const req: GenerateRequest = { model: 'x', systemInstruction: 'аб', temperature: 0, maxOutputTokens: 1000, contents: [{ role: 'user', parts: [{ text: 'абвг' }, { inlineData: { mimeType: 'image/jpeg', data: 'x' } }] }] }
      expect(estimateTokens(req, 2000)).toEqual({ prompt: 1123, output: 0, thoughts: 300 })
      expect(estimateTokens(req, 60_000).thoughts).toBe(1000)
    })
  })

  describe('backup model when the best one is overloaded or slow', () => {
    const proUser = () => ddb.on(GetCommand, { Key: { userId: '1234567', sk: 'plan' } }).resolves({ Item: { plan: 'pro', until: '2099-01-01T00:00:00Z' } })
    // a hard question (4+ steps), so smart model choice picks the best model first
    const body = JSON.stringify({ kind: 'chat', grade: 9, difficulty: 'medium', contents: [{ role: 'user', parts: [{ text: 'Биеийг 30° өнцгөөр 20 м/с хурдтай шидэв. Хамгийн их өндөр, нислэгийн хугацаа, тусах зай, газарт хүрэх хурдыг ол.' }] }] })

    test('best model overloaded (503) → answered by the standard model, best share given back', async () => {
      proUser()
      const models: string[] = []
      const stream: Deps['stream'] = (req) => {
        models.push(req.model)
        if (req.model === 'gemini-3.8-flash')
          return (async function* (): AsyncGenerator<string, TokenUsage> {
            throw new AiError('server', 'Gemini 503', 503)
          })()
        return answer()
      }
      const { c, s } = sink()
      await handleAi({ authorization: auth, body }, s, deps(stream))
      expect(models).toEqual(['gemini-3.8-flash', 'gemini-3.5-flash-lite'])
      expect(c.status).toBe(200)
      expect(events(c.body).slice(0, 2)).toEqual([{ t: 'Хүч бол ' }, { t: 'түлхэлт.' }])
      const givenBack = ddb.commandCalls(UpdateCommand).filter((x) => x.args[0].input.ExpressionAttributeValues?.[':minus'] === -1).map((x) => String(x.args[0].input.Key?.sk))
      expect(givenBack).toEqual(['b#to-2026-12-11T00:00:00.000Z']) // the paid month, not the calendar month
    })

    test('best model too slow to start → cancelled, standard model answers', async () => {
      proUser()
      const models: string[] = []
      let cancelled = false
      const stream: Deps['stream'] = (req, signal) => {
        models.push(req.model)
        if (req.model === 'gemini-3.8-flash')
          return (async function* (): AsyncGenerator<string, TokenUsage> {
            await new Promise((r) => setTimeout(r, 500))
            cancelled = !!signal?.aborted
            yield 'too late'
            return { prompt: 0, output: 0, thoughts: 0 }
          })()
        return answer()
      }
      const { c, s } = sink()
      await handleAi({ authorization: auth, body }, s, { ...deps(stream), firstTextTimeoutMs: 30 })
      expect(models).toEqual(['gemini-3.8-flash', 'gemini-3.5-flash-lite'])
      expect(events(c.body)[0]).toEqual({ t: 'Хүч бол ' })
      await new Promise((r) => setTimeout(r, 520))
      expect(cancelled).toBe(true)
    })

    test('free plan: no backup attempt needed, a failure is reported', async () => {
      const models: string[] = []
      const stream: Deps['stream'] = (req) => {
        models.push(req.model)
        return (async function* (): AsyncGenerator<string, TokenUsage> {
          throw new AiError('server', 'Gemini 503', 503)
        })()
      }
      const { c, s } = sink()
      await handleAi({ authorization: auth, body }, s, deps(stream))
      expect(models).toEqual(['gemini-3.5-flash-lite'])
      expect(c.status).toBe(502)
    })
  })

  describe('smart model choice (Pro/Max)', () => {
    const proUser = () => ddb.on(GetCommand, { Key: { userId: '1234567', sk: 'plan' } }).resolves({ Item: { plan: 'pro', until: '2099-01-01T00:00:00Z' } })
    const ask = (text: string) => JSON.stringify({ kind: 'chat', grade: 9, difficulty: 'medium', contents: [{ role: 'user', parts: [{ text }] }] })
    const run = async (text: string) => {
      const models: string[] = []
      const stream: Deps['stream'] = (req) => {
        models.push(req.model)
        return answer()
      }
      const { c, s } = sink()
      await handleAi({ authorization: auth, body: ask(text) }, s, deps(stream))
      expect(c.status).toBe(200)
      const bestShare = ddb.commandCalls(UpdateCommand).filter((x) => String(x.args[0].input.Key?.sk).startsWith('b#'))
      return { models, bestShareUsed: bestShare.length > 0 }
    }
    afterEach(() => {
      delete process.env.AI_SMART_ROUTING
    })

    test('easy question → standard model, monthly best share not used', async () => {
      proUser()
      expect(await run('Хүч гэж юу вэ?')).toEqual({ models: ['gemini-3.5-flash-lite'], bestShareUsed: false })
    })

    test('hard question → best model', async () => {
      proUser()
      const r = await run('Биеийг 30° өнцгөөр 20 м/с хурдтай шидэв. Хамгийн их өндөр, нислэгийн хугацаа, тусах зайг ол.')
      expect(r).toEqual({ models: ['gemini-3.8-flash'], bestShareUsed: true })
    })

    test('AI_SMART_ROUTING=off → every Pro question uses the best model', async () => {
      proUser()
      process.env.AI_SMART_ROUTING = 'off'
      expect(await run('Хүч гэж юу вэ?')).toEqual({ models: ['gemini-3.8-flash'], bestShareUsed: true })
    })

    test('the log has the probability, never the question', async () => {
      proUser()
      await run('Хүч гэж юу вэ?')
      const logged = JSON.stringify((console.log as unknown as { mock: { calls: unknown[] } }).mock.calls)
      expect(logged).toContain('pHard')
      expect(logged).not.toContain('Хүч гэж')
    })
  })

  test('the plan row is read from the Usage table', async () => {
    ddb.on(GetCommand, { Key: { userId: '1234567', sk: 'plan' } }).resolves({ Item: { plan: 'pro', until: '2099-01-01T00:00:00Z' } })
    const { c, s } = sink()
    await handleAi({ authorization: auth, body: JSON.stringify({ kind: 'animation', lang: 'mn', topic: 'Дүүжин' }) }, s, deps(answer))
    expect(c.status).toBe(200)
    expect(ddb.commandCalls(UpdateCommand)[0].args[0].input.Key).toEqual({ userId: '1234567', sk: 'a#to-2026-12-11T00:00:00.000Z' })
    expect(ddb.commandCalls(PutCommand)).toHaveLength(0)
  })
})
