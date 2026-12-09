/**
 * Load MonPhy content into Cloudflare D1.
 *   npm run cf:seed            → the local D1 used by `npm run cf:dev`
 *   npm run cf:seed -- --remote → the real D1 on Cloudflare (after `npx wrangler login`)
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { seedSql } from '../src/cf/seedSql'

const remote = process.argv.includes('--remote')
const dir = fileURLToPath(new URL('../cf/.generated/', import.meta.url))
mkdirSync(dir, { recursive: true })
const file = `${dir}seed.sql`
writeFileSync(file, seedSql())
execFileSync('npx', ['wrangler', 'd1', 'execute', 'monphy', remote ? '--remote' : '--local', '--file', file, '--yes'], { stdio: 'inherit' })
console.log(`✓ content loaded into D1 (${remote ? 'Cloudflare' : 'local'})`)
