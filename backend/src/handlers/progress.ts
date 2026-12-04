/**
 * GET /progress → this student's favorites and last opened item
 * PUT /progress → { favorites?: string[], lastOpened?: { kind, id } }
 * The student is identified ONLY by the verified Google token (authorizer), never by the body.
 * This endpoint never accepts or stores Gemini keys.
 */
import { GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { badRequest, json, logError, serverError } from '../lib/http'
import { parseProgressUpdate } from '../lib/validate'
import { userIdOf, type AuthedEvent } from './types'

export async function handler(event: AuthedEvent) {
  const userId = userIdOf(event)
  if (!userId) return json(401, { error: 'unauthorized' })
  const method = event.requestContext.http.method

  try {
    if (method === 'GET') {
      const out = await db().send(new GetCommand({ TableName: env.progressTable, Key: { userId } }))
      const item = out.Item ?? {}
      return json(200, { favorites: item.favorites ?? [], lastOpened: item.lastOpened ?? null, updatedAt: item.updatedAt ?? null })
    }

    if (method === 'PUT') {
      const body = event.isBase64Encoded && event.body ? Buffer.from(event.body, 'base64').toString('utf8') : event.body
      const parsed = parseProgressUpdate(body)
      if (!parsed.ok) return badRequest(parsed.message)
      const now = new Date().toISOString()
      const sets = ['updatedAt = :now']
      const values: Record<string, unknown> = { ':now': now }
      if (parsed.value.favorites) {
        sets.push('favorites = :f')
        values[':f'] = parsed.value.favorites
      }
      if (parsed.value.lastOpened) {
        sets.push('lastOpened = :l')
        values[':l'] = { ...parsed.value.lastOpened, at: now }
      }
      const out = await db().send(
        new UpdateCommand({ TableName: env.progressTable, Key: { userId }, UpdateExpression: `SET ${sets.join(', ')}`, ExpressionAttributeValues: values, ReturnValues: 'ALL_NEW' }),
      )
      const item = out.Attributes ?? {}
      return json(200, { favorites: item.favorites ?? [], lastOpened: item.lastOpened ?? null, updatedAt: item.updatedAt ?? now })
    }

    return json(405, { error: 'method_not_allowed' })
  } catch (e) {
    logError('progress', e)
    return serverError()
  }
}
