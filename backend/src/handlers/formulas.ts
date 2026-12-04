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
import type { AuthedEvent } from './types'

type Row = Record<string, unknown> & { topicId: string; sk: string }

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

const order = (r: Row) => Number(r.order) || 0

export async function handler(event: AuthedEvent) {
  const topic = event.queryStringParameters?.topic
  if (topic !== undefined && !isSlug(topic)) return badRequest('topic is not valid')
  try {
    const rows = await loadRows(topic)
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
    return json(200, { topics, formulas }, cacheable)
  } catch (e) {
    logError('formulas', e)
    return serverError()
  }
}
