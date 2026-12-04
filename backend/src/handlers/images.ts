/**
 * GET /images            → every grade
 * GET /images?grade=7    → one grade
 * GET /images?grade=7&topic=motion
 * Table: PK grade (N), SK sk: "TOPIC#<id>" | "IMAGE#<id>"
 */
import { QueryCommand, ScanCommand } from '@aws-sdk/lib-dynamodb'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { badRequest, cacheable, json, logError, serverError } from '../lib/http'
import { isGrade, isSlug } from '../lib/validate'
import type { AuthedEvent } from './types'

type Row = Record<string, unknown> & { grade: number; sk: string }

async function loadRows(grade?: number): Promise<Row[]> {
  const rows: Row[] = []
  let start: Record<string, unknown> | undefined
  do {
    const out = grade
      ? await db().send(new QueryCommand({ TableName: env.imagesTable, KeyConditionExpression: 'grade = :g', ExpressionAttributeValues: { ':g': grade }, ExclusiveStartKey: start }))
      : await db().send(new ScanCommand({ TableName: env.imagesTable, ExclusiveStartKey: start }))
    rows.push(...((out.Items ?? []) as Row[]))
    start = out.LastEvaluatedKey
  } while (start)
  return rows
}

const byOrder = (a: Row, b: Row) => (a.grade - b.grade) || (Number(a.order) || 0) - (Number(b.order) || 0)

export async function handler(event: AuthedEvent) {
  const q = event.queryStringParameters ?? {}
  const grade = q.grade !== undefined ? Number(q.grade) : undefined
  if (grade !== undefined && !isGrade(grade)) return badRequest('grade must be 6 to 12')
  if (q.topic !== undefined && !isSlug(q.topic)) return badRequest('topic is not valid')
  if (q.topic && grade === undefined) return badRequest('topic needs a grade')

  try {
    const rows = (await loadRows(grade)).sort(byOrder)
    const topics = rows
      .filter((r) => r.sk.startsWith('TOPIC#') && (!q.topic || r.sk === `TOPIC#${q.topic}`))
      .map((r) => ({ id: r.sk.slice(6), grade: r.grade, name: r.name }))
    const images = rows
      .filter((r) => r.sk.startsWith('IMAGE#') && (!q.topic || r.topicId === q.topic))
      .map((r) => ({
        id: r.sk.slice(6),
        grade: r.grade,
        topicId: r.topicId,
        title: r.title,
        description: r.description,
        // Real images: S3 key behind CloudFront. Local seed: inline placeholder.
        src: typeof r.key === 'string' && env.imagesBaseUrl ? `${env.imagesBaseUrl}/${r.key}` : r.src,
        width: r.width,
        height: r.height,
        tags: r.tags ?? [],
      }))
    return json(200, { topics, images }, cacheable)
  } catch (e) {
    logError('images', e)
    return serverError()
  }
}
