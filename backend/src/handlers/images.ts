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
import { imagesView, parseImagesQuery, type ImageRow as Row } from '../content/views'
import type { AuthedEvent } from './types'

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

export async function handler(event: AuthedEvent) {
  const q = parseImagesQuery(event.queryStringParameters ?? {})
  if (!q.ok) return badRequest(q.message)
  try {
    return json(200, imagesView(await loadRows(q.grade), q.topic, env.imagesBaseUrl), cacheable)
  } catch (e) {
    logError('images', e)
    return serverError()
  }
}
