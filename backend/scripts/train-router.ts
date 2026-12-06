/**
 * Train the "easy or hard?" model for smart model choice.
 *
 *   npm run train:router
 *
 * 1. Reads every ml/router/data/*.jsonl (questions labelled by the rules in ml/router/LABELING.md) and
 *    refuses a line whose label disagrees with its reason (e.g. steps:4 marked easy).
 * 2. 5-fold cross-validation on the training set → picks the threshold: as accurate as possible while
 *    catching at least 95% of hard questions (a hard question sent to the cheap model hurts quality; an
 *    easy one sent to the best model only costs a little money).
 * 3. Trains on all split=train questions, then tests on the split=test ones, which it never saw.
 * 4. Writes src/ai/router/model.json and ml/router/report.md.
 *
 * Logistic regression, trained with plain gradient descent: no ML library needed, same result every run.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { features, N_FEATURES, SHAPE, type Features } from '../src/ai/router/features'
import { costMicros } from '../src/ai/pricing'
import { isMultipleChoice } from '../src/ai/router/rules'

type Row = { text: string; label: 'easy' | 'hard'; why: string; topic: string; grade: number; split: 'train' | 'test' }
type Sample = { x: Features; y: 0 | 1; text: string; why: string; file: string }

const root = new URL('..', import.meta.url)
const dataDir = new URL('ml/router/data/', root)

/** The label each reason must have (LABELING.md). */
function expectedLabel(why: string): 'easy' | 'hard' | null {
  const steps = /^steps:(\d+)$/.exec(why)
  if (steps) return Number(steps[1]) >= 4 ? 'hard' : 'easy'
  if (why === 'mc' || why === 'complex') return 'hard'
  if (why === 'concept' || why === 'why' || why === 'followup') return 'easy'
  return null
}

const rows: (Row & { file: string })[] = []
const problems: string[] = []
const seen = new Set<string>()
for (const file of readdirSync(dataDir).filter((f) => f.endsWith('.jsonl')).sort()) {
  readFileSync(new URL(file, dataDir), 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (!line.trim()) return
      const where = `${file}:${i + 1}`
      let r: Row
      try {
        r = JSON.parse(line)
      } catch {
        return problems.push(`${where} is not JSON`)
      }
      if (typeof r.text !== 'string' || !r.text.trim()) return problems.push(`${where} has no text`)
      if (r.split !== 'train' && r.split !== 'test') return problems.push(`${where} split must be train or test`)
      const want = expectedLabel(r.why)
      if (!want) return problems.push(`${where} unknown why "${r.why}"`)
      if (r.label !== want) return problems.push(`${where} why ${r.why} means ${want}, but label is ${r.label}`)
      const key = r.text.trim().toLowerCase()
      if (seen.has(key)) return problems.push(`${where} duplicate question`)
      seen.add(key)
      rows.push({ ...r, file })
    })
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
const toSample = (r: Row & { file: string }): Sample => ({ x: features(r.text), y: r.label === 'hard' ? 1 : 0, text: r.text, why: r.why, file: r.file })

const pct = (n: number) => `${(n * 100).toFixed(1)}%`
const EPOCHS = 4000
const RATE = 0.5
const L2 = 0.0001
const MIN_HARD_RECALL = 0.95

function train(data: Sample[]) {
  const w = new Float64Array(N_FEATURES)
  let b = 0
  // balance the classes: each class counts the same in total
  const nHard = data.filter((s) => s.y).length
  const weightOf = (y: number) => data.length / (2 * (y ? nHard : data.length - nHard))
  for (let epoch = 0; epoch < EPOCHS; epoch++) {
    const g = new Float64Array(N_FEATURES)
    let gb = 0
    for (const s of data) {
      let z = b
      for (const [i, v] of s.x) z += w[i] * v
      const err = (1 / (1 + Math.exp(-z)) - s.y) * weightOf(s.y)
      for (const [i, v] of s.x) g[i] += err * v
      gb += err
    }
    for (let i = 0; i < N_FEATURES; i++) w[i] -= RATE * (g[i] / data.length + L2 * w[i])
    b -= (RATE * gb) / data.length
  }
  return { w, b }
}

const prob = (m: { w: Float64Array; b: number }, x: Features) => {
  let z = m.b
  for (const [i, v] of x) z += m.w[i] * v
  return 1 / (1 + Math.exp(-z))
}

function score(ps: number[], ys: number[], t: number) {
  let tp = 0, fp = 0, tn = 0, fn = 0
  ps.forEach((p, i) => {
    const hard = p >= t
    if (hard && ys[i]) tp++
    else if (hard) fp++
    else if (ys[i]) fn++
    else tn++
  })
  return { tp, fp, tn, fn, accuracy: (tp + tn) / ps.length, hardRecall: tp / Math.max(1, tp + fn), hardPrecision: tp / Math.max(1, tp + fp) }
}

// deterministic shuffle (same folds every run)
function shuffled<T>(a: T[], seed = 42) {
  const r = [...a]
  let s = seed
  const rand = () => ((s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 2 ** 32)
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

const trainSet = rows.filter((r) => r.split === 'train').map(toSample)
const testSet = rows.filter((r) => r.split === 'test').map(toSample)

// 1. cross-validation → threshold
const K = 5
const folds: Sample[][] = Array.from({ length: K }, () => [])
for (const cls of [0, 1]) shuffled(trainSet.filter((s) => s.y === cls)).forEach((s, i) => folds[i % K].push(s))
const oofP: number[] = []
const oofY: number[] = []
folds.forEach((fold, k) => {
  const m = train(folds.filter((_, j) => j !== k).flat())
  for (const s of fold) {
    oofP.push(prob(m, s.x))
    oofY.push(s.y)
  }
})
let threshold = 0.5
let best = -1
for (let t = 0.15; t <= 0.851; t += 0.01) {
  const r = score(oofP, oofY, t)
  if (r.hardRecall >= MIN_HARD_RECALL && r.accuracy > best) {
    best = r.accuracy
    threshold = Math.round(t * 100) / 100
  }
}
const cv = score(oofP, oofY, threshold)
if (process.argv.includes('--curve'))
  for (let t = 0.1; t <= 0.71; t += 0.05) {
    const r = score(oofP, oofY, t)
    const easyRight = r.tn / (r.tn + r.fp)
    console.log(`t=${t.toFixed(2)} accuracy ${pct(r.accuracy)} hard caught ${pct(r.hardRecall)} easy kept cheap ${pct(easyRight)}`)
  }

// 2. final model on everything, tested on questions it never saw
const final = train(trainSet)
const testP = testSet.map((s) => prob(final, s.x))
const test = score(testP, testSet.map((s) => s.y), threshold)
const kindOf = (why: string) => (why.startsWith('steps:') ? (Number(why.slice(6)) >= 4 ? 'steps 4+' : 'steps 1–3') : why)
const byKind = new Map<string, { right: number; total: number }>()
testSet.forEach((s, i) => {
  const k = kindOf(s.why)
  const e = byKind.get(k) ?? { right: 0, total: 0 }
  e.total++
  if ((testP[i] >= threshold ? 1 : 0) === s.y) e.right++
  byKind.set(k, e)
})
// what the app really does: the A/B/C/D rule first, then the model
const appRight = testSet.filter((s, i) => ((isMultipleChoice(s.text) || testP[i] >= threshold) ? 1 : 0) === s.y).length
const files = [...new Set(rows.map((r) => r.file))]
const mistakes = testSet
  .map((s, i) => ({ text: s.text, want: s.y ? 'hard' : 'easy', p: testP[i] }))
  .filter((m) => (m.p >= threshold ? 'hard' : 'easy') !== m.want)

// 3. money: one "steps" answer (system prompt + question in, answer + thinking out)
const typical = { prompt: 1800, output: 500, thoughts: 400 }
const bestCost = costMicros('gemini-3.8-flash', typical) / 1e6
const stdCost = costMicros('gemini-3.5-flash-lite', typical) / 1e6

const round = (n: number) => Math.round(n * 10000) / 10000
writeFileSync(
  new URL('src/ai/router/model.json', root),
  JSON.stringify({
    about: 'Easy/hard question model for smart model choice. Generated by npm run train:router — do not edit.',
    features: { hashed: N_FEATURES - SHAPE.length, shape: SHAPE },
    trainedOn: trainSet.length,
    threshold,
    metrics: { crossValidation: { accuracy: round(cv.accuracy), hardRecall: round(cv.hardRecall) }, test: { accuracy: round(test.accuracy), hardRecall: round(test.hardRecall), hardPrecision: round(test.hardPrecision), size: testSet.length } },
    bias: round(final.b),
    weights: Array.from(final.w, round),
  }) + '\n',
)

const report = `# Smart model choice: training report

Generated by \`npm run train:router\`, do not edit by hand.

| | |
|---|---|
| Data files | ${files.join(', ')} |
| Training questions | ${trainSet.length} (${trainSet.filter((s) => s.y).length} hard, ${trainSet.filter((s) => !s.y).length} easy) |
| Test questions (never seen in training) | ${testSet.length} (${testSet.filter((s) => s.y).length} hard, ${testSet.filter((s) => !s.y).length} easy) |
| Model | Logistic regression, ${N_FEATURES - SHAPE.length} hashed word features + ${SHAPE.length} shape features |
| Threshold ("hard" if probability ≥) | ${threshold} |

## Results

| | Cross-validation (5-fold, training set) | Test set |
|---|---|---|
| Accuracy | ${pct(cv.accuracy)} | **${pct(test.accuracy)}** |
| Hard questions caught (recall) | ${pct(cv.hardRecall)} | **${pct(test.hardRecall)}** |
| "Hard" answers that really were hard (precision) | ${pct(cv.hardPrecision)} | ${pct(test.hardPrecision)} |

With the fixed A/B/C/D test rule in front of the model (what the app really does): **${pct(appRight / testSet.length)}** of the test set right.

Test set by kind of question (LABELING.md):

| Kind | Right | Accuracy |
|---|---|---|
${[...byKind].sort().map(([k, e]) => `| ${k} | ${e.right} of ${e.total} | ${pct(e.right / e.total)} |`).join('\n')}

Test set confusion matrix (model alone):

| | Predicted easy | Predicted hard |
|---|---|---|
| **Really easy** | ${test.tn} | ${test.fp} |
| **Really hard** | ${test.fn} | ${test.tp} |

## Mistakes on the test set

${mistakes.length ? mistakes.map((m) => `- (${m.want}, p = ${m.p.toFixed(2)}) ${m.text}`).join('\n') : 'None.'}

## Money

A typical step-by-step answer (${typical.prompt} tokens in, ${typical.output + typical.thoughts} out incl. thinking):

| Model | Cost per answer |
|---|---|
| gemini-3.8-flash (best) | $${bestCost.toFixed(5)} |
| gemini-3.5-flash-lite (standard) | $${stdCost.toFixed(5)} |

Every easy question sent to the standard model saves **${pct(1 - stdCost / bestCost)}** of its cost.
If half of a Pro student's questions are easy, their AI bill drops by about **${pct((1 - stdCost / bestCost) / 2)}**.
`
writeFileSync(new URL('ml/router/report.md', root), report)

console.log(`threshold ${threshold}`)
console.log(`cross-validation: accuracy ${pct(cv.accuracy)}, hard recall ${pct(cv.hardRecall)}`)
console.log(`test (${testSet.length}): accuracy ${pct(test.accuracy)}, hard recall ${pct(test.hardRecall)}, precision ${pct(test.hardPrecision)}`)
for (const m of mistakes) console.log(`  wrong: (${m.want}, p=${m.p.toFixed(2)}) ${m.text}`)
console.log(`with the A/B/C/D rule: ${pct(appRight / testSet.length)}`)
for (const [k, e] of [...byKind].sort()) console.log(`  ${k}: ${e.right}/${e.total}`)
console.log(`saving per easy question: ${pct(1 - stdCost / bestCost)}`)
