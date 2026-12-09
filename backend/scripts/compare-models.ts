/**
 * Compare the router's logistic regression with Random Forest and gradient-boosted trees (XGBoost-style).
 *
 *   npx tsx scripts/compare-models.ts
 *
 * Fair test: same data (ml/router/data/*.jsonl), same features (features.ts), same train/test split, and
 * each model picks its threshold the same way as train-router.ts (5-fold cross-validation on the training
 * set: most accurate threshold that still catches ≥95% of hard questions). Then it is tested once on the
 * split=test questions it never saw. Trees are written here (no ML library can be installed): histogram
 * splits like XGBoost's "hist" method. Same result every run (seeded).
 *
 * Writes ml/router/compare.md.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { features, N_FEATURES, type Features } from '../src/ai/router/features'
import { isMultipleChoice } from '../src/ai/router/rules'

type Row = { text: string; label: 'easy' | 'hard'; split: 'train' | 'test' }
type S = { x: Features; y: 0 | 1; text: string }

const root = new URL('..', import.meta.url)
const dataDir = new URL('ml/router/data/', root)
const rows: Row[] = []
for (const f of readdirSync(dataDir).filter((f) => f.endsWith('.jsonl')).sort())
  for (const line of readFileSync(new URL(f, dataDir), 'utf8').split('\n')) if (line.trim()) rows.push(JSON.parse(line))
const toS = (r: Row): S => ({ x: features(r.text), y: r.label === 'hard' ? 1 : 0, text: r.text })
const trainSet = rows.filter((r) => r.split === 'train').map(toS)
const testSet = rows.filter((r) => r.split === 'test').map(toS)

function rng(seed: number) {
  let s = seed >>> 0
  return () => ((s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 2 ** 32)
}
const classWeights = (d: S[]) => {
  const nHard = d.filter((s) => s.y).length
  return [d.length / (2 * (d.length - nHard)), d.length / (2 * nHard)]
}

type Model = (x: Features) => number

// ---------- logistic regression (same as train-router.ts) ----------
function trainLR(d: S[]): Model {
  const w = new Float64Array(N_FEATURES)
  let b = 0
  const cw = classWeights(d)
  for (let e = 0; e < 4000; e++) {
    const g = new Float64Array(N_FEATURES)
    let gb = 0
    for (const s of d) {
      let z = b
      for (const [i, v] of s.x) z += w[i] * v
      const err = (1 / (1 + Math.exp(-z)) - s.y) * cw[s.y]
      for (const [i, v] of s.x) g[i] += err * v
      gb += err
    }
    for (let i = 0; i < N_FEATURES; i++) w[i] -= 0.5 * (g[i] / d.length + 0.0001 * w[i])
    b -= (0.5 * gb) / d.length
  }
  return (x) => {
    let z = b
    for (const [i, v] of x) z += w[i] * v
    return 1 / (1 + Math.exp(-z))
  }
}

// ---------- shared tree machinery (histogram splits on sparse features) ----------
type Binned = { entries: Int32Array; bins: Uint8Array }[] // per row: nonzero features and their bin (≥1); zero = bin 0
type Cuts = Map<number, number[]> // per feature: upper edges of bins 1..n (value ≤ edge)

function makeCuts(d: S[], maxBins = 16): Cuts {
  const vals = new Map<number, number[]>()
  for (const s of d) for (const [i, v] of s.x) if (v !== 0) (vals.get(i) ?? vals.set(i, []).get(i)!).push(v)
  const cuts: Cuts = new Map()
  for (const [i, vs] of vals) {
    const u = [...new Set(vs)].sort((a, b) => a - b)
    cuts.set(i, u.length <= maxBins ? u : Array.from({ length: maxBins }, (_, k) => u[Math.floor(((k + 1) * u.length) / maxBins) - 1]))
  }
  return cuts
}
function binRow(x: Features, cuts: Cuts) {
  const e: number[] = []
  const b: number[] = []
  for (const [i, v] of x) {
    const c = cuts.get(i)
    if (!c || v === 0) continue
    let k = c.findIndex((edge) => v <= edge)
    if (k < 0) k = c.length - 1
    e.push(i)
    b.push(k + 1)
  }
  return { entries: Int32Array.from(e), bins: Uint8Array.from(b) }
}

type Node = { leaf: number } | { f: number; bin: number; l: Node; r: Node } // go left if bin ≤ bin
function walk(n: Node, row: { entries: Int32Array; bins: Uint8Array }): number {
  while (!('leaf' in n)) {
    let b = 0
    const k = row.entries.indexOf(n.f)
    if (k >= 0) b = row.bins[k]
    n = b <= n.bin ? n.l : n.r
  }
  return n.leaf
}

/**
 * Grow one tree. g/h are per-row sums to split on:
 * - Random Forest: g = weight·y, h = weight → weighted Gini via class sums
 * - boosting: g, h = gradient, hessian of log loss → XGBoost gain
 */
function grow(
  X: Binned, idx: number[], g: Float64Array, h: Float64Array, cuts: Cuts,
  o: { maxDepth: number; minLeaf: number; mtry: number | null; gain: (gl: number, hl: number, gr: number, hr: number) => number; leaf: (g: number, h: number) => number; rand: () => number },
  depth = 0,
): Node {
  let G = 0, H = 0
  for (const r of idx) (G += g[r]), (H += h[r])
  if (depth >= o.maxDepth || idx.length < 2 * o.minLeaf) return { leaf: o.leaf(G, H) }
  // histograms of nonzero bins per feature present in this node
  const hg = new Map<number, Float64Array>(), hh = new Map<number, Float64Array>(), hc = new Map<number, Int32Array>()
  for (const r of idx) {
    const { entries, bins } = X[r]
    for (let k = 0; k < entries.length; k++) {
      const f = entries[k]
      let a = hg.get(f)
      if (!a) {
        const n = cuts.get(f)!.length + 1
        hg.set(f, (a = new Float64Array(n))), hh.set(f, new Float64Array(n)), hc.set(f, new Int32Array(n))
      }
      a[bins[k]] += g[r], (hh.get(f)![bins[k]] += h[r]), hc.get(f)![bins[k]]++
    }
  }
  let present = [...hg.keys()]
  if (o.mtry !== null && present.length > o.mtry) {
    for (let i = present.length - 1; i > 0; i--) {
      const j = Math.floor(o.rand() * (i + 1))
      ;[present[i], present[j]] = [present[j], present[i]]
    }
    present = present.slice(0, o.mtry)
  }
  const parent = o.gain(G, H, 0, 0)
  let best = 1e-12, bf = -1, bb = -1
  for (const f of present) {
    const ag = hg.get(f)!, ah = hh.get(f)!, ac = hc.get(f)!
    let nz = 0, gz = G, hz = H
    for (let k = 1; k < ag.length; k++) (gz -= ag[k]), (hz -= ah[k]), (nz += ac[k])
    let gl = gz, hl = hz, cl = idx.length - nz
    for (let k = 1; k < ag.length - 1 + 1; k++) {
      // split after bin k-1 (left = bins < k)
      const cr = idx.length - cl
      if (cl >= o.minLeaf && cr >= o.minLeaf) {
        const gain = o.gain(gl, hl, G - gl, H - hl) - parent
        if (gain > best) (best = gain), (bf = f), (bb = k - 1)
      }
      gl += ag[k], (hl += ah[k]), (cl += ac[k])
    }
  }
  if (bf < 0) return { leaf: o.leaf(G, H) }
  const L: number[] = [], R: number[] = []
  for (const r of idx) {
    const k = X[r].entries.indexOf(bf)
    ;(k >= 0 ? X[r].bins[k] : 0) <= bb ? L.push(r) : R.push(r)
  }
  return { f: bf, bin: bb, l: grow(X, L, g, h, cuts, o, depth + 1), r: grow(X, R, g, h, cuts, o, depth + 1) }
}

// ---------- Random Forest ----------
function trainRF(d: S[], trees = 300): Model {
  const cuts = makeCuts(d)
  const X = d.map((s) => binRow(s.x, cuts))
  const cw = classWeights(d)
  const rand = rng(7)
  const mtry = Math.round(Math.sqrt(N_FEATURES))
  // weighted Gini: score = Σ over sides of (w_hard² + w_easy²) / w_side ; g = weighted hard, h = total weight
  const side = (gh: number, w: number) => (w > 0 ? (gh * gh + (w - gh) * (w - gh)) / w : 0)
  const forest: Node[] = []
  for (let t = 0; t < trees; t++) {
    const g = new Float64Array(d.length), h = new Float64Array(d.length)
    for (let i = 0; i < d.length; i++) {
      const r = Math.floor(rand() * d.length) // bootstrap
      g[r] += cw[d[r].y] * d[r].y
      h[r] += cw[d[r].y]
    }
    const idx = [...h.keys()].filter((r) => h[r] > 0)
    forest.push(grow(X, idx, g, h, cuts, { maxDepth: 30, minLeaf: 1, mtry, gain: (gl, hl, gr, hr) => side(gl, hl) + side(gr, hr), leaf: (G, H) => G / H, rand }))
  }
  return (x) => {
    const row = binRow(x, cuts)
    let s = 0
    for (const tr of forest) s += walk(tr, row)
    return s / forest.length
  }
}

// ---------- gradient-boosted trees, XGBoost-style ----------
function trainGBT(d: S[], rounds = 300, eta = 0.1, maxDepth = 4, lambda = 1): Model {
  const cuts = makeCuts(d)
  const X = d.map((s) => binRow(s.x, cuts))
  const cw = classWeights(d)
  const rand = rng(11)
  const F = new Float64Array(d.length)
  const trees: Node[] = []
  const score = (G: number, H: number) => (G * G) / (H + lambda)
  for (let t = 0; t < rounds; t++) {
    const g = new Float64Array(d.length), h = new Float64Array(d.length)
    const idx: number[] = []
    for (let r = 0; r < d.length; r++) {
      const p = 1 / (1 + Math.exp(-F[r]))
      g[r] = (p - d[r].y) * cw[d[r].y]
      h[r] = Math.max(p * (1 - p), 1e-6) * cw[d[r].y]
      if (rand() < 0.8) idx.push(r) // row subsample
    }
    const tree = grow(X, idx, g, h, cuts, { maxDepth, minLeaf: 1, mtry: null, gain: (gl, hl, gr, hr) => (hr === 0 && gr === 0 ? score(gl, hl) : score(gl, hl) + score(gr, hr)), leaf: (G, H) => (-eta * G) / (H + lambda), rand })
    trees.push(tree)
    for (let r = 0; r < d.length; r++) F[r] += walk(tree, X[r])
  }
  return (x) => {
    const row = binRow(x, cuts)
    let z = 0
    for (const tr of trees) z += walk(tr, row)
    return 1 / (1 + Math.exp(-z))
  }
}

// ---------- evaluation ----------
function confusion(ps: number[], ys: number[], t: number) {
  let tp = 0, fp = 0, tn = 0, fn = 0
  ps.forEach((p, i) => (p >= t ? (ys[i] ? tp++ : fp++) : ys[i] ? fn++ : tn++))
  const precision = tp / Math.max(1, tp + fp), recall = tp / Math.max(1, tp + fn)
  return { tp, fp, tn, fn, accuracy: (tp + tn) / ps.length, precision, recall, f1: (2 * precision * recall) / Math.max(1e-9, precision + recall) }
}
function auc(ps: number[], ys: number[]) {
  const o = ps.map((p, i) => [p, ys[i]] as const).sort((a, b) => a[0] - b[0])
  let rankSum = 0, i = 0
  while (i < o.length) {
    let j = i
    while (j < o.length && o[j][0] === o[i][0]) j++
    const avg = (i + 1 + j) / 2
    for (let k = i; k < j; k++) if (o[k][1]) rankSum += avg
    i = j
  }
  const nPos = ys.filter(Boolean).length, nNeg = ys.length - nPos
  return (rankSum - (nPos * (nPos + 1)) / 2) / (nPos * nNeg)
}
function cvThreshold(trainFn: (d: S[]) => Model) {
  const K = 5
  const folds: S[][] = Array.from({ length: K }, () => [])
  for (const cls of [0, 1]) {
    const a = trainSet.filter((s) => s.y === cls)
    const rand = rng(42)
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    a.forEach((s, i) => folds[i % K].push(s))
  }
  const ps: number[] = [], ys: number[] = []
  folds.forEach((fold, k) => {
    const m = trainFn(folds.filter((_, j) => j !== k).flat())
    for (const s of fold) ps.push(m(s.x)), ys.push(s.y)
  })
  let t = 0.5, best = -1
  for (let c = 0.01; c <= 0.991; c += 0.01) {
    const r = confusion(ps, ys, c)
    if (r.recall >= 0.95 && r.accuracy > best) (best = r.accuracy), (t = Math.round(c * 100) / 100)
  }
  return t
}
function p99Ms(m: Model) {
  const times: number[] = []
  for (const s of testSet) m(features(s.text)) // warm up
  for (let pass = 0; pass < 20; pass++)
    for (const s of testSet) {
      const t0 = process.hrtime.bigint()
      m(features(s.text))
      times.push(Number(process.hrtime.bigint() - t0) / 1e6)
    }
  times.sort((a, b) => a - b)
  return times[Math.floor(times.length * 0.99)]
}

const models: [string, (d: S[]) => Model][] = [
  ['Logistic Regression (baseline)', trainLR],
  ['Random Forest (300 trees)', (d) => trainRF(d)],
  ['Gradient-boosted trees, XGBoost-style (300 rounds)', (d) => trainGBT(d)],
]
const ys = testSet.map((s) => s.y)
const out: string[] = []
for (const [name, fn] of models) {
  const t0 = Date.now()
  const threshold = cvThreshold(fn)
  const m = fn(trainSet)
  const ps = testSet.map((s) => m(s.x))
  const app = testSet.map((s, i) => (isMultipleChoice(s.text) ? 1 : ps[i]))
  const r = confusion(ps, ys, threshold), a = confusion(app, ys, threshold)
  const line = { name, threshold, model: r, withRule: a, auc: auc(ps, ys), aucWithRule: auc(app, ys), p99ms: p99Ms(m), trainSeconds: (Date.now() - t0) / 1000 }
  console.log(JSON.stringify(line))
  out.push(
    `| ${name} | ${threshold.toFixed(2)} | ${r.precision.toFixed(3)} | ${r.recall.toFixed(3)} | ${r.f1.toFixed(3)} | ${line.auc.toFixed(3)} | ${a.precision.toFixed(3)} | ${a.recall.toFixed(3)} | ${a.f1.toFixed(3)} | ${line.p99ms.toFixed(3)} |`,
  )
}
writeFileSync(
  new URL('ml/router/compare.md', root),
  `# Model comparison (made by scripts/compare-models.ts)\n\n${trainSet.length} training questions, ${testSet.length} unseen test questions. "Hard" is the positive class. Threshold per model from 5-fold cross-validation (≥95% hard recall).\n\n| Model | Threshold | Precision | Recall | F1 | ROC-AUC | Precision + A/B/C/D rule | Recall + rule | F1 + rule | P99 latency (ms, this Mac) |\n|---|---|---|---|---|---|---|---|---|---|\n${out.join('\n')}\n`,
)
