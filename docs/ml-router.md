# Smart model choice (machine learning)

MonPhy uses a small machine-learning model to decide **which AI answers each question**.

- **Hard problems** (several steps, two laws together, projectiles, circuits, photos of exam problems) go to
  **Gemini 3.8 Flash**, the best and most expensive model.
- **Easy questions** (definitions, units, one-formula sums, "explain again") go to **Gemini 3.5 Flash-Lite**,
  which costs about 70% less per answer and answers them just as well.

It only matters on **Pro and Max**: Free always uses the standard model. Easy questions don't use up the
student's monthly best-model share, so Pro students get Gemini 3.8 for more of their hard problems.

## How it works

```
question ─► features (text → numbers) ─► logistic regression ─► P(hard)
                                                          ├─ P ≥ 0.27 → Gemini 3.8 Flash
                                                          └─ P < 0.27 → Gemini 3.5 Flash-Lite
```

1. **Data.** [`backend/ml/router/train.jsonl`](../backend/ml/router/train.jsonl) holds 207 real-style
   student questions in Mongolian, English and Latin-letter Mongolian ("hurd gej yu ve"), each labelled
   `easy` or `hard`. [`test.jsonl`](../backend/ml/router/test.jsonl) holds 56 *different* questions that are
   only used to test.
2. **Features** ([`features.ts`](../backend/src/ai/router/features.ts)). Every word, the first 4 letters of
   longer words (so *хурдатгал, хурдатгалыг, хурдатгалтай* look alike), and every pair of neighbouring words
   are hashed into 4,096 buckets. Five "shape" features are added: length, how many numbers, sub-questions
   (a) b) c)), sentences and "=" signs. Hard problems tend to be longer and have more numbers.
3. **Model.** Logistic regression: one weight per feature, `P(hard) = 1 / (1 + e^-(b + Σ wᵢxᵢ))`. It is
   trained with gradient descent in [`scripts/train-router.ts`](../backend/scripts/train-router.ts) (no ML
   library, same result every run). The weights are saved in
   [`model.json`](../backend/src/ai/router/model.json) (about 19 KB). A prediction takes well under a
   millisecond and runs on MonPhy's server, with no extra AI call and no extra cost.
4. **Threshold.** Sending a hard problem to the cheap model hurts the student; sending an easy one to the
   best model only costs a little money. So the threshold (0.27) is chosen by 5-fold cross-validation to
   catch **at least 95% of hard problems**, then be as accurate as possible.
5. **Safety rules on top.** A photo is always hard. In a conversation the hardest of the last 3 student
   messages decides, so "b) хэсгийг бод" after a hard problem stays on the best model. If Gemini 3.8 is busy,
   the existing backup to the standard model still works.

## Results

From [`backend/ml/router/report.md`](../backend/ml/router/report.md) (written by the training script):

| | Cross-validation | Test set (never seen) |
|---|---|---|
| Accuracy | 91.8% | **96.4%** (54 of 56) |
| Hard problems caught | 96.2% | **96.2%** (25 of 26) |

Its two mistakes on the test set:
- "A runner covers 400 m in 50 s. Find the average speed." was called **hard** (it's easy). This costs a
  little money but doesn't hurt the answer.
- A question comparing a rolling cylinder and a sliding box, asking "why are they different?", was called
  **easy** (it's hard). This is the dangerous kind of mistake, and it is rare because of the low threshold.

**Money:** a typical step-by-step answer costs about $0.0095 on Gemini 3.8 Flash and $0.0028 on
Flash-Lite, so **each easy question costs 70% less**. If half of a Pro student's questions are easy, MonPhy
spends about 35% less on them, and that student stays further below their $4.50 money limit.

## Change or retrain it

```sh
cd backend
# add more labelled questions to ml/router/train.jsonl (one JSON per line), then:
npm run train:router    # trains, tests, writes model.json + ml/router/report.md
npm test                # fails if test accuracy or hard-problem recall drops below 90%
```

Turn it off (every Pro/Max question uses Gemini 3.8 again): set `AI_SMART_ROUTING=off` for the AI function.

## Privacy

The model runs inside MonPhy's server. Questions are not stored or used for training automatically: the
training data is written by hand. The server log keeps only the probability (`pHard`), never the question.

## Ideas for later

- Collect anonymous "this answer was bad" feedback to find questions the model sent to the wrong AI.
- The same method can predict the **topic** of a question to show the right formulas and posters next to
  the answer.
