import { readdirSync, readFileSync } from 'node:fs'
import { features, N_FEATURES, tokens } from '../src/ai/router/features'
import model from '../src/ai/router/model.json'
import { isMultipleChoice, routeChat } from '../src/ai/router/router'
import type { Content } from '../src/ai/gemini'

const user = (text: string): Content => ({ role: 'user', parts: [{ text }] })
const reply: Content = { role: 'model', parts: [{ text: 'Хариу...' }] }

describe('features', () => {
  test('lower case, numbers become <n>, Mongolian and Latin words kept', () => {
    expect(tokens('Хүч 12.5 Н, F = ma? hurd')).toEqual(['хүч', '<n>', 'н', 'f', 'ma', 'hurd'])
  })

  test('same text → same features; model.json matches the feature size', () => {
    expect([...features('Хурдатгалыг ол')]).toEqual([...features('Хурдатгалыг ол')])
    expect(model.weights).toHaveLength(N_FEATURES)
  })
})

describe('easy or hard model', () => {
  test('on the held-out test questions it is right at least 78% of the time and catches 95% of hard ones', () => {
    const dir = new URL('../ml/router/data/', import.meta.url)
    const rows = readdirSync(dir)
      .filter((f) => f.endsWith('.jsonl'))
      .flatMap((f) => readFileSync(new URL(f, dir), 'utf8').split('\n').filter(Boolean))
      .map((l) => JSON.parse(l) as { text: string; label: string; split: string })
      .filter((r) => r.split === 'test')
    const route = (text: string) => (routeChat([user(text)]).hard ? 'hard' : 'easy')
    const right = rows.filter((r) => route(r.text) === r.label).length
    const hard = rows.filter((r) => r.label === 'hard')
    const caught = hard.filter((r) => route(r.text) === 'hard').length
    expect(rows.length).toBeGreaterThan(100)
    expect(right / rows.length).toBeGreaterThanOrEqual(0.78)
    expect(caught / hard.length).toBeGreaterThanOrEqual(0.95)
  })

  test('test questions with choices are always hard (rule 4)', () => {
    expect(isMultipleChoice('Хүчний нэгж аль нь вэ? А) Н Б) Ж В) Вт Г) Па')).toBe(true)
    expect(isMultipleChoice('Which is a vector? A. mass B. speed C. velocity D. time')).toBe(true)
    expect(isMultipleChoice('huchnii negj ali ve? a) N b) J c) W d) Pa')).toBe(true)
    expect(isMultipleChoice('R1 = 4 Ом, R2 = 6 Ом. а) нийт эсэргүүцэл')).toBe(false)
    expect(isMultipleChoice('Хүч гэж юу вэ?')).toBe(false)
    expect(routeChat([user('Хүчний нэгж аль нь вэ? А) Н Б) Ж В) Вт Г) Па')])).toEqual({ hard: true, p: 1, why: 'test' })
  })

  test('typical questions', () => {
    expect(routeChat([user('Хүч гэж юу вэ?')]).hard).toBe(false)
    expect(routeChat([user('What is the unit of power?')]).hard).toBe(false)
    expect(routeChat([user('5 кг масстай бие 30° налуу дээр байна. Үрэлтийн коэффициент 0.2 бол хурдатгал ба 2 с-д явах замыг ол.')]).hard).toBe(true)
  })

  test('a photo is always hard', () => {
    const r = routeChat([{ role: 'user', parts: [{ text: 'Энэ' }, { inlineData: { mimeType: 'image/jpeg', data: 'AAAA' } }] }])
    expect(r).toEqual({ hard: true, p: 1, why: 'photo' })
  })

  test('a short follow-up after a hard problem stays hard; an old hard problem (4+ messages ago) no longer counts', () => {
    const hard = user('Биеийг 30° өнцгөөр 20 м/с хурдтай шидэв. Хамгийн их өндөр, нислэгийн хугацаа, тусах зай, газарт хүрэх хурдыг ол.')
    expect(routeChat([hard, reply, user('ойлгосонгүй')]).hard).toBe(true)
    expect(routeChat([hard, reply, user('баярлалаа'), reply, user('Хүч гэж юу вэ?'), reply, user('Ажил гэж юу вэ?'), reply, user('Масс гэж юу вэ?')]).hard).toBe(false)
  })
})
