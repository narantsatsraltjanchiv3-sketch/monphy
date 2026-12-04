import { useCallback, useSyncExternalStore } from 'react'

/** Favorite formulas, saved on this device (localStorage) and shared by all screens. */
const KEY = 'monphy.favorites.formulas'
const listeners = new Set<() => void>()
let cache: string[] | null = null

function read(): string[] {
  if (cache) return cache
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    cache = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    cache = []
  }
  return cache
}

function write(ids: string[]) {
  cache = ids
  try {
    localStorage.setItem(KEY, JSON.stringify(ids))
  } catch {
    /* storage blocked: keep in memory */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      l()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(l)
    window.removeEventListener('storage', onStorage)
  }
}

/** For tests. */
export function resetFavoritesCache() {
  cache = null
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, read, () => [])
  const toggle = useCallback((id: string) => {
    const now = read()
    write(now.includes(id) ? now.filter((x) => x !== id) : [...now, id])
  }, [])
  const isFavorite = useCallback((id: string) => ids.includes(id), [ids])
  return { ids, toggle, isFavorite }
}

/** Current favorites (outside React). */
export const getFavorites = () => read()

/** Replace favorites (used when merging with the student's account). */
export function setFavorites(ids: string[]) {
  write([...new Set(ids)])
}

/** Listen for changes (used by the progress sync). */
export function onFavoritesChange(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
