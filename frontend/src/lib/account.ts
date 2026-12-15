/**
 * "Delete my account".
 * 1. The server deletes everything it keeps about this student (DELETE /api/account): favorites, last
 *    opened item, plan, AI counters and cost. If that fails we stop, so the student never thinks their
 *    data is gone when it isn't.
 * 2. This device forgets them too: chat history, Gemini key, favorites and MonPhy settings tied to them.
 *    Language and light/dark theme stay (they belong to the device, not the person).
 * 3. MonPhy's access to their Google account is revoked, so the next sign-in asks again.
 * The caller then signs out.
 */
import { deleteApiKey } from './keyStore'
import { deleteAllChats } from '../teacher/chatStore'
import { apiEnabled, apiRequest } from './api'

const KEEP = new Set(['monphy.lang', 'monphy.theme'])
const DELETED_FLAG = 'monphy.accountDeleted' // sessionStorage: this tab only, read once

export function markAccountDeleted() {
  try {
    sessionStorage.setItem(DELETED_FLAG, '1')
  } catch {
    /* no message then: the data is still deleted */
  }
}

/** True once after "Delete my account" in this tab. */
export function wasAccountJustDeleted(): boolean {
  try {
    return sessionStorage.getItem(DELETED_FLAG) === '1'
  } catch {
    return false
  }
}

export function clearAccountDeleted() {
  try {
    sessionStorage.removeItem(DELETED_FLAG)
  } catch {
    /* ignore */
  }
}

export async function deleteAccount(email: string): Promise<void> {
  if (apiEnabled()) await apiRequest('/account', { method: 'DELETE', timeoutMs: 15_000 })

  await Promise.allSettled([deleteAllChats(), deleteApiKey()])
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith('monphy.') && !KEEP.has(key)) localStorage.removeItem(key)
    }
  } catch {
    /* storage blocked: nothing saved there anyway */
  }
  try {
    window.google?.accounts.id.revoke(email)
  } catch {
    /* Google script not loaded: the server data is already gone */
  }
}
