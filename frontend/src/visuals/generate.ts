import type { GeminiClient } from '../lib/gemini'
import { GeminiError } from '../lib/gemini'
import { buildAnimationDoc } from './animationDoc'
import { extractHtml, extractSvg } from './extract'
import { animationPrompt, diagramPrompt, illustrationPrompt, VISUAL_SYSTEM } from './prompts'
import { sanitizeSvg } from './sanitizeSvg'

type Lang = 'mn' | 'en'

const ask = (client: GeminiClient, prompt: string, signal?: AbortSignal) =>
  client.generate([{ role: 'user', parts: [{ text: prompt }] }], {
    systemInstruction: VISUAL_SYSTEM,
    temperature: 0.3,
    signal,
  })

/** Gemini → SVG → sanitized SVG string. Throws GeminiError or VisualError. */
export async function generateDiagram(
  client: GeminiClient,
  topic: string,
  lang: Lang,
  signal?: AbortSignal,
) {
  const { text } = await ask(client, diagramPrompt(topic, lang), signal)
  return sanitizeSvg(extractSvg(text))
}

/** Gemini → HTML → sandbox-ready document. Throws GeminiError or VisualError. */
export async function generateAnimation(
  client: GeminiClient,
  topic: string,
  lang: Lang,
  signal?: AbortSignal,
) {
  const { text } = await ask(client, animationPrompt(topic, lang), signal)
  return buildAnimationDoc(extractHtml(text), lang)
}

/** Native image generation, if the student's Gemini account has an image model. */
export async function generateIllustration(
  client: GeminiClient,
  topic: string,
  lang: Lang,
  signal?: AbortSignal,
) {
  const models = await client.listImageModels(signal)
  const model = models.find((m) => /flash/i.test(m.id)) ?? models[0]
  if (!model) throw new GeminiError('model-unavailable', 'No image model')
  return client.generateImage(illustrationPrompt(topic, lang), model.id, signal)
}
