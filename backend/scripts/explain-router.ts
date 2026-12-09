/**
 * Explainable AI for the router: SHAP values of the logistic-regression model.
 *
 *   npx tsx scripts/explain-router.ts
 *
 * For a linear model (with features treated as independent) SHAP is exact and needs no library:
 *   φ_i(x) = w_i · (x_i − mean_i)        (in log-odds; mean over the training questions)
 * and  bias + Σ w_i·mean_i + Σ φ_i(x) = the model's log-odds for x.
 *
 * Hashed word buckets are named by the word (or prefix…, or word pair) that lands in them most often in
 * the training data. Writes ml/router/shap/summary.svg (SHAP summary plot over the 217 test questions)
 * and ml/router/shap/explain.md (top features + two questions explained).
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { DIM, features, N_FEATURES, SHAPE, type Features } from '../src/ai/router/features'
import model from '../src/ai/router/model.json'

type Row = { text: string; label: 'easy' | 'hard'; why: string; split: 'train' | 'test' }
const root = new URL('..', import.meta.url)
const dataDir = new URL('ml/router/data/', root)
const rows: Row[] = []
for (const f of readdirSync(dataDir).filter((f) => f.endsWith('.jsonl')).sort())
  for (const line of readFileSync(new URL(f, dataDir), 'utf8').split('\n')) if (line.trim()) rows.push(JSON.parse(line))
const train = rows.filter((r) => r.split === 'train')
const test = rows.filter((r) => r.split === 'test')
const w = model.weights

// --- names for the features ---
function fnv1a(s: string) {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) (h ^= s.charCodeAt(i)), (h = Math.imul(h, 0x01000193))
  return h >>> 0
}
const keyCount = new Map<number, Map<string, number>>()
for (const r of train) {
  const words = r.text.normalize('NFKC').toLowerCase().match(/\p{L}+|\d+(?:[.,]\d+)?/gu) ?? []
  const t = words.map((x) => (/^\d+(?:[.,]\d+)?$/.test(x) ? '<n>' : x))
  t.forEach((x, i) => {
    const keys = [`w:${x}`]
    if (x.length > 4) keys.push(`p:${x.slice(0, 4)}`)
    if (i > 0) keys.push(`b:${t[i - 1]}_${x}`)
    for (const k of keys) {
      const b = fnv1a(k) % DIM
      const m = keyCount.get(b) ?? keyCount.set(b, new Map()).get(b)!
      m.set(k, (m.get(k) ?? 0) + 1)
    }
  })
}
const SHAPE_MN: Record<string, string> = {
  length: 'Асуултын урт', numbers: 'Тоон өгөгдлийн тоо', subQuestions: 'Дэд асуулт (a, b…)', sentences: 'Өгүүлбэрийн тоо',
  equations: '«=» тэмдэг', askedItems: 'Асуусан зүйлийн тоо', angle: 'Өнцөг орсон',
}
function name(i: number): string {
  if (i >= DIM) {
    const s = SHAPE[i - DIM]
    if (SHAPE_MN[s]) return SHAPE_MN[s]
    const [k, v] = s.split('=')
    return { numbers: `Тоо: ${v} ширхэг`, asked: `Асуусан зүйл: ${v}`, load: `Тоо + асуусан: ${v}`, questionMarks: `«?» тэмдэг: ${v}` }[k] ?? s
  }
  const m = keyCount.get(i)
  if (!m) return `үгийн бүлэг #${i}`
  const [k] = [...m].sort((a, b) => b[1] - a[1])[0]
  const t = k.slice(2).replace(/<n>/g, '[тоо]')
  return k[0] === 'w' ? `«${t}»` : k[0] === 'p' ? `«${t}…»` : `«${t.replace('_', ' ')}»`
}

// --- SHAP ---
const mean = new Float64Array(N_FEATURES)
for (const r of train) for (const [i, v] of features(r.text)) mean[i] += v / train.length
const dense = (x: Features) => {
  const a = new Float64Array(N_FEATURES)
  for (const [i, v] of x) a[i] = v
  return a
}
const base = model.bias + w.reduce((s, wi, i) => s + wi * mean[i], 0)
const X = test.map((r) => dense(features(r.text)))
const phi = X.map((x) => Float64Array.from(x, (v, i) => w[i] * (v - mean[i])))
const importance = Array.from({ length: N_FEATURES }, (_, i) => ({ i, m: phi.reduce((s, p) => s + Math.abs(p[i]), 0) / phi.length }))
  .sort((a, b) => b.m - a.m)
const TOP = 12
const top = importance.slice(0, TOP)
const sig = (z: number) => 1 / (1 + Math.exp(-z))

// check: base + Σφ = model log-odds
const z0 = model.bias + [...features(test[0].text)].reduce((s, [i, v]) => s + w[i] * v, 0)
const z1 = base + phi[0].reduce((s, v) => s + v, 0)
if (Math.abs(z0 - z1) > 1e-6) throw new Error(`SHAP does not add up: ${z0} vs ${z1}`)

// --- summary plot (SVG) ---
const W = 1800, H = 1200, L = 560, R = 60, T = 70, B = 210
const plotW = W - L - R, rowH = (H - T - B) / TOP
let lo = Infinity, hi = -Infinity
for (const { i } of top) for (const p of phi) (lo = Math.min(lo, p[i])), (hi = Math.max(hi, p[i]))
const pad = (hi - lo) * 0.05
lo -= pad, hi += pad
const sx = (v: number) => L + ((v - lo) / (hi - lo)) * plotW
const hex = (c: number[]) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
const BLUE = [0x25, 0x7d, 0xe0], GRAY = [0xb4, 0xb4, 0xb4], RED = [0xec, 0x46, 0x47]
const mix = (a: number[], b: number[], t: number) => a.map((v, k) => v + (b[k] - v) * t)
const colour = (t: number) => hex(t < 0.5 ? mix(BLUE, GRAY, t * 2) : mix(GRAY, RED, (t - 0.5) * 2))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const svg: string[] = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica Neue, Arial, sans-serif" role="img" aria-label="SHAP summary plot: the ${TOP} features that move the model most, over ${test.length} test questions">`,
  `<rect width="${W}" height="${H}" fill="#ffffff"/>`,
]
// grid + zero line
const ticks: number[] = []
for (let v = Math.ceil(lo); v <= Math.floor(hi); v++) ticks.push(v)
for (const v of ticks) {
  svg.push(`<line x1="${sx(v)}" x2="${sx(v)}" y1="${T - 10}" y2="${H - B + 10}" stroke="${v === 0 ? '#666666' : '#e6e6e6'}" stroke-width="2"/>`)
  svg.push(`<text x="${sx(v)}" y="${H - B + 50}" font-size="30" fill="#666666" text-anchor="middle">${v > 0 ? '+' : ''}${v}</text>`)
}
top.forEach(({ i }, row) => {
  const cy = T + rowH * row + rowH / 2
  svg.push(`<text x="${L - 30}" y="${cy + 11}" font-size="32" fill="#191919" text-anchor="end">${esc(name(i))}</text>`)
  const vals = X.map((x) => x[i])
  const vmin = Math.min(...vals), vmax = Math.max(...vals)
  // beeswarm: stack dots that fall in the same 10px column
  const used = new Map<number, number>()
  const order = phi.map((p, k) => k).sort((a, b) => phi[a][i] - phi[b][i])
  for (const k of order) {
    const x = sx(phi[k][i])
    const col = Math.round(x / 10)
    const n = used.get(col) ?? 0
    used.set(col, n + 1)
    const dy = (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 7
    if (Math.abs(dy) > rowH / 2 - 8) continue
    const t = vmax > vmin ? (vals[k] - vmin) / (vmax - vmin) : 0
    svg.push(`<circle cx="${x.toFixed(1)}" cy="${(cy + dy).toFixed(1)}" r="6" fill="${colour(t)}" stroke="#ffffff" stroke-width="2"/>`)
  }
})
const ax = H - B + 110
svg.push(`<text x="${sx(0) - 20}" y="${ax}" font-size="30" fill="#191919" text-anchor="end">← энгийн рүү түлхэнэ</text>`)
svg.push(`<text x="${sx(0) + 20}" y="${ax}" font-size="30" fill="#191919">хүнд рүү түлхэнэ →</text>`)
svg.push(`<text x="${L + plotW / 2}" y="${ax + 50}" font-size="28" fill="#666666" text-anchor="middle">SHAP утга (лог-магадлал), ${test.length} шалгалтын асуулт</text>`)
// legend: feature value colour bar
const lx = 60, ly = H - 120
svg.push(`<defs><linearGradient id="g"><stop offset="0" stop-color="${hex(BLUE)}"/><stop offset="0.5" stop-color="${hex(GRAY)}"/><stop offset="1" stop-color="${hex(RED)}"/></linearGradient></defs>`)
svg.push(`<text x="${lx}" y="${ly - 20}" font-size="28" fill="#191919">Шинжийн утга</text>`)
svg.push(`<rect x="${lx}" y="${ly}" width="400" height="20" rx="4" fill="url(#g)"/>`)
svg.push(`<text x="${lx}" y="${ly + 56}" font-size="26" fill="#666666">бага, байхгүй</text>`)
svg.push(`<text x="${lx + 400}" y="${ly + 56}" font-size="26" fill="#666666" text-anchor="end">их, байгаа</text>`)
svg.push('</svg>')
const outDir = new URL('ml/router/shap/', root)
mkdirSync(outDir, { recursive: true })
writeFileSync(new URL('summary.svg', outDir), svg.join('\n'))

// --- report ---
function explain(k: number, n = 5) {
  const p = phi[k]
  const z = base + p.reduce((s, v) => s + v, 0)
  const parts = [...p.keys()].sort((a, b) => Math.abs(p[b]) - Math.abs(p[a])).slice(0, n)
  return [
    `**«${test[k].text}»** (шошго: ${test[k].label}, ${test[k].why})`,
    '',
    `Суурь P(хүнд) = ${sig(base).toFixed(2)} → энэ асуулт P(хүнд) = ${sig(z).toFixed(2)} (босго ${model.threshold})`,
    '',
    '| Шинж | SHAP |',
    '|---|---|',
    ...parts.map((i) => `| ${name(i)} | ${p[i] > 0 ? '+' : ''}${p[i].toFixed(2)} |`),
  ].join('\n')
}
const pick = (want: (r: Row) => boolean) => test.findIndex(want)
const hardK = pick((r) => r.label === 'hard' && /^steps:/.test(r.why) && /[а-яөү]/i.test(r.text) && r.text.length < 220)
const easyK = pick((r) => r.label === 'easy' && /^steps:/.test(r.why) && /[а-яөү]/i.test(r.text) && r.text.length < 160)
const md = [
  '# Router explained with SHAP (made by scripts/explain-router.ts)',
  '',
  `Logistic regression → exact linear SHAP: φ_i = w_i·(x_i − mean_i). Base P(hard) = ${sig(base).toFixed(2)}.`,
  '',
  '## Top features (mean |SHAP| over the test questions)',
  '',
  '| # | Feature | mean abs SHAP | Weight (+ = hard) |',
  '|---|---|---|---|',
  ...top.map(({ i, m }, k) => `| ${k + 1} | ${name(i)} | ${m.toFixed(3)} | ${w[i] > 0 ? '+' : ''}${w[i].toFixed(2)} |`),
  '',
  '## One hard question',
  '',
  explain(hardK),
  '',
  '## One easy question',
  '',
  explain(easyK),
  '',
].join('\n')
writeFileSync(new URL('explain.md', outDir), md)
console.log(md)
