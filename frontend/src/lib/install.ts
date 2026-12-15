/**
 * "Install the app" without Play Store / App Store (PWA install).
 *
 * Chrome, Edge and Samsung Internet (Android, Windows, macOS) fire `beforeinstallprompt` once, early, when the
 * site can be installed. We keep that event so the Settings button can open the real install dialog later.
 * iPhone/iPad Safari has no such event: there the student adds it with Share → "Add to Home Screen".
 */
type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferred: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // no mini-infobar: we offer our own button in Settings
    deferred = e as InstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    notify()
  })
}

export const canPromptInstall = () => deferred !== null

export function isInstalled(): boolean {
  if (typeof window === 'undefined') return false
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches
  return Boolean(standalone || (navigator as Navigator & { standalone?: boolean }).standalone)
}

export function isIos(): boolean {
  const ua = navigator.userAgent
  // iPadOS 13+ says "Macintosh" but has touch
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
}

/** Opens the browser's install dialog. Returns true if the student installed it. */
export async function promptInstall(): Promise<boolean> {
  const e = deferred
  if (!e) return false
  deferred = null // the event can be used once
  notify()
  await e.prompt()
  const { outcome } = await e.userChoice
  return outcome === 'accepted'
}

export function onInstallChange(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
