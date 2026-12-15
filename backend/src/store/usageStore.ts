/**
 * Where MonPhy AI counters and plans are kept. The rules (ai/usage.ts) are the same everywhere; only the
 * storage differs:
 *   - AWS:        DynamoDB (store/dynamo.ts)
 *   - Cloudflare: D1, SQLite (store/d1.ts)
 * An entry point picks one with setUsageStore() before handling requests. This file imports no cloud SDK,
 * so the Cloudflare Worker bundle never pulls in the AWS SDK.
 */

/** One row: { userId, sk } plus its fields. Counters have `n`; the plan row has plan / until / note. */
export type UsageItem = Record<string, unknown> & { n?: number }

export interface UsageStore {
  get(userId: string, sk: string): Promise<UsageItem | null>
  /** Replace the whole row (used for the plan). */
  put(userId: string, sk: string, fields: Record<string, unknown>): Promise<void>
  /** Atomically add 1 only if the counter is still under `limit`. Returns the new count, or null at the limit. */
  increment(userId: string, sk: string, limit: number, expiresAt?: number): Promise<number | null>
  /** Take 1 back (never below 0). Must not throw. */
  decrement(userId: string, sk: string): Promise<void>
  /** Add any amount, no limit (cost tracking). Must not throw. */
  add(userId: string, sk: string, amount: number, expiresAt: number): Promise<void>
  /** Delete every row of this student (plan, counters, cost): "Delete my account". */
  deleteAll(userId: string): Promise<void>
}

let current: UsageStore | null = null

export function setUsageStore(store: UsageStore) {
  current = store
}

export function usageStore(): UsageStore {
  if (!current) throw new Error('No usage store: import store/dynamo (AWS) or call setUsageStore(d1UsageStore(db)) (Cloudflare)')
  return current
}
