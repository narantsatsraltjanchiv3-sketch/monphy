import { readFileSync } from 'node:fs'
import { features, N_FEATURES, tokens } from '../src/ai/router/features'
import model from '../src/ai/router/model.json'
import { predict, routeChat } from '../src/ai/router/router'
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
  test('on the held-out test set it is right at least 90% of the time and catches 90% of hard questions', () => {
    const rows = readFileSync(new URL('../ml/router/test.jsonl', import.meta.url), 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((l) => JSON.parse(l) as { text: string; label: string })
    const right = rows.filter((r) => (predict(r.text) >= model.threshold ? 'hard' : 'easy') === r.label).length
    const hard = rows.filter((r) => r.label === 'hard')
    const caught = hard.filter((r) => predict(r.text) >= model.threshold).length
    expect(right / rows.length).toBeGreaterThanOrEqual(0.9)
    expect(caught / hard.length).toBeGreaterThanOrEqual(0.9)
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
    const hard = user('Хоёр машин бие бие рүүгээ 60 км/ц ба 90 км/ц хурдтай явж байна. Хоорондын зай 300 км бол хэзээ, хаана уулзах вэ?')
    expect(routeChat([hard, reply, user('ойлгосонгүй')]).hard).toBe(true)
    expect(routeChat([hard, reply, user('баярлалаа'), reply, user('Хүч гэж юу вэ?'), reply, user('Ажил гэж юу вэ?'), reply, user('Масс гэж юу вэ?')]).hard).toBe(false)
  })
})
