/**
 * Cloudflare: MonPhy data in D1 (SQLite). Tables: cf/migrations/0001_init.sql.
 * - Counting is atomic in ONE statement ("insert, or add 1 only while under the limit"), so two requests at
 *   the same moment can never go over, like DynamoDB's conditional update.
 * - Only bound parameters, never values pasted into SQL.
 * - D1 rejects `undefined`: every missing value is sent as null.
 */
import type { ImageRow, FormulaRow } from '../content/views'
import type { ProgressUpdate } from '../lib/validate'
import type { UsageItem, UsageStore } from './usageStore'

/** The part of Cloudflare's D1Database we use (also implemented over node:sqlite in tests). */
export interface D1Stmt {
  bind(...values: unknown[]): D1Stmt
  first<T = Record<string, unknown>>(): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  run(): Promise<unknown>
}
export interface D1Like {
  prepare(sql: string): D1Stmt
  batch(statements: D1Stmt[]): Promise<unknown[]>
}

const parse = (text: unknown) => (typeof text === 'string' ? JSON.parse(text) : null)

// ---------- MonPhy AI usage ----------

export function d1UsageStore(db: D1Like): UsageStore {
  return {
    async get(userId, sk) {
      const row = await db.prepare('SELECT n, data FROM ai_usage WHERE user_id = ?1 AND sk = ?2').bind(userId, sk).first<{ n: number | null; data: string | null }>()
      if (!row) return null
      const item: UsageItem = { ...(parse(row.data) ?? {}) }
      if (row.n !== null) item.n = row.n
      return item
    },

    async put(userId, sk, fields) {
      await db
        .prepare(
          `INSERT INTO ai_usage (user_id, sk, n, data, expires_at) VALUES (?1, ?2, NULL, ?3, NULL)
           ON CONFLICT (user_id, sk) DO UPDATE SET n = NULL, data = excluded.data, expires_at = NULL`,
        )
        .bind(userId, sk, JSON.stringify(fields))
        .run()
    },

    async increment(userId, sk, limit, expiresAt) {
      const row = await db
        .prepare(
          `INSERT INTO ai_usage (user_id, sk, n, expires_at) VALUES (?1, ?2, 1, ?3)
           ON CONFLICT (user_id, sk) DO UPDATE SET n = COALESCE(ai_usage.n, 0) + 1, expires_at = COALESCE(excluded.expires_at, ai_usage.expires_at)
           WHERE COALESCE(ai_usage.n, 0) < ?4
           RETURNING n`,
        )
        .bind(userId, sk, expiresAt ?? null, limit)
        .first<{ n: number }>()
      return row ? Number(row.n) : null // no row back = the WHERE failed = at the limit
    },

    async decrement(userId, sk) {
      await db
        .prepare('UPDATE ai_usage SET n = n - 1 WHERE user_id = ?1 AND sk = ?2 AND n > 0')
        .bind(userId, sk)
        .run()
        .catch(() => undefined) // a lost refund only costs the student one question; never fail the request
    },

    async add(userId, sk, amount, expiresAt) {
      await db
        .prepare(
          `INSERT INTO ai_usage (user_id, sk, n, expires_at) VALUES (?1, ?2, ?3, ?4)
           ON CONFLICT (user_id, sk) DO UPDATE SET n = COALESCE(ai_usage.n, 0) + excluded.n, expires_at = excluded.expires_at`,
        )
        .bind(userId, sk, amount, expiresAt)
        .run()
        .catch(() => undefined)
    },

    async deleteAll(userId) {
      await db.prepare('DELETE FROM ai_usage WHERE user_id = ?1').bind(userId).run()
    },
  }
}

/** Daily cleanup: counters that no longer matter (like DynamoDB TTL). */
export async function deleteExpiredUsage(db: D1Like, nowSeconds: number) {
  await db.prepare('DELETE FROM ai_usage WHERE expires_at IS NOT NULL AND expires_at < ?1').bind(nowSeconds).run()
}

// ---------- content ----------

export async function imageRows(db: D1Like, grade?: number): Promise<ImageRow[]> {
  const stmt = grade === undefined ? db.prepare('SELECT data FROM images') : db.prepare('SELECT data FROM images WHERE grade = ?1').bind(grade)
  const { results } = await stmt.all<{ data: string }>()
  return results.map((r) => JSON.parse(r.data))
}

export async function formulaRows(db: D1Like, topicId?: string): Promise<FormulaRow[]> {
  const stmt = topicId === undefined ? db.prepare('SELECT data FROM formulas') : db.prepare('SELECT data FROM formulas WHERE topic_id = ?1').bind(topicId)
  const { results } = await stmt.all<{ data: string }>()
  return results.map((r) => JSON.parse(r.data))
}

// ---------- progress ----------

type ProgressRow = { favorites: string; last_opened: string | null; updated_at: string }
const progressItem = (row: ProgressRow | null) => (row ? { favorites: parse(row.favorites) ?? [], lastOpened: parse(row.last_opened), updatedAt: row.updated_at } : null)

export async function getProgress(db: D1Like, userId: string) {
  return progressItem(await db.prepare('SELECT favorites, last_opened, updated_at FROM progress WHERE user_id = ?1').bind(userId).first<ProgressRow>())
}

export async function deleteProgress(db: D1Like, userId: string) {
  await db.prepare('DELETE FROM progress WHERE user_id = ?1').bind(userId).run()
}

/** Changes only the fields sent (like DynamoDB's SET), returns the whole new row. */
export async function updateProgress(db: D1Like, userId: string, update: ProgressUpdate, now: string) {
  const favorites = update.favorites ? JSON.stringify(update.favorites) : null
  const lastOpened = update.lastOpened ? JSON.stringify({ ...update.lastOpened, at: now }) : null
  return progressItem(
    await db
      .prepare(
        `INSERT INTO progress (user_id, favorites, last_opened, updated_at) VALUES (?1, COALESCE(?2, '[]'), ?3, ?4)
         ON CONFLICT (user_id) DO UPDATE SET favorites = COALESCE(?2, progress.favorites), last_opened = COALESCE(?3, progress.last_opened), updated_at = ?4
         RETURNING favorites, last_opened, updated_at`,
      )
      .bind(userId, favorites, lastOpened, now)
      .first<ProgressRow>(),
  )
}
