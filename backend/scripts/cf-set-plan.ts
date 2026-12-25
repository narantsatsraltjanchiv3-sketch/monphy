/**
 * Cloudflare: give a student a MonPhy AI plan by hand (until payments are connected).
 *   npm run cf:plan -- --user <Google sub> --plan pro --months 1 [--note "paid by QPay #123"] [--remote]
 * Without --remote it changes the local D1 (npm run cf:dev). AWS version: npm run plan.
 */
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { isPlanId, PLAN_MONTH_DAYS } from '../src/ai/plans'

const { values } = parseArgs({
  options: { user: { type: 'string' }, plan: { type: 'string' }, months: { type: 'string', default: '1' }, note: { type: 'string' }, remote: { type: 'boolean', default: false } },
})
const months = Number(values.months)
if (!values.user || !/^[0-9]{5,30}$/.test(values.user) || !isPlanId(values.plan) || !(months >= 1 && months <= 24)) {
  console.error('Usage: npm run cf:plan -- --user <Google sub (digits)> --plan free|pro|max [--months 1] [--note text] [--remote]')
  process.exit(1)
}
const until = values.plan === 'free' ? null : new Date(Date.now() + months * PLAN_MONTH_DAYS * 86_400_000).toISOString()
const data = JSON.stringify({ plan: values.plan, until, note: values.note, updatedAt: new Date().toISOString() }).replace(/'/g, "''")
// user is digits only and data is escaped, so this SQL is safe to build here
const sql = `INSERT INTO ai_usage (user_id, sk, n, data, expires_at) VALUES ('${values.user}', 'plan', NULL, '${data}', NULL) ON CONFLICT (user_id, sk) DO UPDATE SET n = NULL, data = excluded.data, expires_at = NULL;`
execFileSync('npx', ['wrangler', 'd1', 'execute', 'monphy', values.remote ? '--remote' : '--local', '--command', sql], { stdio: 'inherit' })
console.log(`✓ ${values.user}: ${values.plan}${until ? ` until ${until.slice(0, 10)}` : ''} (${values.remote ? 'Cloudflare' : 'local'})`)
