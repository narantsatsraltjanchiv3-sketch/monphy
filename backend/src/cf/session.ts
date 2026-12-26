/**
 * "Stay signed in": Google's ID token lasts about an hour and is lost on reload, so after checking it ONCE
 * the Worker gives the browser its own session cookie, valid for 30 days after the last use.
 * - The cookie is 32 random bytes. HttpOnly: no script on the page can read it. SameSite=Strict + the
 *   `isOwnOrigin` check: no other site can use it.
 * - The database keeps only its SHA-256, so a leaked table can't be used to sign in.
 * - Signing out deletes the session; deleting the account deletes all of the student's sessions.
 */
import type { D1Like } from '../store/d1'

/** __Host-: the browser accepts it only with Secure, Path=/ and for this exact address. */
const COOKIE = '__Host-monphy'
export const SESSION_SECONDS = 30 * 86_400
/** Devices one student can be signed in on. */
export const MAX_SESSIONS = 10
/** Move the end date at most once a day, not on every request (each move is a database write). */
const RENEW_AFTER_SECONDS = 86_400

const cookie = (value: string, maxAge: number) => `${COOKIE}=${value}; Max-Age=${maxAge}; Path=/; Secure; HttpOnly; SameSite=Strict`
export const CLEAR_COOKIE = cookie('', 0)
const nowSeconds = () => Math.floor(Date.now() / 1000)

export async function sha256(text: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export function sessionCookie(request: Request): string | null {
  const m = new RegExp(`(?:^|;\\s*)${COOKIE}=([a-f0-9]{64})(?:;|$)`).exec(request.headers.get('cookie') ?? '')
  return m ? m[1] : null
}

/** A new session for a student whose Google token was just checked. Returns the Set-Cookie value. */
export async function createSession(db: D1Like, userId: string): Promise<string> {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, '0')).join('')
  await db
    .prepare('INSERT INTO sessions (id_hash, user_id, expires_at) VALUES (?1, ?2, ?3)')
    .bind(await sha256(id), userId, nowSeconds() + SESSION_SECONDS)
    .run()
  // The newest devices stay signed in; older sign-ins end, so the table can't be filled up
  await db
    .prepare('DELETE FROM sessions WHERE user_id = ?1 AND id_hash NOT IN (SELECT id_hash FROM sessions WHERE user_id = ?1 ORDER BY expires_at DESC, rowid DESC LIMIT ?2)')
    .bind(userId, MAX_SESSIONS)
    .run()
  return cookie(id, SESSION_SECONDS)
}

/** Who this cookie belongs to; null = unknown or too old. setCookie: send it back, the 30 days started again. */
export async function readSession(db: D1Like, id: string): Promise<{ userId: string; setCookie?: string } | null> {
  const hash = await sha256(id)
  const now = nowSeconds()
  const row = await db.prepare('SELECT user_id, expires_at FROM sessions WHERE id_hash = ?1 AND expires_at > ?2').bind(hash, now).first<{ user_id: string; expires_at: number }>()
  if (!row) return null
  if (row.expires_at > now + SESSION_SECONDS - RENEW_AFTER_SECONDS) return { userId: row.user_id }
  await db.prepare('UPDATE sessions SET expires_at = ?2 WHERE id_hash = ?1').bind(hash, now + SESSION_SECONDS).run()
  return { userId: row.user_id, setCookie: cookie(id, SESSION_SECONDS) }
}

export async function deleteSession(db: D1Like, id: string) {
  await db.prepare('DELETE FROM sessions WHERE id_hash = ?1').bind(await sha256(id)).run()
}
export async function deleteUserSessions(db: D1Like, userId: string) {
  await db.prepare('DELETE FROM sessions WHERE user_id = ?1').bind(userId).run()
}
export async function deleteExpiredSessions(db: D1Like, now: number) {
  await db.prepare('DELETE FROM sessions WHERE expires_at < ?1').bind(now).run()
}

/** Browsers always send Origin with POST, PUT and DELETE: it must be MonPhy itself. */
export const isOwnOrigin = (request: Request) => request.headers.get('origin') === new URL(request.url).origin
