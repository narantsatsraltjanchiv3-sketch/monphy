/**
 * Offline mode. The installed app already saves (precaches) the poster images, formulas, dictionary and
 * tools (vite.config.ts → workbox). This file is the backup for images served from another address:
 * it saves them in the browser's Cache Storage, which the service worker (runtimeCaching) reads.
 */
export const IMAGE_CACHE = 'monphy-images'

export const offlineSupported = () => typeof caches !== 'undefined'

/** Only real image files are worth saving; placeholders are generated in the app. */
export const isCacheableImage = (src: string) => !src.startsWith('data:')

async function fetchForCache(url: string): Promise<Response> {
  try {
    const res = await fetch(url, { mode: 'cors', credentials: 'omit' })
    if (res.ok) return res
    throw new Error(String(res.status))
  } catch (e) {
    // A different server without CORS headers: store the opaque response
    if (new URL(url, location.href).origin === location.origin) throw e
    return fetch(url, { mode: 'no-cors', credentials: 'omit' })
  }
}

/** Saved by us OR precached at install (workbox keys may carry a ?__WB_REVISION__ query, hence ignoreSearch). */
const isSaved = (url: string) =>
  caches.match(new URL(url, location.href).href, { ignoreVary: true, ignoreSearch: true })

/** How many of these images are already saved. */
export async function countSaved(urls: string[]): Promise<number> {
  if (!offlineSupported()) return 0
  const hits = await Promise.all(urls.map(isSaved))
  return hits.filter(Boolean).length
}

/** Downloads and saves the images that are not saved yet, 4 at a time. */
export async function saveForOffline(
  urls: string[],
  onProgress?: (done: number, total: number) => void,
): Promise<{ saved: number; failed: number }> {
  if (!offlineSupported()) throw new Error('unsupported')
  // Ask the browser not to clear our data when space is low (it may say no; that's fine)
  void navigator.storage?.persist?.().catch(() => false)
  const cache = await caches.open(IMAGE_CACHE)
  let done = 0
  let failed = 0
  const queue = [...urls]
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        if (!(await isSaved(url))) {
          await cache.put(url, await fetchForCache(url))
        }
      } catch {
        failed++
      }
      onProgress?.(++done, urls.length)
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, urls.length) }, worker))
  return { saved: urls.length - failed, failed }
}

export async function clearOffline(): Promise<void> {
  if (offlineSupported()) await caches.delete(IMAGE_CACHE)
}

/** Space used by the whole app on this device, in bytes (if the browser tells us). */
export async function storageUsed(): Promise<number | null> {
  try {
    const est = await navigator.storage?.estimate?.()
    return est?.usage ?? null
  } catch {
    return null
  }
}
