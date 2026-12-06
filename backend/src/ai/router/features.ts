/**
 * Smart model choice, step 1: turn a question into numbers the model can use.
 *
 * Word features ("hashing trick"): every word, the first 4 letters of every longer word (a cheap way to
 * ignore Mongolian endings: хурдатгалыг → хурд), and every pair of neighbouring words are mapped to one of
 * DIM buckets with a hash. Numbers become "<n>" so 12 and 300 count as the same thing.
 * Shape features: length, how many numbers, sub-questions (a) b) …), sentences, "=" signs, how many things
 * are asked (the last sentence's list: "хурдатгал, хугацаа ба замыг ол" = 3) and angles (inclines, throws).
 *
 * The same code runs while training (scripts/train-router.ts) and in the app, so they can't drift apart.
 */
export const DIM = 4096
// Count buckets let the (linear) model learn cut-offs such as "4 or more steps" (LABELING.md rule 3).
const bins = (name: string, labels: string[]) => labels.map((l) => `${name}=${l}`)
export const SHAPE = [
  'length', 'numbers', 'subQuestions', 'sentences', 'equations', 'askedItems', 'angle',
  ...bins('numbers', ['0', '1', '2', '3', '4', '5', '6+']),
  ...bins('asked', ['1', '2', '3', '4+']),
  ...bins('load', ['0-2', '3', '4', '5', '6', '7', '8+']),
  ...bins('questionMarks', ['0', '1', '2+']),
] as const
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
  const sentencesList = text.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim())
  const asked = sentencesList[sentencesList.length - 1] ?? ''
  // ", " (not the decimal comma in 12,5) or "ба / болон / and" between the things asked
  const askedItems = 1 + (asked.match(/,\s|\s(?:ба|болон|ba|bolon|and)\s/giu) ?? []).length
  const angle = /°|градус|gradus|degree|өнцөг/iu.test(text) ? 1 : 0
  const shape = [
    Math.log1p(text.length) / 5,
    Math.min(numbers, 8) / 4,
    Math.min(subQuestions, 4) / 2,
    Math.min(sentences, 5) / 3,
    Math.min((text.match(/=/g) ?? []).length, 4) / 2,
    Math.min(askedItems, 5) / 2,
    angle,
  ]
  const oneHot = (value: number, edges: number[]) => edges.map((e, i) => (value >= e && (i === edges.length - 1 || value < edges[i + 1]) ? 1 : 0))
  const load = numbers + askedItems
  shape.push(
    ...oneHot(numbers, [0, 1, 2, 3, 4, 5, 6]),
    ...oneHot(askedItems, [1, 2, 3, 4]),
    ...oneHot(load, [0, 3, 4, 5, 6, 7, 8]),
    ...oneHot((text.match(/\?/g) ?? []).length, [0, 1, 2]),
  )
  shape.forEach((v, j) => v && x.set(DIM + j, v))
  return x
}
