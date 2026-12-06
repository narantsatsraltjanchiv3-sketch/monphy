# How to label a question: easy or hard

These rules decide which AI answers a Pro/Max student. **Hard → Gemini 3.8 Flash. Easy → Flash-Lite.**
They were set by the MonPhy author on 2026-12-06. Every example question in `ml/router/` follows them.

| # | Rule | Label | Examples |
|---|---|---|---|
| 1 | Just asking: a definition, unit, law, formula, fact | **easy** | Хүч гэж юу вэ? · Даралтын нэгж юу вэ? · Ньютоны 2-р хууль |
| 1b | A short "why / explain" question about **one idea** | **easy** | Яагаад мөс усанд хөвдөг вэ? · Яагаад тэнгэр цэнхэр харагддаг вэ? |
| 2 | Given data → find, solved in **1 to 3 calculation steps** | **easy** | m = 2 кг, F = 6 Н, a = ? (1 step) · Машин 20 м/с-ээс 4 с-д зогссон, хурдатгал ба зам? (2 steps) |
| 3 | Given data → find, needs **4 or more calculation steps** | **hard** | Налуу дээрх биеийн хурдатгал үрэлттэй (N, F_үрэлт, F_нийт, a = 4 steps) · projectile: max height + time + range + impact speed |
| 4 | **Test question with choices** A/B/C/D or А/Б/В/Г (а, б, в, г) | **hard**, always, even if simple | Хүчний нэгж аль нь вэ? А) Н Б) Ж В) Вт Г) Па |
| 5 | A hard, complicated question: derive or prove a formula, olympiad problem, explain using 2+ laws together, a graph or circuit to analyse | **hard** | Дүүжингийн үеийн томьёог гарга · Кирхгофын дүрмээр гүйдлийг ол |

Also always **hard** (rules in the code, not only the model): a **photo** of a problem, and a follow-up message
right after a hard problem (the hardest of the last 3 student messages decides).

## Counting calculation steps

- One step = one formula used to get one new number (F = ma, then a = …; v = v₀ + at; …).
- **Not** a step: unit conversion (км/ц → м/с, г → кг), reading a value from the question, rounding.
- Several unknowns asked → count every formula needed for all of them.
- Unsure between 3 and 4 → count again slowly; still unsure → **hard** (a wrong "easy" hurts the student
  more than a wrong "hard" costs MonPhy).

## File format

One JSON object per line:

```json
{"text":"…","label":"easy","why":"steps:2","topic":"kinematics","grade":9,"split":"train"}
```

- `why`: `concept` (rule 1), `why` (rule 1b), `steps:N` (rules 2–3, N = number of steps), `mc` (rule 4),
  `complex` (rule 5), `followup` (a short "thanks / explain again" message).
- `label` must agree with `why`: `steps:1`–`steps:3`, `concept`, `why`, `followup` → easy; `steps:4`+, `mc`,
  `complex` → hard. `npm run train:router` refuses a file where they disagree.
- `split`: `test` for about 1 in 5 questions (never used for training), else `train`.

## Adding real questions (ЭЕШ tests, textbooks, real students)

Put them in `ml/router/data/real.jsonl` in the same format, or send photos/text to the developer to type
in. Real questions are the most valuable data: they show how students really write.
