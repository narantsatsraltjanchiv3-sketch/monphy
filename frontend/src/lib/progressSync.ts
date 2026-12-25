/**
 * Syncs favorites and "last opened" with the student's account (PUT/GET /progress),
 * so they follow the student to another device. Only when the API is configured.
 * Failures are silent: favorites always keep working on this device.
 */
import { apiEnabled, apiRequest, onTokenProviderChange } from './api'
import { getFavorites, onFavoritesChange, setFavorites } from './favorites'

type Progress = {
  favorites: string[]
  lastOpened: { kind: 'formula' | 'image'; id: string } | null
}

let pending: { favorites?: string[]; lastOpened?: { kind: 'formula' | 'image'; id: string } } = {}
let timer: ReturnType<typeof setTimeout> | null = null
let started = false

function flushSoon(delay = 1500) {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    timer = null
    const body = pending
    pending = {}
    if (!body.favorites && !body.lastOpened) return
    void apiRequest('/progress', { method: 'PUT', body }).catch(() => {
      pending = { ...body, ...pending } // try again with the next change
    })
  }, delay)
}

/** Remember what the student opened last (debounced). */
export function recordLastOpened(kind: 'formula' | 'image', id: string) {
  if (!apiEnabled() || !started) return
  pending.lastOpened = { kind, id }
  flushSoon()
}

/** Start syncing for the signed-in student. Returns a stop function. */
export function startProgressSync(): () => void {
  if (!apiEnabled()) return () => {}
  started = true
  let merging = false
  let loaded = false
  const load = () => {
    merging = true
    void apiRequest<Progress>('/progress')
      .then((remote) => {
        loaded = true
        const local = getFavorites()
        const merged = [...new Set([...(remote.favorites ?? []), ...local])]
        if (merged.length !== local.length) setFavorites(merged)
        if (merged.length !== (remote.favorites ?? []).length) {
          pending.favorites = merged
          flushSoon(0)
        }
      })
      .catch(() => {})
      .finally(() => {
        merging = false
      })
  }
  load()
  // Right after a page load this starts before sign-in is ready: load again when it is
  const offToken = onTokenProviderChange(() => {
    if (!loaded) load()
  })
  const off = onFavoritesChange(() => {
    if (merging) return
    pending.favorites = getFavorites()
    flushSoon()
  })
  return () => {
    started = false
    off()
    offToken()
    if (timer) clearTimeout(timer)
    timer = null
    pending = {}
  }
}
