import { useSyncExternalStore } from 'react'

/** The student's choice. "system" follows the phone or computer setting. */
export type ThemePref = 'system' | 'light' | 'dark'
export type Theme = 'light' | 'dark'

const KEY = 'monphy.theme'
const listeners = new Set<() => void>()

const media = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null

export function getThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

export function resolveTheme(pref: ThemePref = getThemePref()): Theme {
  if (pref !== 'system') return pref
  return media()?.matches ? 'dark' : 'light'
}

/** Sets <html data-theme> and the browser bar color. */
export function applyTheme() {
  const theme = resolveTheme()
  const root = document.documentElement
  root.dataset.theme = theme
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.appendChild(meta)
  }
  meta.content = theme === 'dark' ? '#121212' : '#ffffff'
  listeners.forEach((l) => l())
}

export function setThemePref(pref: ThemePref) {
  try {
    if (pref === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, pref)
  } catch {
    // private mode: the choice lasts until the page closes
  }
  applyTheme()
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

/** Current choice and the theme actually shown. */
export function useTheme() {
  const pref = useSyncExternalStore(subscribe, getThemePref, () => 'system' as ThemePref)
  const theme = useSyncExternalStore(
    subscribe,
    () => resolveTheme(),
    () => 'light' as Theme,
  )
  return { pref, theme, setPref: setThemePref }
}

// Apply as soon as the app loads, and follow the system setting when it changes
if (typeof document !== 'undefined') {
  applyTheme()
  media()?.addEventListener?.('change', () => {
    if (getThemePref() === 'system') applyTheme()
  })
}
