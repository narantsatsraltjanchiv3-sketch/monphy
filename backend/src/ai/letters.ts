/**
 * The AI sometimes puts letters of another alphabet inside a Mongolian word ("Ньютоნის", "буюว").
 * Asking it not to does not help, so finished words are checked while the answer streams, and a
 * broken one is corrected with one tiny extra question. If that fails, the word is sent as it was.
 */
import { env } from '../lib/env'
import { noTokens, type StreamFn, type TokenUsage } from './gemini'

const REPAIR_TIMEOUT_MS = 4000
/** Stop paying for corrections if an answer is full of broken words. */
const MAX_REPAIRS = 5

const WORDS = /[\p{L}\p{M}]+/gu
const CYRILLIC = /\p{Script=Cyrillic}/u
const FOREIGN = /(?![\p{Script=Cyrillic}\p{Script=Latin}\p{Script=Greek}])\p{L}/u
/** Cyrillic mixed with an alphabet that is never used in Mongolian or in formulas. */
export const isBroken = (word: string) => CYRILLIC.test(word) && FOREIGN.test(word)

const SYSTEM =
  'You correct one Mongolian word. It was typed with some letters from a wrong alphabet. ' +
  'Reply with ONLY the correctly spelled word in Mongolian Cyrillic, with the ending that fits the sentence. No other text.'

async function repair(word: string, sentence: string, stream: StreamFn, signal: AbortSignal | undefined, total: TokenUsage): Promise<string> {
  const timeout = AbortSignal.timeout(REPAIR_TIMEOUT_MS)
  try {
    const it = stream(
      {
        model: env.standardModel,
        contents: [{ role: 'user', parts: [{ text: `Sentence: ${sentence}\nWrong word: ${word}` }] }],
        systemInstruction: SYSTEM,
        temperature: 0,
        maxOutputTokens: 60,
      },
      signal ? AbortSignal.any([signal, timeout]) : timeout,
    )
    let out = ''
    let step = await it.next()
    while (!step.done) {
      out += step.value
      step = await it.next()
    }
    total.prompt += step.value.prompt
    total.output += step.value.output
    total.thoughts += step.value.thoughts
    const fixed = out.trim()
    return /^[\p{Script=Cyrillic}-]+$/u.test(fixed) && fixed.length <= word.length + 6 ? fixed : word
  } catch {
    return word
  }
}

/** The same answer stream, sent in whole words, with broken words corrected. `extra` = tokens used for corrections. */
export async function* fixLetters(source: AsyncGenerator<string, TokenUsage>, stream: StreamFn, signal?: AbortSignal, extra: TokenUsage = noTokens()): AsyncGenerator<string, TokenUsage> {
  let repairs = 0
  let before = ''
  let buffer = ''
  const clean = async (text: string) => {
    let out = ''
    let from = 0
    for (const m of text.matchAll(WORDS)) {
      if (!isBroken(m[0]) || repairs >= MAX_REPAIRS) continue
      repairs++
      out += text.slice(from, m.index)
      const after = text.slice(m.index + m[0].length, m.index + m[0].length + 80)
      out += await repair(m[0], `${(before + out).slice(-200)}${m[0]}${after}`, stream, signal, extra)
      from = m.index + m[0].length
    }
    out += text.slice(from)
    before = (before + out).slice(-200)
    return out
  }
  for (;;) {
    const step = await source.next()
    if (step.done) {
      if (buffer) yield await clean(buffer)
      return { prompt: step.value.prompt + extra.prompt, output: step.value.output + extra.output, thoughts: step.value.thoughts + extra.thoughts }
    }
    buffer += step.value
    // keep a half-finished word until the rest of it arrives
    const end = buffer.search(/[\p{L}\p{M}]*$/u)
    if (end > 0) {
      const ready = buffer.slice(0, end)
      buffer = buffer.slice(end)
      yield await clean(ready)
    }
  }
}
