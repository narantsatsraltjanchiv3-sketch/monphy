import {
  createGeminiClient,
  DEFAULT_MODEL,
  GeminiError,
  imagePart,
  pickDefaultModel,
  type ChatMessage,
} from './gemini'

const KEY = 'AIzaTEST-secret-key-123'
const hi: ChatMessage[] = [{ role: 'user', parts: [{ text: 'Сайн уу' }] }]

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })

const answer = (text: string, finishReason = 'STOP') => ({
  candidates: [{ content: { role: 'model', parts: [{ text }] }, finishReason }],
})

function sse(chunks: string[]) {
  const enc = new TextEncoder()
  return new Response(
    new ReadableStream({
      start(c) {
        for (const ch of chunks) c.enqueue(enc.encode(ch))
        c.close()
      },
    }),
    { status: 200, headers: { 'Content-Type': 'text/event-stream' } },
  )
}

const setup = (...responses: (Response | Error)[]) => {
  const fetchImpl = vi.fn(async () => {
    const r = responses.shift()
    if (!r) throw new Error('no more responses')
    if (!(r instanceof Response)) throw r
    return r
  })
  const client = createGeminiClient({
    apiKey: KEY,
    fetchImpl: fetchImpl as unknown as typeof fetch,
    sleep: async () => {},
  })
  return { client, fetchImpl }
}

const call = (f: ReturnType<typeof vi.fn>, i = 0) =>
  f.mock.calls[i] as unknown as [string, RequestInit]

describe('requests', () => {
  test('sends the key in a header, never in the URL, and uses the default model', async () => {
    const { client, fetchImpl } = setup(json(answer('Сайн байна уу!')))
    const res = await client.generate(hi, {
      systemInstruction: 'Be a physics teacher',
      temperature: 0.4,
    })
    expect(res.text).toBe('Сайн байна уу!')

    const [url, init] = call(fetchImpl)
    expect(url).toBe(
      `https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_MODEL}:generateContent`,
    )
    expect(url).not.toContain(KEY)
    expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe(KEY)
    expect(JSON.parse(init.body as string)).toEqual({
      contents: hi,
      systemInstruction: { parts: [{ text: 'Be a physics teacher' }] },
      generationConfig: { temperature: 0.4 },
    })
  })

  test('model can be changed per request', async () => {
    const { client, fetchImpl } = setup(json(answer('ok')))
    await client.generate(hi, { model: 'gemini-pro-latest' })
    expect(call(fetchImpl)[0]).toContain('/models/gemini-pro-latest:generateContent')
  })

  test('image input is sent as inline data', async () => {
    const part = await imagePart(new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' }))
    expect(part).toEqual({ inlineData: { mimeType: 'image/png', data: 'AQID' } })

    const { client, fetchImpl } = setup(json(answer('A circuit')))
    await client.generate([{ role: 'user', parts: [{ text: 'What is this?' }, part] }])
    expect(JSON.parse(call(fetchImpl)[1].body as string).contents[0].parts[1]).toEqual(part)
  })

  test('thinking parts are not shown to the student', async () => {
    const { client } = setup(
      json({
        candidates: [
          { content: { parts: [{ text: 'hidden thoughts', thought: true }, { text: 'F = ma' }] } },
        ],
      }),
    )
    expect((await client.generate(hi)).text).toBe('F = ma')
  })

  test('listModels keeps only chat models', async () => {
    const { client } = setup(
      json({
        models: [
          {
            name: 'models/gemini-flash-latest',
            displayName: 'Gemini Flash Latest',
            supportedGenerationMethods: ['generateContent'],
          },
          {
            name: 'models/gemini-pro-latest',
            displayName: 'Gemini Pro Latest',
            supportedGenerationMethods: ['generateContent'],
          },
          { name: 'models/gemini-embedding-001', supportedGenerationMethods: ['embedContent'] },
          {
            name: 'models/gemini-2.5-flash-preview-tts',
            supportedGenerationMethods: ['generateContent'],
          },
        ],
      }),
    )
    expect((await client.listModels()).map((m) => m.id)).toEqual([
      'gemini-flash-latest',
      'gemini-pro-latest',
    ])
  })

  test('pickDefaultModel prefers the Flash alias, then a stable Flash', () => {
    expect(
      pickDefaultModel([
        { id: 'gemini-pro-latest', label: '' },
        { id: 'gemini-flash-latest', label: '' },
      ]),
    ).toBe('gemini-flash-latest')
    expect(
      pickDefaultModel([
        { id: 'gemini-x-flash-lite', label: '' },
        { id: 'gemini-x-flash', label: '' },
      ]),
    ).toBe('gemini-x-flash')
  })
})

describe('streaming', () => {
  test('yields text as it arrives, even when chunks split mid-event', async () => {
    const e1 = `data: ${JSON.stringify(answer('Хурд ', ''))}\n\n`
    const e2 = `data: ${JSON.stringify(answer('= зам / хугацаа'))}\r\n\r\n`
    const { client, fetchImpl } = setup(
      sse([e1.slice(0, 15), e1.slice(15) + e2.slice(0, 20), e2.slice(20)]),
    )

    const pieces: string[] = []
    for await (const p of client.stream(hi)) pieces.push(p)

    expect(pieces).toEqual(['Хурд ', '= зам / хугацаа'])
    expect(call(fetchImpl)[0]).toMatch(/:streamGenerateContent\?alt=sse$/)
  })

  test('a blocked stream throws a friendly "blocked" error', async () => {
    const { client } = setup(
      sse([`data: ${JSON.stringify({ promptFeedback: { blockReason: 'SAFETY' } })}\n\n`]),
    )
    await expect(async () => {
      for await (const _ of client.stream(hi)) void _
    }).rejects.toMatchObject({ kind: 'blocked' })
  })
})

describe('errors', () => {
  test.each([
    [
      'invalid key',
      json(
        {
          error: {
            code: 400,
            status: 'INVALID_ARGUMENT',
            message: 'API key not valid.',
            details: [{ reason: 'API_KEY_INVALID' }],
          },
        },
        400,
      ),
      'invalid-key',
    ],
    [
      'permission denied key',
      json(
        {
          error: {
            code: 403,
            message:
              "Method doesn't allow unregistered callers (callers without established identity). Please use API Key.",
          },
        },
        403,
      ),
      'invalid-key',
    ],
    [
      'unknown model',
      json({ error: { code: 404, status: 'NOT_FOUND' } }, 404),
      'model-unavailable',
    ],
    ['empty safety answer', json({ candidates: [{ finishReason: 'SAFETY' }] }), 'blocked'],
  ])('%s → %s', async (_n, res, kind) => {
    const { client } = setup(res)
    await expect(client.generate(hi)).rejects.toMatchObject({ kind })
  })

  test('rate limit gives a quota error with the wait time and is NOT retried automatically', async () => {
    const { client, fetchImpl } = setup(
      json(
        {
          error: {
            code: 429,
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '31.5s' }],
          },
        },
        429,
      ),
    )
    const err = await client.generate(hi).catch((e: unknown) => e)
    expect(err).toBeInstanceOf(GeminiError)
    expect(err).toMatchObject({ kind: 'quota', retryAfterSec: 32 })
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  test('temporary server errors are retried, then succeed', async () => {
    const busy = () => json({ error: { code: 503, status: 'UNAVAILABLE' } }, 503)
    const { client, fetchImpl } = setup(busy(), busy(), json(answer('ok')))
    expect((await client.generate(hi)).text).toBe('ok')
    expect(fetchImpl).toHaveBeenCalledTimes(3)
  })

  test('gives up after the retries with a "server" error', async () => {
    const busy = () => json({ error: { code: 503 } }, 503)
    const { client } = setup(busy(), busy(), busy())
    await expect(client.generate(hi)).rejects.toMatchObject({ kind: 'server' })
  })

  test('offline → network error', async () => {
    const { client } = setup(new TypeError('Failed to fetch'))
    await expect(client.generate(hi)).rejects.toMatchObject({ kind: 'network' })
  })

  test('cancelled → aborted', async () => {
    const ctrl = new AbortController()
    ctrl.abort()
    const { client } = setup(new DOMException('aborted', 'AbortError'))
    await expect(client.generate(hi, { signal: ctrl.signal })).rejects.toMatchObject({
      kind: 'aborted',
    })
  })

  test('error messages never contain the key', async () => {
    const { client } = setup(json({ error: { code: 400, message: `bad key ${KEY}` } }, 400))
    const err = (await client.generate(hi).catch((e: unknown) => e)) as Error
    expect(err.message).not.toContain(KEY)
  })
})

test('modelCandidates: preferred first, then stable Flash, then Flash-Lite, no duplicates', async () => {
  const { modelCandidates } = await import('./gemini')
  const ms = [
    'gemini-pro-latest',
    'gemini-flash-lite-latest',
    'gemini-flash-latest',
    'gemini-3-flash',
  ].map((id) => ({ id, label: id }))
  expect(modelCandidates(ms)).toEqual([
    'gemini-flash-latest',
    'gemini-3-flash',
    'gemini-flash-lite-latest',
    'gemini-pro-latest',
  ])
  expect(modelCandidates(ms, 'gemini-pro-latest')[0]).toBe('gemini-pro-latest')
  expect(modelCandidates(ms, 'not-in-list')[0]).toBe('gemini-flash-latest')
})
