/**
 * What the API returns for images, formulas and progress, built from stored rows. Shared by the AWS Lambda
 * handlers (rows from DynamoDB) and the Cloudflare Worker (rows from D1), so both answer exactly the same.
 * No cloud SDK here.
 */
import { isGrade, isSlug } from '../lib/validate'

export type ImageRow = Record<string, unknown> & { grade: number; sk: string }
export type FormulaRow = Record<string, unknown> & { topicId: string; sk: string }
type Query = Record<string, string | undefined>

// ---------- images: rows "TOPIC#<id>" | "IMAGE#<id>" per grade ----------

export function parseImagesQuery(q: Query): { ok: true; grade?: number; topic?: string } | { ok: false; message: string } {
  const grade = q.grade !== undefined ? Number(q.grade) : undefined
  if (grade !== undefined && !isGrade(grade)) return { ok: false, message: 'grade must be 6 to 12' }
  if (q.topic !== undefined && !isSlug(q.topic)) return { ok: false, message: 'topic is not valid' }
  if (q.topic && grade === undefined) return { ok: false, message: 'topic needs a grade' }
  return { ok: true, grade, topic: q.topic || undefined }
}

const byOrder = (a: ImageRow, b: ImageRow) => a.grade - b.grade || (Number(a.order) || 0) - (Number(b.order) || 0)

/** imagesBaseUrl: CDN in front of the image files (AWS). Empty: rows keep their own src (Cloudflare, local). */
export function imagesView(all: ImageRow[], topic: string | undefined, imagesBaseUrl: string) {
  const rows = [...all].sort(byOrder)
  const topics = rows
    .filter((r) => r.sk.startsWith('TOPIC#') && (!topic || r.sk === `TOPIC#${topic}`))
    .map((r) => ({ id: r.sk.slice(6), grade: r.grade, name: r.name }))
  const images = rows
    .filter((r) => r.sk.startsWith('IMAGE#') && (!topic || r.topicId === topic))
    .map((r) => ({
      id: r.sk.slice(6),
      grade: r.grade,
      topicId: r.topicId,
      title: r.title,
      description: r.description,
      src: typeof r.key === 'string' && imagesBaseUrl ? `${imagesBaseUrl}/${r.key}` : r.src,
      width: r.width,
      height: r.height,
      tags: r.tags ?? [],
    }))
  return { topics, images }
}

// ---------- formulas: rows "#TOPIC" | "F#<id>" per topic ----------

const order = (r: FormulaRow) => Number(r.order) || 0

export function formulasView(rows: FormulaRow[]) {
  const topics = rows
    .filter((r) => r.sk === '#TOPIC')
    .sort((a, b) => order(a) - order(b))
    .map((r) => ({ id: r.topicId, name: r.name, icon: r.icon, description: r.description }))
  const topicOrder = new Map(topics.map((t, i) => [t.id, i]))
  const formulas = rows
    .filter((r) => r.sk.startsWith('F#'))
    .sort((a, b) => (topicOrder.get(a.topicId) ?? 0) - (topicOrder.get(b.topicId) ?? 0) || order(a) - order(b))
    .map((r) => ({
      id: r.sk.slice(2),
      topicId: r.topicId,
      name: r.name,
      latex: r.latex,
      latexEn: r.latexEn,
      variables: r.variables,
      usage: r.usage,
      example: r.example,
      grades: r.grades,
    }))
  return { topics, formulas }
}

// ---------- progress ----------

export function progressView(item: Record<string, unknown> | null | undefined, fallbackUpdatedAt: string | null = null) {
  return { favorites: item?.favorites ?? [], lastOpened: item?.lastOpened ?? null, updatedAt: item?.updatedAt ?? fallbackUpdatedAt }
}
