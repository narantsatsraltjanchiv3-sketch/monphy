/**
 * Stores the student's Gemini API key ONLY in this browser, encrypted.
 *
 * - A random AES-GCM 256 "device key" is created with the Web Crypto API as NON-extractable
 *   and kept in IndexedDB. JavaScript (including ours) can use it but can never read it out.
 * - The Gemini key is encrypted with it and the ciphertext is kept in localStorage.
 * - The record is tied to the signed-in Google user id; another student on the same
 *   device cannot use it.
 * - Nothing here is ever sent to MonPhy's servers or logged.
 */

const DB_NAME = 'monphy-secure'
const STORE = 'keys'
const DEVICE_KEY_ID = 'device-key'
const STORAGE_KEY = 'monphy.gemini.key'

type StoredRecord = { v: 1; owner: string; iv: string; ct: string }

export class KeyStoreError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'KeyStoreError'
  }
}

const toB64 = (buf: ArrayBuffer | Uint8Array) => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s)
}
const fromB64 = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new KeyStoreError('IndexedDB unavailable'))
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(new KeyStoreError('IndexedDB open failed'))
  })
}

function idb<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode)
        const req = fn(tx.objectStore(STORE))
        tx.oncomplete = () => {
          db.close()
          resolve(req.result as T)
        }
        tx.onerror = tx.onabort = () => {
          db.close()
          reject(new KeyStoreError('IndexedDB transaction failed'))
        }
      }),
  )
}

async function getDeviceKey(create: boolean): Promise<CryptoKey | null> {
  if (!globalThis.crypto?.subtle) throw new KeyStoreError('Web Crypto unavailable')
  const existing = await idb<CryptoKey | undefined>('readonly', (s) => s.get(DEVICE_KEY_ID))
  if (existing) return existing
  if (!create) return null
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, [
    'encrypt',
    'decrypt',
  ])
  await idb('readwrite', (s) => s.put(key, DEVICE_KEY_ID))
  return key
}

function readRecord(): StoredRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const r = JSON.parse(raw) as Partial<StoredRecord>
    return r.v === 1 &&
      typeof r.owner === 'string' &&
      typeof r.iv === 'string' &&
      typeof r.ct === 'string'
      ? (r as StoredRecord)
      : null
  } catch {
    return null
  }
}

export function hasStoredApiKey(): boolean {
  return readRecord() !== null
}

/** Encrypt and save the key for this Google user. */
export async function saveApiKey(apiKey: string, owner: string): Promise<void> {
  try {
    const deviceKey = (await getDeviceKey(true))!
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const data = new TextEncoder().encode(apiKey)
    const ct = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(owner) },
      deviceKey,
      data,
    )
    const record: StoredRecord = { v: 1, owner, iv: toB64(iv), ct: toB64(ct) }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch (e) {
    throw e instanceof KeyStoreError ? e : new KeyStoreError('Could not save key')
  }
}

/** Decrypt the key for this Google user. Returns null if none, or if it belongs to someone else. */
export async function loadApiKey(owner: string): Promise<string | null> {
  const record = readRecord()
  if (!record) return null
  if (record.owner !== owner) {
    await deleteApiKey() // another student's key: remove it
    return null
  }
  try {
    const deviceKey = await getDeviceKey(false)
    if (!deviceKey) throw new Error('no device key')
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromB64(record.iv), additionalData: new TextEncoder().encode(owner) },
      deviceKey,
      fromB64(record.ct),
    )
    return new TextDecoder().decode(plain)
  } catch {
    await deleteApiKey() // unreadable (storage cleared, tampered): start fresh
    return null
  }
}

/** Remove the key and the device key from this browser. */
export async function deleteApiKey(): Promise<void> {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
  try {
    await idb('readwrite', (s) => s.delete(DEVICE_KEY_ID))
  } catch {
    /* ignore */
  }
}
