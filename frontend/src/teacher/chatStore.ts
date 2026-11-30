/**
 * AI Teacher chat history, stored ONLY in this browser (IndexedDB), one conversation per student.
 * Never sent to MonPhy's servers. Deleted with "Delete history" or on sign-out.
 */
import type { ChatMsg } from './prompt'

const DB = 'monphy-chat'
const STORE = 'conversations'
/** Keep the newest messages only, so the browser storage stays small. */
export const MAX_STORED = 100

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'))
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function run<T>(
  mode: IDBTransactionMode,
  fn: (s: IDBObjectStore) => IDBRequest | void,
): Promise<T | undefined> {
  const db = await open()
  return new Promise<T | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const req = fn(tx.objectStore(STORE))
    tx.oncomplete = () => {
      db.close()
      resolve(req ? (req.result as T) : undefined)
    }
    tx.onerror = tx.onabort = () => {
      db.close()
      reject(tx.error)
    }
  })
}

export async function loadChat(userId: string): Promise<ChatMsg[]> {
  try {
    const rec = await run<{ messages: ChatMsg[] }>('readonly', (s) => s.get(userId))
    return Array.isArray(rec?.messages) ? rec.messages : []
  } catch {
    return []
  }
}

export async function saveChat(userId: string, messages: ChatMsg[]): Promise<void> {
  try {
    await run('readwrite', (s) =>
      s.put({ messages: messages.slice(-MAX_STORED), updatedAt: Date.now() }, userId),
    )
  } catch {
    /* storage full or blocked: chat still works for this session */
  }
}

export async function deleteChat(userId: string): Promise<void> {
  try {
    await run('readwrite', (s) => s.delete(userId))
  } catch {
    /* ignore */
  }
}

/** Remove every saved conversation on this device (used on sign-out). */
export async function deleteAllChats(): Promise<void> {
  try {
    await run('readwrite', (s) => s.clear())
  } catch {
    /* ignore */
  }
}
