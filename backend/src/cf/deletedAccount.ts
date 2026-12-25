/**
 * "Delete my account" must not be a way to get 10 new free questions, and must not take away a plan a student
 * paid for. So deleting removes everything except this, kept under a scrambled ID instead of the Google ID:
 * - this month's free question count (deletes itself about 40 days after the last question);
 * - a paid plan that has not ended, with its counters (deletes itself when the plan ends).
 * Signing in again with the same Google account puts them back. The daily cleanup removes them when they expire.
 */
import type { D1Like } from '../store/d1'
import { sha256 } from './session'

const scrambled = async (userId: string) => `deleted:${await sha256(`monphy-deleted:${userId}`)}`

export async function forgetUsage(db: D1Like, userId: string, now = new Date()) {
  await db.batch([
    db
      .prepare(
        `DELETE FROM ai_usage WHERE user_id = ?1 AND sk NOT LIKE 'f#%' AND sk NOT LIKE '%#to-%'
         AND NOT (sk = 'plan' AND COALESCE(json_extract(data, '$.until'), '') > ?2)`,
      )
      .bind(userId, now.toISOString()),
    db
      .prepare(
        `UPDATE ai_usage SET data = json_remove(data, '$.note', '$.updatedAt'), expires_at = CAST(strftime('%s', json_extract(data, '$.until')) AS INTEGER)
         WHERE user_id = ?1 AND sk = 'plan'`,
      )
      .bind(userId),
    db.prepare('UPDATE OR REPLACE ai_usage SET user_id = ?2 WHERE user_id = ?1').bind(userId, await scrambled(userId)),
  ])
}

/** Called after a Google token was checked: a deleted account can only come back that way. */
export async function restoreUsage(db: D1Like, userId: string) {
  await db
    .prepare(`UPDATE OR REPLACE ai_usage SET user_id = ?1, expires_at = CASE sk WHEN 'plan' THEN NULL ELSE expires_at END WHERE user_id = ?2`)
    .bind(userId, await scrambled(userId))
    .run()
}
