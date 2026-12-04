/**
 * One interface for "the AI", whichever way the student uses it:
 * - 'monphy': MonPhy AI on our server with MonPhy's key (free daily questions, paid plans)
 * - 'own':    the student's own Gemini key, straight from the device to Google (no limits)
 */
import type { ChatMessage, GeminiClient } from '../lib/gemini'
import { streamMonphyAi } from '../lib/monphyAi'
import {
  buildSystemInstruction,
  type AnswerStyle,
  type Difficulty,
  type Lang,
  type TeacherGrade,
} from '../teacher/prompt'
import { animationPrompt, diagramPrompt, VISUAL_SYSTEM } from '../visuals/prompts'

export type AiSource = 'monphy' | 'own'
export type VisualKind = 'diagram' | 'animation'

export type AiEngine = {
  source: AiSource
  /** Stream an AI Teacher answer. */
  streamChat(
    contents: ChatMessage[],
    opts: {
      grade: TeacherGrade
      difficulty: Difficulty
      style: AnswerStyle
      signal?: AbortSignal
    },
  ): AsyncGenerator<string>
  /** Whole text of a diagram (SVG) or animation (HTML) answer. */
  visual(kind: VisualKind, topic: string, lang: Lang, signal?: AbortSignal): Promise<string>
  /** Image generation is only offered with the student's own key (it is costly). */
  client: GeminiClient | null
}

export function ownKeyEngine(client: GeminiClient): AiEngine {
  return {
    source: 'own',
    client,
    streamChat: (contents, { grade, difficulty, style, signal }) =>
      client.stream(contents, {
        systemInstruction: buildSystemInstruction(grade, difficulty, style),
        temperature: 0.4,
        signal,
      }),
    async visual(kind, topic, lang, signal) {
      const prompt = kind === 'diagram' ? diagramPrompt(topic, lang) : animationPrompt(topic, lang)
      const { text } = await client.generate([{ role: 'user', parts: [{ text: prompt }] }], {
        systemInstruction: VISUAL_SYSTEM,
        temperature: 0.3,
        signal,
      })
      return text
    },
  }
}

export function monphyEngine(): AiEngine {
  return {
    source: 'monphy',
    client: null,
    streamChat: (contents, { grade, difficulty, style, signal }) =>
      streamMonphyAi({ kind: 'chat', grade, difficulty, style, contents }, signal),
    async visual(kind, topic, lang, signal) {
      let text = ''
      for await (const piece of streamMonphyAi({ kind, lang, topic }, signal)) text += piece
      return text
    },
  }
}
