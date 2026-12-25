/**
 * "Stay signed in" (server side: backend/src/cf/session.ts). After Google sign-in the server gives this
 * browser a cookie that scripts can't read, so here we only remember WHOSE cookie it is.
 * Works only when the API is on the app's own address (/api); otherwise Google's token is used as before.
 */
import { apiBaseUrl } from './api'

const KEY = 'monphy.session' // the student's id, or END
const END = 'end' // signed out while offline: the server still has to be told
const RETRY_MS = 60_000

const enabled = () => apiBaseUrl().startsWith('/')

function read(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
function write(value: string | null) {
  try {
    if (value === null) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, value)
  } catch {
    /* storage blocked: Google's token is used instead */
  }
}

export const hasSession = (userId: string) => enabled() && read() === userId
let startedAt = 0
/** The server refused the cookie of a request sent at `sentAt` (ignored if a newer session exists by now). */
export function forgetSession(sentAt: number) {
  if (startedAt < sentAt) write(null)
}

// One at a time, in order: a late "sign out" must never delete the next student's session
let queue: Promise<void> = Promise.resolve()
let lastStart = { userId: '', at: 0 }

async function send(method: 'POST' | 'DELETE', idToken?: string): Promise<boolean> {
  try {
    const res = await fetch(`${apiBaseUrl()}/session`, {
      method,
      headers: idToken ? { Authorization: `Bearer ${idToken}` } : {},
      signal: AbortSignal.timeout(10_000),
      keepalive: true, // finishes even if the page closes
    })
    return res.ok
  } catch {
    return false
  }
}

/** Swap a fresh Google token for the cookie. Quietly does nothing if it can't; tried again later. */
export function startSession(idToken: string, userId: string) {
  if (!enabled() || hasSession(userId)) return
  if (lastStart.userId === userId && Date.now() - lastStart.at < RETRY_MS) return
  lastStart = { userId, at: Date.now() }
  queue = queue.then(async () => {
    if (!(await send('POST', idToken))) return
    startedAt = Date.now()
    lastStart = { userId: '', at: 0 } // the wait is only for failed tries
    write(userId)
  })
}

/** Sign out on the server too. If that fails (offline), it is done at the next start. */
export function endSession() {
  lastStart = { userId: '', at: 0 }
  if (!enabled()) return
  write(END)
  queue = queue.then(async () => {
    write((await send('DELETE')) ? null : END)
  })
}
export function finishSignOut() {
  if (read() === END) endSession()
}
