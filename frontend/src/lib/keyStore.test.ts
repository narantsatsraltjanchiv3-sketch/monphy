import { deleteApiKey, hasStoredApiKey, loadApiKey, saveApiKey } from './keyStore'

const KEY = 'AIzaSy-student-key-0001'

beforeEach(async () => {
  await deleteApiKey()
  localStorage.clear()
})

test('saves encrypted and loads back for the same student', async () => {
  await saveApiKey(KEY, 'student-1')
  const raw = localStorage.getItem('monphy.gemini.key')!
  expect(raw).not.toContain(KEY) // never stored in plain text
  expect(raw).not.toContain('AIza')
  expect(hasStoredApiKey()).toBe(true)
  expect(await loadApiKey('student-1')).toBe(KEY)
})

test('another student on the same device cannot read it, and it gets removed', async () => {
  await saveApiKey(KEY, 'student-1')
  expect(await loadApiKey('student-2')).toBeNull()
  expect(hasStoredApiKey()).toBe(false)
})

test('a tampered record is discarded', async () => {
  await saveApiKey(KEY, 'student-1')
  const rec = JSON.parse(localStorage.getItem('monphy.gemini.key')!)
  rec.owner = 'student-2' // try to re-assign ownership
  localStorage.setItem('monphy.gemini.key', JSON.stringify(rec))
  expect(await loadApiKey('student-2')).toBeNull()
  expect(hasStoredApiKey()).toBe(false)
})

test('delete removes it', async () => {
  await saveApiKey(KEY, 'student-1')
  await deleteApiKey()
  expect(await loadApiKey('student-1')).toBeNull()
})
