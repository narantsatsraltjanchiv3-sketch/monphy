/**
 * Show the AI answers students reported as wrong (newest first). No names or IDs are stored.
 *   npm run cf:reports -- [--limit 20] [--remote]
 */
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'

const { values } = parseArgs({ options: { limit: { type: 'string', default: '20' }, remote: { type: 'boolean', default: false } } })
const limit = Math.min(200, Math.max(1, Math.floor(Number(values.limit)) || 20))
const out = execFileSync(
  'npx',
  ['wrangler', 'd1', 'execute', 'monphy', values.remote ? '--remote' : '--local', '--json', '--command', `SELECT day, reason, grade, style, photo, question, answer FROM reports ORDER BY expires_at DESC LIMIT ${limit}`],
  { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 },
)
type Row = { day: string; reason: string; grade: number; style: string; photo: number; question: string; answer: string }
const rows = (JSON.parse(out) as { results: Row[] }[])[0].results
for (const r of rows) console.log(`\n=== ${r.day} · ${r.reason} · grade ${r.grade} · ${r.style}${r.photo ? ' · had a photo (not saved)' : ''}\nQ: ${r.question || '(photo only)'}\nA: ${r.answer}`)
console.log(`\n${rows.length} report(s) (${values.remote ? 'Cloudflare' : 'local'})`)
