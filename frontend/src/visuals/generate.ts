import type { AiEngine } from '../ai/engine'
import type { GeminiClient } from '../lib/gemini'
import { GeminiError } from '../lib/gemini'
import { buildAnimationDoc } from './animationDoc'
import { extractHtml, extractSvg } from './extract'
import { illustrationPrompt } from './prompts'
import { sanitizeSvg } from './sanitizeSvg'

type Lang = 'mn' | 'en'

/** AI → SVG → sanitized SVG string. Throws GeminiError or VisualError. */
export async function generateDiagram(
  engine: AiEngine,
  topic: string,
  lang: Lang,
  signal?: AbortSignal,
) {
  return sanitizeSvg(extractSvg(await engine.visual('diagram', topic, lang, signal)))
}

/** AI → HTML → sandbox-ready document. Throws GeminiError or VisualError. */
export async function generateAnimation(
  engine: AiEngine,
  topic: string,
  lang: Lang,
  signal?: AbortSignal,
) {
  return buildAnimationDoc(extractHtml(await engine.visual('animation', topic, lang, signal)), lang)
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
