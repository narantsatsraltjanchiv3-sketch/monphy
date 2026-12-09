/**
 * Build the frontend for Cloudflare and run wrangler with the Google Client ID from frontend/.env.
 *   npm run cf:dev     → build + `wrangler dev` (local, http://localhost:8787)
 *   npm run cf:deploy  → build + `wrangler deploy` (Cloudflare)
 * The app calls the API on its own address (/api), so VITE_API_BASE_URL=/api and no VITE_AI_URL.
 * The Client ID is public (it is inside the app's JavaScript anyway); the Gemini key never passes here.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const mode = process.argv[2]
if (mode !== 'dev' && mode !== 'deploy') throw new Error('usage: cf-build.ts dev|deploy')
const frontend = fileURLToPath(new URL('../../frontend/', import.meta.url))
const backend = fileURLToPath(new URL('../', import.meta.url))

const envFile = `${frontend}.env`
const fromFile = existsSync(envFile) ? /^VITE_GOOGLE_CLIENT_ID=(.*)$/m.exec(readFileSync(envFile, 'utf8'))?.[1]?.trim() : undefined
const clientId = (process.env.VITE_GOOGLE_CLIENT_ID || fromFile || '').replace(/^["']|["']$/g, '')
if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(clientId)) {
  console.error('Set VITE_GOOGLE_CLIENT_ID in frontend/.env (Google Cloud → Credentials → OAuth client ID)')
  process.exit(1)
}

execFileSync('npm', ['run', 'build'], { cwd: frontend, stdio: 'inherit', env: { ...process.env, VITE_API_BASE_URL: '/api', VITE_AI_URL: '', VITE_GOOGLE_CLIENT_ID: clientId } })
const args = mode === 'dev' ? ['wrangler', 'dev', '--local'] : ['wrangler', 'deploy']
execFileSync('npx', [...args, '--var', `GOOGLE_CLIENT_ID:${clientId}`], { cwd: backend, stdio: 'inherit' })
