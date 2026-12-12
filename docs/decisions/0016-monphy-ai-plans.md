# 0016. MonPhy AI: our own paid Gemini key, a free daily limit and monthly plans

- **Status:** Accepted. Replaces the "every student needs a key" part of [0001](0001-student-brings-own-gemini-key.md) and [0002](0002-key-stays-on-device.md). A student's **own** key still works exactly as described there, as an option.
- **Date:** 2026-12-05. **Updated 2026-12-13:** prices and budgets in tugrik (see below).

## Context
Creating a Gemini API key in Google AI Studio is too hard for many teenagers, and Google's API terms may
require the key owner to be 18 or older (the main risk in 0001). Students want to open the app and ask.

## Decision
1. **MonPhy AI is the default.** The app sends the question to MonPhy's server. The server adds the
   instructions and calls Gemini with **MonPhy's own paid key**, then streams the answer back.
2. **Plans** (prices per month, counted on the server):

   | Plan | Price a month | Questions (chat + diagrams) | Newest Flash share | Animations | AI budget a month (Gemini cost to MonPhy) |
   |---|---|---|---|---|---|
   | Free | 0₮ | 10 a day | none (standard model) | none | none needed |
   | Pro | 15 000₮ | 30 a day | first 150 questions a month | 30 a month | **10 000₮** |
   | Max | 30 000₮ | 80 a day | first 500 questions a month | 100 a month | **20 000₮** |

   The AI budget (owner's choice, 2026-12-13; before that Pro $5 / $4.50 and Max $15 / $14) adds up the
   **real** cost of every answer from Google's token counts (`backend/src/ai/pricing.ts`), converted from
   dollars to tugrik with ONE exchange-rate setting (`MNT_PER_USD`, default 3 450₮ per $, in
   `backend/src/lib/env.ts`). It is kept in D1 per student and month, in мөнгө (1/100 ₮). The rest of the
   price is MonPhy's margin. When the budget is reached Gemini is **not** called, and the student sees
   "Your AI Bagsh limit for this month is used up. It resets next month." Budgets reset on the 1st of each
   month (Ulaanbaatar time). The Plans screen shows "AI use this month: N%".

3. **Own key stays as an option** (Settings → "Which AI answers"). Then nothing goes through MonPhy and
   MonPhy sets no limits, as in 0001/0002.
4. **Two models by plan** (owner's choice, 2026-12-05): the newest Flash (`gemini-3.8-flash`)
   understands Mongolian physics better but costs about 5× more.
   - Free plan: the standard model `gemini-3.5-flash-lite`.
   - Pro / Max: the newest Flash for their monthly share (150 / 500 questions), then the standard model.
     The student is still answered; only the model changes. Better answers are a reason to upgrade.
   - Animations (Pro / Max only): always the newest Flash.
   - **Backup (tested 2026-12-05):** `gemini-2.5-flash` is retired for new keys, so the standard model is
     `gemini-3.5-flash-lite` (same price, answers in 5–8 s). On a free key `gemini-3.8-flash` was often
     overloaded (HTTP 503) or took 80–100 s to start. If it fails or hasn't started after 20 s, the server
     answers with the standard model instead and gives the best-model share back.
   Both model names can be changed in the AWS template or `backend/.env` without new code.
5. **Payments later.** Until QPay is connected, a plan is given by hand with
   `npm run plan -- --user <id> --plan pro --aws` after the student pays.

## Why these limits (cost per action, Gemini prices from 1 January 2027)
| Action | Model | Estimated cost |
|---|---|---|
| Question, standard model | 3.5 Flash-Lite ($0.30 / $2.50 per 1M tokens) | ≈ $0.003 |
| Question with a photo, standard model | 3.5 Flash-Lite | ≈ $0.004 |
| Question, newest Flash | 3.x Flash ($1.50 / $7.50 per 1M tokens) | ≈ $0.015 |
| Animation | 3.x Flash | ≈ $0.05 |

| Plan | Price | Worst case (every question, every day) | Typical (a quarter of the limits) |
|---|---|---|---|
| Free | $0 | ≈ $0.90 | ≈ $0.25 |
| Pro | $5 | ≈ $6.00 (150 × $0.015 + 750 × $0.003 + 30 × $0.05) | ≈ $1.50 |
| Max | $15 | ≈ $18.20 (500 × $0.015 + 1 900 × $0.003 + 100 × $0.05) | ≈ $4.60 |

With the AI budget, a Pro student can never cost more than about **10 000₮** (≈ $2.90) and a Max student
about **20 000₮** (≈ $5.80) a month (the last answer can go over by a few tugrik, because its cost is known
only when it ends), so every plan keeps at least a third of its price as margin. The worst cases above
(≈ 20 700₮ and ≈ 62 800₮) are therefore cut off by the budget; the typical student (≈ 5 200₮ / 15 900₮)
stays under it. A typical student costs well under the price and never sees the limit. Without the monthly share, the newest Flash for every Pro/Max question would
cost up to $15 (Pro) and $41 (Max). If the logs show many heavy users, lower the share or the daily
limits (one number each in `backend/src/ai/plans.ts`).

These are estimates. The server logs the real token counts of every answer (never the text), so the
limits can be adjusted after the first month.

While MonPhy uses a **free** Gemini key, none of this costs money; only Google's free daily quota applies.

## How it is kept safe and affordable
| Risk | Protection |
|---|---|
| The key leaks | Stored in AWS SSM Parameter Store (encrypted SecureString), read only by the AI function. Never in the app, in `.env` files that are committed, or in logs |
| Someone uses our key as a free chatbot | The app can send only `chat`, `diagram` or `animation` with a grade, level, language and topic. The server builds the system prompt itself; unknown fields are refused |
| Going over the limit with many requests at once | Counting is one atomic DynamoDB update: "add 1 only if under the limit". Tested with 11 requests at the same moment → exactly 10 answered |
| Paying for failed answers | If Gemini fails before any text arrives, the question is given back |
| A sudden flood of free users | Budget guard: all free-plan questions together are capped per day. Default **20** while MonPhy uses a free Gemini key (Google's free daily quota); **3 000** (≈ $9/day at most) once the key has paid credit. When it is reached, students see "free questions for today are used up, come back tomorrow"; Pro/Max are not affected |
| Huge requests | Body ≤ 5 MB, ≤ 24 turns, ≤ 3 photos (older photos are not sent again), text limits, output token limits |
| Fake users | The Google ID token is verified on every request, like the rest of the API |

## Options considered
| Option | Why not chosen |
|---|---|
| Keep "own key only" | Too hard for most teenagers; the 18+ rule falls on each student |
| One plan, no limits | One heavy user could cost more than they pay |
| Pay per question (credits) | Harder to explain to students and parents than a monthly plan |
| The same strong model for everything | Free questions would cost ~5× more |

## Consequences
- ✅ Students start asking right after sign-in, with no setup.
- ✅ The Gemini terms are accepted by MonPhy (an adult business), not by each child.
- ✅ Costs are capped per student and per day.
- ❌ MonPhy now pays for AI and must earn it back with plans.
- ❌ Questions and photos now pass through MonPhy's server. They are **not stored**, only counted, and this
  is explained on the safety page.
- ❌ The AI needs the AWS backend; without it the app falls back to "connect your own key".
- ⏳ Needed before selling plans: QPay payments, e-barimt receipts, terms of use and a privacy policy,
  parent consent for under-18 payments.
