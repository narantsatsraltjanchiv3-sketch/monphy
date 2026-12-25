/**
 * What an answer costs MonPhy, from Google's token counts (thinking tokens are billed as output).
 * Prices in USD per 1 million tokens, Gemini API standard prices from 1 January 2027 (the higher ones,
 * so the monthly money limit is never too generous). Update here if Google changes prices.
 */
import type { GenerateRequest, TokenUsage } from './gemini'

type Price = { input: number; output: number }

const PRICES: { match: RegExp; price: Price }[] = [
  { match: /^gemini-3\.5-flash-lite/, price: { input: 0.3, output: 2.5 } },
  { match: /^gemini-2\.5-flash-lite/, price: { input: 0.1, output: 0.4 } },
  { match: /^gemini-2\.5-flash/, price: { input: 0.3, output: 2.5 } },
]
/** Newest Flash (gemini-flash-latest, 3.x) and anything unknown: the higher price, to be safe. */
const DEFAULT_PRICE: Price = { input: 1.5, output: 7.5 }

export const priceOf = (model: string): Price => PRICES.find((p) => p.match.test(model))?.price ?? DEFAULT_PRICE

/** Cost in micro-dollars (1 USD = 1 000 000), rounded up. */
export function costMicros(model: string, usage: { prompt: number; output: number; thoughts: number }): number {
  const p = priceOf(model)
  return Math.ceil(usage.prompt * p.input + (usage.output + usage.thoughts) * p.output)
}

export const usdToMicros = (usd: number) => Math.round(usd * 1_000_000)

/**
 * Budgets are counted in мөнгө (1 ₮ = 100 мөнгө), whole numbers, so tiny answer costs add up exactly.
 * `mntPerUsd` is the one exchange-rate setting (env.mntPerUsd). Rounded up: never under-counted.
 */
export const MONGO_PER_MNT = 100
export const mntToMongo = (mnt: number) => Math.round(mnt * MONGO_PER_MNT)
export const microsToMongo = (micros: number, mntPerUsd: number) => Math.ceil((micros * mntPerUsd * MONGO_PER_MNT) / 1_000_000)

/**
 * Tokens of an answer that was stopped before Google sent any counts (it was still reading or thinking).
 * Measured December 2026: Mongolian ≈ 2 characters per token, gemini-3.8-flash thinks ≈ 130 tokens a second.
 */
const CHARS_PER_TOKEN = 2
const THINKING_PER_SECOND = 150
const PHOTO_TOKENS = 1120
export function estimateTokens(req: GenerateRequest, ms: number): TokenUsage {
  let prompt = req.systemInstruction.length / CHARS_PER_TOKEN
  for (const c of req.contents) for (const p of c.parts) prompt += 'text' in p ? p.text.length / CHARS_PER_TOKEN : PHOTO_TOKENS
  return { prompt: Math.ceil(prompt), output: 0, thoughts: Math.min(req.maxOutputTokens, Math.ceil((ms / 1000) * THINKING_PER_SECOND)) }
}
