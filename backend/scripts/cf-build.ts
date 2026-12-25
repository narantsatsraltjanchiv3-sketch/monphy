/**
 * Build the frontend for Cloudflare and run wrangler with the Google Client ID from frontend/.env.
 *   npm run cf:dev     → build + `wrangler dev` (local, http://localhost:8787)
 *   npm run cf:local   → build + `wrangler dev` on http://localhost:5173 (no Docker; the address Google sign-in allows)
 *   npm run cf:deploy  → build + `wrangler deploy` (Cloudflare)
 * The app calls the API on its own address (/api), so VITE_API_BASE_URL=/api and no VITE_AI_URL.
 * The Client ID is public (it is inside the app's JavaScript anyway); the Gemini key never passes here.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const mode = process.argv[2]
if (mode !== 'dev' && mode !== 'local' && mode !== 'deploy') throw new Error('usage: cf-build.ts dev|local|deploy')
const frontend = fileURLToPath(new URL('../../frontend/', import.meta.url))
const backend = fileURLToPath(new URL('../', import.meta.url))

const envFile = `${frontend}.env`
const fromFile = existsSync(envFile) ? /^VITE_GOOGLE_CLIENT_ID=(.*)$/m.exec(readFileSync(envFile, 'utf8'))?.[1]?.trim() : undefined
// MonPhy's Google OAuth Client ID. Public (it is in every built page), so it lives here and the
// Cloudflare build needs no variable for it (a dashboard variable is ignored: it was easy to mistype).
const PUBLIC_GOOGLE_CLIENT_ID = '173556936192-ptcmvg2tlrual15d2nmonf42k1ubqeg4.apps.googleusercontent.com'
const clientId = (fromFile || PUBLIC_GOOGLE_CLIENT_ID).replace(/^["']|["']$/g, '')
if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(clientId)) {
  console.error('Set VITE_GOOGLE_CLIENT_ID in frontend/.env (Google Cloud → Credentials → OAuth client ID)')
  process.exit(1)
}

execFileSync('npm', ['run', 'build'], { cwd: frontend, stdio: 'inherit', env: { ...process.env, VITE_API_BASE_URL: '/api', VITE_AI_URL: '', VITE_GOOGLE_CLIENT_ID: clientId } })
if (mode === 'local') {
  // Local database ready (tables + content) before the server starts
  execFileSync('npx', ['wrangler', 'd1', 'migrations', 'apply', 'monphy', '--local'], { cwd: backend, stdio: 'inherit' })
  execFileSync('npx', ['tsx', 'scripts/cf-seed.ts'], { cwd: backend, stdio: 'inherit' })
}
const args =
  mode === 'deploy'
    ? ['wrangler', 'deploy']
    : ['wrangler', 'dev', '--local', ...(mode === 'local' ? ['--port', '5173'] : [])]
execFileSync('npx', [...args, '--var', `GOOGLE_CLIENT_ID:${clientId}`], { cwd: backend, stdio: 'inherit' })
