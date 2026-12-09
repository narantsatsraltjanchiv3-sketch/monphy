/**
 * GET /formulas              → all topics and formulas
 * GET /formulas?topic=optics → one topic
 * Table: PK topicId (S), SK sk: "#TOPIC" | "F#<formulaId>"
 */
import { QueryCommand, ScanCommand } from '@aws-sdk/lib-dynamodb'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { badRequest, cacheable, json, logError, serverError } from '../lib/http'
import { isSlug } from '../lib/validate'
import { formulasView, type FormulaRow as Row } from '../content/views'
import type { AuthedEvent } from './types'

async function loadRows(topicId?: string): Promise<Row[]> {
  const rows: Row[] = []
  let start: Record<string, unknown> | undefined
  do {
    const out = topicId
      ? await db().send(new QueryCommand({ TableName: env.formulasTable, KeyConditionExpression: 'topicId = :t', ExpressionAttributeValues: { ':t': topicId }, ExclusiveStartKey: start }))
      : await db().send(new ScanCommand({ TableName: env.formulasTable, ExclusiveStartKey: start }))
    rows.push(...((out.Items ?? []) as Row[]))
    start = out.LastEvaluatedKey
  } while (start)
  return rows
}

export async function handler(event: AuthedEvent) {
  const topic = event.queryStringParameters?.topic
  if (topic !== undefined && !isSlug(topic)) return badRequest('topic is not valid')
  try {
    return json(200, formulasView(await loadRows(topic)), cacheable)
  } catch (e) {
    logError('formulas', e)
    return serverError()
  }
}
