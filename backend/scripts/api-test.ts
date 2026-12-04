/**
 * Run the Postman tests (postman/MonPhy.postman_collection.json) with Newman.
 *   npm run test:api                      local API (http://localhost:3001), token = LOCAL_TEST_TOKEN from backend/.env
 *   npm run test:api -- --env production  AWS; token = MONPHY_TOKEN (a real Google ID token, see docs/postman.md)
 *   npm run test:api -- --ai              also ask MonPhy AI one real question (uses 1 question of the allowance)
 * The token is passed in memory only; it is never written to a file.
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import newman from 'newman'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const { values } = parseArgs({ options: { env: { type: 'string', default: 'local' }, ai: { type: 'boolean', default: false }, junit: { type: 'string' } } })
if (values.env !== 'local' && values.env !== 'production') {
  console.error('--env must be local or production')
  process.exit(1)
}

function localTestToken(): string {
  const file = join(here, '..', '.env')
  if (!existsSync(file)) return ''
  return readFileSync(file, 'utf8').match(/^LOCAL_TEST_TOKEN=(.*)$/m)?.[1]?.trim() ?? ''
}
const token = (process.env.MONPHY_TOKEN ?? '').trim() || (values.env === 'local' ? (process.env.LOCAL_TEST_TOKEN ?? '').trim() || localTestToken() : '')
if (!token) console.warn('⚠️  No token: only the "without sign-in" checks will run. See docs/postman.md.')

const envVar = [
  { key: 'token', value: token },
  { key: 'runAi', value: values.ai ? 'true' : 'false' },
  ...(process.env.MONPHY_BASE_URL ? [{ key: 'baseUrl', value: process.env.MONPHY_BASE_URL }] : []),
  ...(process.env.MONPHY_AI_URL ? [{ key: 'aiUrl', value: process.env.MONPHY_AI_URL }] : []),
]
if (values.junit) mkdirSync(dirname(values.junit), { recursive: true })

newman.run(
  {
    collection: join(root, 'postman', 'MonPhy.postman_collection.json'),
    environment: join(root, 'postman', `${values.env}.postman_environment.json`),
    envVar,
    reporters: values.junit ? ['cli', 'junit'] : ['cli'],
    reporter: values.junit ? { junit: { export: values.junit } } : {},
    timeoutRequest: 60_000,
  },
  (err, summary) => {
    if (err) {
      console.error(err.message)
      process.exit(1)
    }
    const failed = summary.run.failures.length
    console.log(failed ? `❌ ${failed} check(s) failed` : '✅ all API checks passed')
    process.exit(failed ? 1 : 0)
  },
)
