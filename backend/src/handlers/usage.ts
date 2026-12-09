/**
 * GET /usage → the student's plan, questions used today, animations used this month, reset times.
 * The student is identified only by the verified Google token (authorizer).
 */
import '../store/dynamo'
import { getUsage } from '../ai/usage'
import { json, logError, serverError } from '../lib/http'
import { userIdOf, type AuthedEvent } from './types'

export async function handler(event: AuthedEvent) {
  const userId = userIdOf(event)
  if (!userId) return json(401, { error: 'unauthorized' })
  try {
    return json(200, await getUsage(userId))
  } catch (e) {
    logError('usage', e)
    return serverError()
  }
}
