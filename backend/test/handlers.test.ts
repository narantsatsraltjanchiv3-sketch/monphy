import { DynamoDBDocumentClient, GetCommand, QueryCommand, ScanCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import { mockClient } from 'aws-sdk-client-mock'
import { handler as authorizer } from '../src/handlers/authorizer'
import { handler as formulas } from '../src/handlers/formulas'
import { handler as images } from '../src/handlers/images'
import { handler as progress } from '../src/handlers/progress'
import type { AuthedEvent } from '../src/handlers/types'

const ddb = mockClient(DynamoDBDocumentClient)
const event = (o: { method?: string; query?: Record<string, string>; body?: string; sub?: string | null } = {}) =>
  ({
    queryStringParameters: o.query,
    body: o.body,
    isBase64Encoded: false,
    requestContext: { http: { method: o.method ?? 'GET' }, authorizer: o.sub === null ? undefined : { lambda: { sub: o.sub ?? 'user-1', email: 'a@b.c' } } },
  }) as unknown as AuthedEvent
const body = (r: unknown) => JSON.parse((r as { body: string }).body)

beforeEach(() => {
  ddb.reset()
  process.env.IMAGES_BASE_URL = 'https://cdn.example.net'
})

describe('GET /images', () => {
  const rows = [
    { grade: 7, sk: 'TOPIC#motion', name: { mn: 'Хөдөлгөөн', en: 'Motion' }, order: 0 },
    { grade: 7, sk: 'IMAGE#7-motion-01', topicId: 'motion', title: { mn: 'Хурд', en: 'Speed' }, key: 'images/7-motion-01.webp', width: 800, height: 600, order: 1 },
    { grade: 7, sk: 'IMAGE#7-forces-01', topicId: 'forces', title: { mn: 'Хүч', en: 'Force' }, src: 'data:image/svg+xml,x', width: 800, height: 600, order: 2 },
  ]

  test('one grade: queries by grade, builds CloudFront URLs, cacheable', async () => {
    ddb.on(QueryCommand).resolves({ Items: rows })
    const res = await images(event({ query: { grade: '7' } }))
    expect(res.statusCode).toBe(200)
    expect(res.headers?.['cache-control']).toContain('max-age=300')
    const data = body(res)
    expect(data.topics).toEqual([{ id: 'motion', grade: 7, name: { mn: 'Хөдөлгөөн', en: 'Motion' } }])
    expect(data.images.map((i: { src: string }) => i.src)).toEqual(['https://cdn.example.net/images/7-motion-01.webp', 'data:image/svg+xml,x'])
    expect(ddb.commandCalls(QueryCommand)[0].args[0].input.ExpressionAttributeValues).toEqual({ ':g': 7 })
  })

  test('topic filter', async () => {
    ddb.on(QueryCommand).resolves({ Items: rows })
    const data = body(await images(event({ query: { grade: '7', topic: 'motion' } })))
    expect(data.images.map((i: { id: string }) => i.id)).toEqual(['7-motion-01'])
  })

  test('no grade: scans everything, following pages', async () => {
    ddb.on(ScanCommand).resolvesOnce({ Items: rows.slice(0, 2), LastEvaluatedKey: { grade: 7, sk: 'x' } }).resolvesOnce({ Items: rows.slice(2) })
    const data = body(await images(event()))
    expect(data.images).toHaveLength(2)
    expect(ddb.commandCalls(ScanCommand)).toHaveLength(2)
  })

  test.each([[{ grade: '5' }], [{ grade: 'abc' }], [{ grade: '7', topic: '../etc' }], [{ topic: 'motion' }]])('bad input %j → 400', async (query) => {
    expect((await images(event({ query }))).statusCode).toBe(400)
    expect(ddb.calls()).toHaveLength(0)
  })

  test('database failure → 500 without details', async () => {
    ddb.on(QueryCommand).rejects(new Error('ResourceNotFoundException: table monphy-images'))
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await images(event({ query: { grade: '7' } }))
    expect(res.statusCode).toBe(500)
    expect(res.body).not.toContain('ResourceNotFound')
    spy.mockRestore()
  })
})

describe('GET /formulas', () => {
  test('returns topics in order and their formulas', async () => {
    ddb.on(ScanCommand).resolves({
      Items: [
        { topicId: 'optics', sk: 'F#optics-reflection', name: { en: 'Reflection' }, latex: '\\alpha = \\beta', order: 5 },
        { topicId: 'optics', sk: '#TOPIC', name: { en: 'Optics' }, icon: 'n', order: 1 },
        { topicId: 'mechanics', sk: '#TOPIC', name: { en: 'Mechanics' }, icon: 'F', order: 0 },
        { topicId: 'mechanics', sk: 'F#mechanics-speed', name: { en: 'Speed' }, latex: 'v = s/t', order: 0 },
      ],
    })
    const data = body(await formulas(event()))
    expect(data.topics.map((t: { id: string }) => t.id)).toEqual(['mechanics', 'optics'])
    expect(data.formulas.map((f: { id: string }) => f.id)).toEqual(['mechanics-speed', 'optics-reflection'])
  })

  test('topic → query; bad topic → 400', async () => {
    ddb.on(QueryCommand).resolves({ Items: [] })
    expect((await formulas(event({ query: { topic: 'optics' } }))).statusCode).toBe(200)
    expect(ddb.commandCalls(QueryCommand)[0].args[0].input.ExpressionAttributeValues).toEqual({ ':t': 'optics' })
    expect((await formulas(event({ query: { topic: 'DROP TABLE' } }))).statusCode).toBe(400)
  })
})

describe('/progress', () => {
  test('GET uses the user id from the verified token', async () => {
    ddb.on(GetCommand).resolves({ Item: { userId: 'user-1', favorites: ['mechanics-speed'] } })
    const data = body(await progress(event({ sub: 'user-1' })))
    expect(data).toEqual({ favorites: ['mechanics-speed'], lastOpened: null, updatedAt: null })
    expect(ddb.commandCalls(GetCommand)[0].args[0].input.Key).toEqual({ userId: 'user-1' })
  })

  test('PUT saves for the token user; a userId in the body is rejected', async () => {
    ddb.on(UpdateCommand).resolves({ Attributes: { favorites: ['optics-thin-lens'], updatedAt: 'now' } })
    const res = await progress(event({ method: 'PUT', sub: 'user-1', body: JSON.stringify({ favorites: ['optics-thin-lens'] }) }))
    expect(res.statusCode).toBe(200)
    expect(ddb.commandCalls(UpdateCommand)[0].args[0].input.Key).toEqual({ userId: 'user-1' })

    const evil = await progress(event({ method: 'PUT', sub: 'user-1', body: JSON.stringify({ userId: 'victim', favorites: [] }) }))
    expect(evil.statusCode).toBe(400)
    expect(ddb.commandCalls(UpdateCommand)).toHaveLength(1)
  })

  test('PUT containing a Gemini key is refused and nothing is stored', async () => {
    const res = await progress(event({ method: 'PUT', body: JSON.stringify({ favorites: ['AIzaSyB1234567890abcdefghijklmnopqrst'] }) }))
    expect(res.statusCode).toBe(400)
    expect(body(res).message).toMatch(/Never send API keys/)
    expect(ddb.calls()).toHaveLength(0)
  })

  test('without an authorizer identity → 401; other methods → 405', async () => {
    expect((await progress(event({ sub: null }))).statusCode).toBe(401)
    expect((await progress(event({ method: 'DELETE' }))).statusCode).toBe(405)
  })
})

describe('authorizer', () => {
  test('no or malformed header → not authorized (and never throws)', async () => {
    process.env.GOOGLE_CLIENT_ID = 'x.apps.googleusercontent.com'
    for (const headers of [{}, { authorization: 'Basic x' }, { authorization: 'Bearer abcdefghijklmnopqrstuvwxyz.fake.jwt' }]) {
      const res = await authorizer({ headers } as never)
      expect(res.isAuthorized).toBe(false)
    }
  })
})
