import type { StreamFn, TokenUsage } from '../src/ai/gemini'
import { fixLetters, isBroken } from '../src/ai/letters'

async function* say(pieces: string[], usage: TokenUsage = { prompt: 10, output: 5, thoughts: 0 }) {
  for (const p of pieces) yield p
  return usage
}
async function read(gen: AsyncGenerator<string, TokenUsage>) {
  let text = ''
  for (;;) {
    const s = await gen.next()
    if (s.done) return { text, usage: s.value }
    text += s.value
  }
}
const fixer = (answer: string) => vi.fn<StreamFn>(() => say([answer], { prompt: 3, output: 2, thoughts: 0 }))

test('only Cyrillic mixed with a foreign alphabet is broken', () => {
  for (const w of ['Ньютоნის', 'буюว', 'хובьд']) expect(isBroken(w), w).toBe(true)
  for (const w of ['Ньютоны', 'өгөгдсөн', 'velocity', 'Δх', 'Eк', '速度']) expect(isBroken(w), w).toBe(false)
})

test('a broken word is corrected even when it arrives in two pieces; its tokens are counted', async () => {
  const stream = fixer('Ньютоны')
  const out = await read(fixLetters(say(['Энэ бол **Ньюто', 'ნის** хууль', ': $F = ma$.']), stream))
  expect(out.text).toBe('Энэ бол **Ньютоны** хууль: $F = ma$.')
  expect(out.usage).toEqual({ prompt: 13, output: 7, thoughts: 0 })
  expect(stream).toHaveBeenCalledTimes(1)
})

test('a normal answer is not changed and asks nothing extra', async () => {
  const stream = fixer('x')
  const pieces = ['Хүч', ' $F_{нийт}', ' = 5$ м/с²\n\n', '1. Δх = 0,5 м']
  expect((await read(fixLetters(say(pieces), stream))).text).toBe(pieces.join(''))
  expect(stream).not.toHaveBeenCalled()
})

test('a bad or failed correction keeps the word; errors of the answer itself still come through', async () => {
  expect((await read(fixLetters(say(['буюว юм']), fixer('The word is буюу')))).text).toBe('буюว юм')
  const failing = vi.fn<StreamFn>(() => {
    throw new Error('down')
  })
  expect((await read(fixLetters(say(['буюว юм']), failing))).text).toBe('буюว юм')
  // eslint-disable-next-line require-yield
  const broken = (async function* (): AsyncGenerator<string, TokenUsage> {
    throw new Error('answer failed')
  })()
  await expect(read(fixLetters(broken, failing))).rejects.toThrow('answer failed')
})

test('at most 5 corrections in one answer', async () => {
  const stream = fixer('буюу')
  await read(fixLetters(say([Array(9).fill('буюว').join(' ')]), stream))
  expect(stream).toHaveBeenCalledTimes(5)
})
