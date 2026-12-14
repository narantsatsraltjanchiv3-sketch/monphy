/**
 * Animated videos: the "Амьдрал дахь физик" (Physics in Our Life) Shorts and the
 * "Ирээдүйн инженер" (Future Engineer) career videos.
 *
 * The index lives at /videos/manifest.json (public/videos), with posters and captions next to it.
 * The MP4s are in the separate monphy-videos repo; each entry's `video_url` points there.
 * Set VITE_VIDEO_BASE_URL (e.g. a Cloudflare R2 bucket URL) to play them from another host
 * instead: the file's `video_path` is appended to it.
 */
import type { Localized } from './types'

type RawVideo = {
  id: string
  number: number
  title_mn: string
  title_en: string
  poster: string
  captions_vtt: string
  duration_s: number
  video_url: string
  video_path: string
  transcript_mn?: string
  engineer?: string
}

type RawManifest = {
  physics: {
    series: { title_mn: string; title_en: string; grade?: string }
    chapters: {
      number: number
      title_mn: string
      title_en: string
      lessons: { code: string; title_mn: string; title_en: string; shorts: RawVideo[] }[]
    }[]
  }
  careers: { series: { title_mn: string; title_en: string }; videos: RawVideo[] }
}

export type Video = {
  id: string
  number: number
  title: Localized
  src: string
  poster: string
  captions: string
  durationS: number
  transcript?: string
  /** The group (lesson code or "careers") this video belongs to. */
  group: string
}

export type VideoGroup = {
  /** Lesson code such as "1.1", or "careers". */
  id: string
  title: Localized
  videos: Video[]
}

export type VideoLibrary = {
  physics: {
    title: Localized
    chapters: { number: number; title: Localized; lessons: VideoGroup[] }[]
  }
  careers: VideoGroup
}

export const CAREERS = 'careers'
const MANIFEST_URL = '/videos/manifest.json'

const asset = (path: string) => `/videos/${path}`

function videoSrc(v: RawVideo) {
  const base = (import.meta.env.VITE_VIDEO_BASE_URL ?? '').trim().replace(/\/+$/, '')
  return base ? `${base}/${v.video_path}` : v.video_url
}

function toVideo(v: RawVideo, group: string): Video {
  return {
    id: v.id,
    number: v.number,
    title: { mn: v.title_mn, en: v.title_en },
    src: videoSrc(v),
    poster: asset(v.poster),
    captions: asset(v.captions_vtt),
    durationS: v.duration_s,
    transcript: v.transcript_mn,
    group,
  }
}

export function parseLibrary(raw: RawManifest): VideoLibrary {
  return {
    physics: {
      title: { mn: raw.physics.series.title_mn, en: raw.physics.series.title_en },
      chapters: raw.physics.chapters.map((c) => ({
        number: c.number,
        title: { mn: c.title_mn, en: c.title_en },
        lessons: c.lessons.map((l) => ({
          id: l.code,
          title: { mn: l.title_mn, en: l.title_en },
          videos: l.shorts.map((s) => toVideo(s, l.code)),
        })),
      })),
    },
    careers: {
      id: CAREERS,
      title: { mn: raw.careers.series.title_mn, en: raw.careers.series.title_en },
      videos: raw.careers.videos.map((v) => toVideo(v, CAREERS)),
    },
  }
}

let cached: Promise<VideoLibrary> | undefined

export function getVideoLibrary(): Promise<VideoLibrary> {
  cached ??= fetch(MANIFEST_URL)
    .then((r) => {
      if (!r.ok) throw new Error(`manifest ${r.status}`)
      return r.json() as Promise<RawManifest>
    })
    .then(parseLibrary)
    .catch((e: unknown) => {
      cached = undefined // let the next visit try again
      throw e
    })
  return cached
}

/** For tests. */
export function resetVideoLibrary() {
  cached = undefined
}

export function findGroup(lib: VideoLibrary, id: string): VideoGroup | undefined {
  if (id === CAREERS) return lib.careers
  for (const c of lib.physics.chapters) {
    const lesson = c.lessons.find((l) => l.id === id)
    if (lesson) return lesson
  }
  return undefined
}

export function formatDuration(s: number) {
  const total = Math.round(s)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}
