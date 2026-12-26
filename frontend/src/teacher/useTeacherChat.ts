import { useCallback, useEffect, useRef, useState } from 'react'
import type { AiEngine } from '../ai/engine'
import { GeminiError, type GeminiErrorKind } from '../lib/gemini'
import { deleteChat, loadChat, saveChat } from './chatStore'
import {
  normalizeMath,
  type AnswerStyle,
  toGeminiContents,
  type Attachment,
  type ChatMsg,
  type Difficulty,
  type Lang,
  type TeacherGrade,
} from './prompt'

export type ChatErrorKind = GeminiErrorKind | 'empty'

type Options = {
  userId: string
  engine: AiEngine
  lang: Lang
  grade: TeacherGrade
  difficulty: Difficulty
  style: AnswerStyle
}

const newId = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`).toString()

/** Chat state for the AI Teacher: send, stream, stop, retry, persist, clear. Never throws. */
export function useTeacherChat({ userId, engine, lang, grade, difficulty, style }: Options) {
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [loaded, setLoaded] = useState(false)
  const [streaming, setStreaming] = useState(false)
  const latest = useRef<ChatMsg[]>([])
  const abort = useRef<AbortController | null>(null)

  const update = useCallback((fn: (m: ChatMsg[]) => ChatMsg[]) => {
    setMessages((prev) => {
      const next = fn(prev)
      latest.current = next
      return next
    })
  }, [])

  // Load this student's saved conversation
  useEffect(() => {
    let alive = true
    void loadChat(userId).then((saved) => {
      if (!alive) return
      // If the student already sent something while loading, keep it after the saved history
      const merged = latest.current.length ? [...saved, ...latest.current] : saved
      latest.current = merged
      setMessages(merged)
      setLoaded(true)
    })
    return () => {
      alive = false
      abort.current?.abort()
    }
  }, [userId])

  // Save after each finished answer
  useEffect(() => {
    if (loaded && !streaming) void saveChat(userId, messages)
  }, [loaded, streaming, messages, userId])

  /** Stream an answer for the conversation `history` (which ends with the student's turn). */
  const answer = useCallback(
    async (history: ChatMsg[]) => {
      const modelId = newId()
      update(() => [...history, { id: modelId, role: 'model', text: '', createdAt: Date.now() }])
      setStreaming(true)
      const ctrl = new AbortController()
      abort.current = ctrl
      const setModel = (patch: Partial<ChatMsg>) =>
        update((all) => all.map((m) => (m.id === modelId ? { ...m, ...patch } : m)))

      let text = ''
      try {
        const contents = toGeminiContents(history, lang)
        for await (const piece of engine.streamChat(contents, {
          grade,
          difficulty,
          style,
          signal: ctrl.signal,
        })) {
          text += piece
          setModel({ text: normalizeMath(text) })
        }
        if (!text.trim()) setModel({ error: 'empty' })
      } catch (e) {
        const kind: ChatErrorKind = e instanceof GeminiError ? e.kind : 'unknown'
        if (kind === 'aborted') {
          // Student pressed Stop: keep what arrived, drop an empty bubble
          if (!text.trim()) update((all) => all.filter((m) => m.id !== modelId))
        } else {
          setModel({ error: kind, text: normalizeMath(text) })
        }
      } finally {
        if (abort.current === ctrl) abort.current = null
        setStreaming(false)
      }
    },
    [engine, lang, grade, difficulty, style, update],
  )

  const send = useCallback(
    async (text: string, attachments: Attachment[] = []) => {
      if (streaming || (!text.trim() && !attachments.length)) return
      const userMsg: ChatMsg = {
        id: newId(),
        role: 'user',
        text: text.trim(),
        attachments,
        createdAt: Date.now(),
      }
      await answer([...latest.current, userMsg])
    },
    [answer, streaming],
  )

  /** Ask again for the last question (after an error or an empty answer). */
  const retry = useCallback(async () => {
    if (streaming) return
    const all = latest.current
    let end = all.length
    while (end > 0 && all[end - 1].role === 'model') end--
    if (end === 0) return
    await answer(all.slice(0, end))
  }, [answer, streaming])

  const stop = useCallback(() => abort.current?.abort(), [])

  const markReported = useCallback(
    (id: string) => update((all) => all.map((m) => (m.id === id ? { ...m, reported: true } : m))),
    [update],
  )

  const clear = useCallback(async () => {
    abort.current?.abort()
    await deleteChat(userId)
    update(() => [])
  }, [userId, update])

  return { messages, loaded, streaming, send, retry, stop, clear, markReported }
}
