/**
 * DELETE /account → "Delete my account": removes everything MonPhy keeps about this student on the server
 * (favorites and last opened item, plan, AI counters and cost). The student is identified only by the
 * verified Google token (authorizer), never by the body. Data on the phone is cleared by the app itself.
 */
import { DeleteCommand } from '@aws-sdk/lib-dynamodb'
import '../store/dynamo'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { json, logError, serverError } from '../lib/http'
import { usageStore } from '../store/usageStore'
import { userIdOf, type AuthedEvent } from './types'

export async function handler(event: AuthedEvent) {
  const userId = userIdOf(event)
  if (!userId) return json(401, { error: 'unauthorized' })
  if (event.requestContext.http.method !== 'DELETE') return json(405, { error: 'method_not_allowed' })
  try {
    await db().send(new DeleteCommand({ TableName: env.progressTable, Key: { userId } }))
    await usageStore().deleteAll(userId)
    return json(200, { deleted: true })
  } catch (e) {
    logError('account', e)
    return serverError()
  }
}
