/**
 * Give a student a MonPhy AI plan by hand (until payments are connected).
 *   npm run plan -- --user <Google sub> --plan pro --months 1 [--note "paid by QPay #123"]
 *   npm run plan -- --user <Google sub> --plan free          (back to free)
 * Local by default (DynamoDB Local). Add --aws to change the real table (USAGE_TABLE=monphy-usage-dev).
 * The student's Google "sub" is shown in the app: Settings → AI plan → "Your id".
 */
import { parseArgs } from 'node:util'
import { isPlanId, PLAN_MONTH_DAYS } from '../src/ai/plans'
import '../src/store/dynamo'
import { setPlan } from '../src/ai/usage'

const { values } = parseArgs({
  options: { user: { type: 'string' }, plan: { type: 'string' }, months: { type: 'string', default: '1' }, note: { type: 'string' }, aws: { type: 'boolean', default: false } },
})
if (!values.aws) process.env.DYNAMODB_ENDPOINT ||= 'http://localhost:8000'
const months = Number(values.months)
if (!values.user || !/^[0-9]{5,30}$/.test(values.user) || !isPlanId(values.plan) || !(months >= 1 && months <= 24)) {
  console.error('Usage: npm run plan -- --user <Google sub (digits)> --plan free|pro|max [--months 1] [--note text] [--aws]')
  process.exit(1)
}
const until = values.plan === 'free' ? null : new Date(Date.now() + months * PLAN_MONTH_DAYS * 86_400_000).toISOString()
await setPlan(values.user, values.plan, until, values.note)
console.log(`✓ ${values.user}: ${values.plan}${until ? ` until ${until.slice(0, 10)}` : ''} (${values.aws ? 'AWS' : 'local'})`)
