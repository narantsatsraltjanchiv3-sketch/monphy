# Smart model choice (machine learning)

MonPhy uses a small machine-learning model to decide **which AI answers each question**.

- **Hard** questions go to **Gemini 3.8 Flash**, the best and most expensive model.
- **Easy** questions go to **Gemini 3.5 Flash-Lite**, which costs about 70% less per answer and answers them
  just as well.

It only matters on **Pro and Max**: Free always uses the standard model. Easy questions don't use up the
student's monthly best-model share, so Pro students get Gemini 3.8 for more of their hard problems.

## What counts as easy or hard

The MonPhy author set these rules (full guide with examples: [LABELING.md](../backend/ml/router/LABELING.md)):

| # | Question | Label |
|---|---|---|
| 1 | Just asking: definition, unit, law, formula, fact; or a short "why" about one idea | easy |
| 2 | Given data → find, solved in 1 to 3 calculation steps | easy |
| 3 | Given data → find, needs 4 or more calculation steps | hard |
| 4 | A test question with choices A/B/C/D or А/Б/В/Г, even a simple one | hard, always |
| 5 | Complicated: derive or prove, olympiad, 2+ laws together, graph or circuit analysis | hard |

## How it works

```
question ─► A/B/C/D test or photo? ── yes ─► Gemini 3.8 Flash          (fixed rules, no model)
              │ no
              ▼
            features (text → numbers) ─► logistic regression ─► P(hard)
                                                          ├─ P ≥ 0.22 → Gemini 3.8 Flash
                                                          └─ P < 0.22 → Gemini 3.5 Flash-Lite
```

1. **Data.** [`backend/ml/router/data/`](../backend/ml/router/data/) holds **1,069 labelled questions**
   covering all 13 MonPhy topics, grades 6–12: 731 in Mongolian, 157 in Mongolian typed with Latin letters
   ("hurd gej yu ve"), 181 in English. Every line records *why* it has its label (`concept`, `why`,
   `steps:N`, `mc`, `complex`, `followup`) and the training script refuses a line whose label disagrees
   with the rules. About 1 in 5 questions (217) are marked `test` and are never used for training.
2. **Features** ([`features.ts`](../backend/src/ai/router/features.ts)).
   - Words: every word, the first 4 letters of longer words (so *хурдатгал, хурдатгалыг, хурдатгалтай* look
     alike), and every pair of neighbouring words, hashed into 4,096 buckets.
   - Shape: length, how many numbers are given, how many things are asked ("хурдатгал, хугацаа ба замыг ол"
     = 3), sub-questions, sentences, "=" signs, angles, question marks. The counts are also given as
     buckets (e.g. "numbers + things asked = 5"), so the model can learn a cut-off like "4 or more steps".
3. **Model.** Logistic regression: one weight per feature, `P(hard) = 1 / (1 + e^-(b + Σ wᵢxᵢ))`. It is
   trained with gradient descent in [`scripts/train-router.ts`](../backend/scripts/train-router.ts) (no ML
   library, same result every run). The weights are saved in
   [`model.json`](../backend/src/ai/router/model.json). A prediction takes well under a millisecond on
   MonPhy's server, with no extra AI call and no extra cost.
4. **Threshold.** Sending a hard problem to the cheap model hurts the student; sending an easy one to the
   best model only costs a little money. So the threshold is chosen by 5-fold cross-validation to catch
   **at least 95% of hard problems**, then be as accurate as possible. That gives 0.22.
5. **Rules on top.** An A/B/C/D test question and a photo are always hard. In a conversation the hardest of
   the last 3 student messages decides, so "b) хэсгийг бод" after a hard problem stays on the best model. If
   Gemini 3.8 is busy, the existing backup to the standard model still works.

## Results (version 2, 2026-12-06)

From [`backend/ml/router/report.md`](../backend/ml/router/report.md) (written by the training script):

| | Cross-validation | Test set (217 never seen) |
|---|---|---|
| Accuracy | 83.3% | **80.6%** |
| Hard problems caught | 95.7% | **100%** (71 of 71) |

| Kind of question (test set) | Right |
|---|---|
| Concept, "why", follow-ups | 82 of 85 (96%) |
| A/B/C/D tests | 16 of 16 (100%) |
| 4+ steps, complicated | 55 of 55 (100%) |
| **1–3 step problems** | **22 of 61 (36%)** |

**What this means.** No hard problem in the test set went to the cheap model. The weak spot is easy
problems with 1–3 steps: the model often plays safe and sends them to Gemini 3.8. That costs a little money,
never quality. Counting calculation steps from the words alone is genuinely hard: a 3-step and a 4-step
problem can look almost the same.

Version 1 (207 questions, simpler rule "one formula = easy") scored 96.4%, but on an easier task. Version 2
follows the author's real rules and was tested on four times more questions.

**Money:** a typical step-by-step answer costs about $0.0095 on Gemini 3.8 Flash and $0.0028 on
Flash-Lite, so **each easy question sent to Flash-Lite costs 70% less**.

## Change or retrain it

```sh
cd backend
# add labelled questions to ml/router/data/*.jsonl (format in ml/router/LABELING.md), then:
npm run train:router              # trains, tests, writes model.json + ml/router/report.md
npm run train:router -- --curve   # also prints accuracy vs. hard-problem recall for each threshold
npm test                          # fails if test accuracy < 78% or hard recall < 95%
```

Turn it off (every Pro/Max question uses Gemini 3.8 again): set `AI_SMART_ROUTING=off` for the AI function.

## Privacy

The model runs inside MonPhy's server. Questions are not stored or used for training automatically: the
training data is written by hand. The server log keeps only the probability (`pHard`), never the question.

## Ideas for later

- **Real questions** (ЭЕШ tests, textbooks, real students) would help most, especially 1–3 step problems.
- A second opinion for problems only: ask Flash-Lite to count the steps (about $0.0001 and 1 second
  extra) when the model is unsure.
- Collect anonymous "this answer was bad" feedback to find questions sent to the wrong AI.
- The same method can predict the **topic** of a question to show the right formulas next to the answer.
