/**
 * Smart model choice, step 1: turn a question into numbers the model can use.
 *
 * Word features ("hashing trick"): every word, the first 4 letters of every longer word (a cheap way to
 * ignore Mongolian endings: хурдатгалыг → хурд), and every pair of neighbouring words are mapped to one of
 * DIM buckets with a hash. Numbers become "<n>" so 12 and 300 count as the same thing.
 * Shape features: length, how many numbers, sub-questions (a) b) …), sentences, "=" signs.
 *
 * The same code runs while training (scripts/train-router.ts) and in the app, so they can't drift apart.
 */
export const DIM = 4096
export const SHAPE = ['length', 'numbers', 'subQuestions', 'sentences', 'equations'] as const
export const N_FEATURES = DIM + SHAPE.length

/** Sparse vector: feature index → value. */
export type Features = Map<number, number>

function fnv1a(s: string) {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

const NUMBER = /^\d+(?:[.,]\d+)?$/

export function tokens(text: string): string[] {
  const words = text.normalize('NFKC').toLowerCase().match(/\p{L}+|\d+(?:[.,]\d+)?/gu) ?? []
  return words.map((w) => (NUMBER.test(w) ? '<n>' : w))
}

export function features(text: string): Features {
  const words = tokens(text)
  const keys: string[] = []
  words.forEach((w, i) => {
    keys.push(`w:${w}`)
    if (w.length > 4) keys.push(`p:${w.slice(0, 4)}`)
    if (i > 0) keys.push(`b:${words[i - 1]}_${w}`)
  })
  const x: Features = new Map()
  const scale = 1 / Math.sqrt(Math.max(1, keys.length))
  for (const k of keys) {
    const i = fnv1a(k) % DIM
    x.set(i, (x.get(i) ?? 0) + scale)
  }

  const numbers = words.filter((w) => w === '<n>').length
  const subQuestions = (text.match(/(^|\s)[a-dа-г1-4][).]\s/giu) ?? []).length
  const sentences = text.split(/[.?!]+\s|[?!]$/).filter((s) => s.trim()).length
  const shape = [
    Math.log1p(text.length) / 5,
    Math.min(numbers, 8) / 4,
    Math.min(subQuestions, 4) / 2,
    Math.min(sentences, 5) / 3,
    Math.min((text.match(/=/g) ?? []).length, 4) / 2,
  ]
  shape.forEach((v, j) => v && x.set(DIM + j, v))
  return x
}
