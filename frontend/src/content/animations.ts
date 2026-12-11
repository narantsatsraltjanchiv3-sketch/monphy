/**
 * Section 1b: short physics animations (9:16 videos with Mongolian captions), grade 6 for now.
 *
 * The videos are NOT bundled with the app (≈2.3 GB). They live in a folder or bucket at
 * VITE_ANIMATIONS_URL (default `/animations`, i.e. frontend/public/animations in development),
 * next to the export's manifest.json. Paths in the manifest are relative to that folder.
 *
 * The reader is deliberately tolerant about the manifest layout: any object that points to an
 * .mp4 file is one animation; its poster (.jpg/.png/.webp), captions (.vtt), titles and
 * narration are picked up by file extension and key name. See docs/adding-animations.md.
 */
import type { Grade, Localized } from './types'

export type Animation = {
  id: string // e.g. "1.1-01"
  lessonId: string // e.g. "1.1"
  title: Localized
  video: string
  poster?: string
  captions?: string // Mongolian WebVTT
  narration?: string
  duration?: number // seconds
}

export type AnimationLesson = {
  id: string
  grade: Grade
  title: Localized
  items: Animation[]
}

export const animationsBaseUrl = () =>
  (import.meta.env.VITE_ANIMATIONS_URL ?? '/animations').trim().replace(/\/+$/, '')

type Json = unknown
type Obj = Record<string, Json>
const isObj = (x: Json): x is Obj => !!x && typeof x === 'object' && !Array.isArray(x)
const str = (x: Json) => (typeof x === 'string' && x.trim() ? x.trim() : undefined)

/** Every string value in an object and its nested plain objects (not arrays), with its key. */
function strings(o: Obj, prefix = ''): [string, string][] {
  const out: [string, string][] = []
  for (const [k, v] of Object.entries(o)) {
    const key = prefix ? `${prefix}.${k}` : k
    const s = str(v)
    if (s) out.push([key, s])
    else if (isObj(v)) out.push(...strings(v, key))
  }
  return out
}

const findFile = (pairs: [string, string][], ext: RegExp) => pairs.find(([, v]) => ext.test(v))?.[1]
const isShort = (o: Obj) => !!findFile(strings(o), /\.mp4(\?.*)?$/i)

/** Key split into lower-case words: "titleMn" / "title_mn" / "title.mn" → ["title", "mn"]. */
const words = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

/** Mongolian/English pair from keys like title.mn, title_mn, titleEn, mn_title or a plain title. */
function localized(o: Obj, word: string): Localized | undefined {
  const pairs = strings(o).filter(
    ([k, v]) => words(k).includes(word) && !/\.(mp4|jpe?g|png|webp|vtt|srt|json)$/i.test(v),
  )
  const en = pairs.find(([k]) => words(k).includes('en'))?.[1]
  const mn =
    pairs.find(([k]) => words(k).includes('mn'))?.[1] ??
    pairs.find(([k]) => !words(k).includes('en'))?.[1]
  if (!mn && !en) return undefined
  return { mn: mn ?? en!, en: en ?? mn! }
}
const titleOf = (o: Obj) => localized(o, 'title') ?? localized(o, 'name')

const LESSON_FROM_ID = /^(\d+\.\d+)/

/** Resolve a manifest path against the animations folder (absolute URLs are kept). */
const resolve = (base: string, p?: string) =>
  !p
    ? undefined
    : /^(https?:)?\/\//.test(p) || p.startsWith('/')
      ? p
      : `${base}/${p.replace(/^\.\//, '')}`

function toAnimation(o: Obj, base: string, lessonHint: string | undefined, n: number): Animation {
  const pairs = strings(o)
  const video = findFile(pairs, /\.mp4(\?.*)?$/i)!
  const fileStem = video
    .split('/')
    .pop()!
    .replace(/\.mp4.*$/i, '')
  const id = str(o.id) ?? str(o.slug) ?? fileStem
  const lessonId =
    str(o.lesson) ??
    str(o.lessonId) ??
    str(o.lesson_id) ??
    id.match(LESSON_FROM_ID)?.[1] ??
    lessonHint ??
    '1'
  const captions = findFile(pairs, /\.mn\.vtt$/i) ?? findFile(pairs, /\.vtt$/i)
  const narration = pairs
    .filter(([k]) => /narrat|script|transcript|text/i.test(k) && !words(k).includes('en'))
    .map(([, v]) => v)
    .sort((a, b) => b.length - a.length)[0]
  const duration = Number(o.duration ?? o.duration_s ?? o.durationSec ?? o.length)
  return {
    id,
    lessonId,
    title: titleOf(o) ?? { mn: `Animation ${n}`, en: `Animation ${n}` },
    video: resolve(base, video)!,
    poster: resolve(base, findFile(pairs, /\.(jpe?g|png|webp)$/i)),
    captions: resolve(base, captions),
    narration,
    duration: Number.isFinite(duration) && duration > 0 ? duration : undefined,
  }
}

/** Turn any reasonable manifest.json layout into lessons. Exported for tests. */
export function parseAnimationManifest(
  json: Json,
  base: string,
  grade: Grade = 6,
): AnimationLesson[] {
  const lessons = new Map<string, AnimationLesson>()
  const lessonTitles = new Map<string, Localized>()
  let count = 0

  const walk = (node: Json, lessonHint?: string) => {
    if (Array.isArray(node)) return node.forEach((x) => walk(x, lessonHint))
    if (!isObj(node)) return
    if (isShort(node)) {
      const a = toAnimation(node, base, lessonHint, ++count)
      const lesson = lessons.get(a.lessonId) ?? {
        id: a.lessonId,
        grade,
        title: { mn: `Хичээл ${a.lessonId}`, en: `Lesson ${a.lessonId}` },
        items: [],
      }
      if (!lesson.items.some((x) => x.id === a.id)) lesson.items.push(a)
      lessons.set(a.lessonId, lesson)
      return
    }
    // A container: if it names a lesson (id "1.1" or a title starting with "1.1"), remember it
    const own = Object.fromEntries(Object.entries(node).filter(([, v]) => !Array.isArray(v)))
    const title = titleOf(own)
    const id =
      str(node.id)?.match(/^\d+\.\d+$/)?.[0] ??
      str(node.lesson)?.match(/^\d+\.\d+$/)?.[0] ??
      str(node.code)?.match(/^\d+\.\d+$/)?.[0] ??
      title?.mn.match(LESSON_FROM_ID)?.[1]
    if (id && title) lessonTitles.set(id, title)
    for (const v of Object.values(node)) if (Array.isArray(v) || isObj(v)) walk(v, id ?? lessonHint)
  }
  walk(json)

  const byNumber = (a: string, b: string) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  return [...lessons.values()]
    .map((l) => {
      const t = lessonTitles.get(l.id)
      const strip = (s: string) =>
        s.replace(new RegExp(`^${l.id.replace('.', '\\.')}\\s*[.:—-]?\\s*`), '')
      return {
        ...l,
        title: t ? { mn: strip(t.mn) || t.mn, en: strip(t.en) || t.en } : l.title,
        items: l.items.sort((a, b) => byNumber(a.id, b.id)),
      }
    })
    .sort((a, b) => byNumber(a.id, b.id))
}

let cache: Promise<AnimationLesson[]> | undefined

/** Lessons for a grade; empty when the animations folder or its manifest isn't there. */
export async function getAnimationLessons(grade: Grade): Promise<AnimationLesson[]> {
  cache ??= (async () => {
    try {
      const base = animationsBaseUrl()
      const res = await fetch(`${base}/manifest.json`, { headers: { Accept: 'application/json' } })
      if (!res.ok || !/json/i.test(res.headers.get('content-type') ?? '')) return []
      return parseAnimationManifest(await res.json(), base)
    } catch {
      return []
    }
  })()
  return (await cache).filter((l) => l.grade === grade)
}

export const resetAnimationCache = () => {
  cache = undefined
}
