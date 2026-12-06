/**
 * Smart model choice, step 2: is this question easy or hard?
 *
 * A logistic-regression model (trained by `npm run train:router`, weights in model.json) gives the
 * probability that a question is hard. Pro/Max students' hard questions go to the best model; easy ones
 * (definitions, units, problems of 1–3 steps) go to the standard model, which is about 4–5× cheaper and just as
 * good for them, and they don't use up the student's monthly best-model share.
 *
 * The labelling rules are in ml/router/LABELING.md. Rules on top of the model (so a mistake costs quality
 * as rarely as possible):
 * - a photo in the last 3 student messages → hard (usually a whole exam problem)
 * - a test question with choices A/B/C/D or А/Б/В/Г → hard, always (exam answers must be right)
 * - follow-ups: the hardest of the last 3 student messages decides, so "b) хэсгийг бод" after a hard
 *   problem stays on the best model
 */
import type { Content } from '../gemini'
import { features, N_FEATURES } from './features'
import { isMultipleChoice } from './rules'

export { isMultipleChoice }
import model from './model.json'

export type RouterModel = { bias: number; threshold: number; weights: number[] }

if (model.weights.length !== N_FEATURES) throw new Error('router model.json does not match features.ts: run npm run train:router')

export function predict(text: string, m: RouterModel = model): number {
  let z = m.bias
  for (const [i, v] of features(text)) z += (m.weights[i] ?? 0) * v
  return 1 / (1 + Math.exp(-z))
}

export type Route = { hard: boolean; p: number; why: 'model' | 'photo' | 'test' }

export function routeChat(contents: Content[], m: RouterModel = model): Route {
  const recent = contents.filter((c) => c.role === 'user').slice(-3)
  if (recent.some((c) => c.parts.some((p) => 'inlineData' in p))) return { hard: true, p: 1, why: 'photo' }
  let p = 0
  for (const c of recent) {
    const text = c.parts.map((x) => ('text' in x ? x.text : '')).join(' ')
    if (isMultipleChoice(text)) return { hard: true, p: 1, why: 'test' }
    if (text.trim()) p = Math.max(p, predict(text, m))
  }
  return { hard: p >= m.threshold, p, why: 'model' }
}
