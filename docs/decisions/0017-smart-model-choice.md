# 0017. Smart model choice: easy questions use the cheaper model

- **Status:** Accepted. Changes how the Pro/Max "newest Flash share" in [0016](0016-monphy-ai-plans.md) is used.
- **Date:** 2026-12-06

## Context
On Pro and Max, the first 150/500 questions a month went to Gemini 3.8 Flash, whatever the question.
Many questions are simple ("what is force?", "convert 72 km/h"). The standard model answers those just as
well for about 70% less, and spending the best-model share on them leaves less for hard problems.

## Decision
A small logistic-regression model on the server predicts whether a chat question is **hard**
(details: [ml-router.md](../ml-router.md)). Hard problems use Gemini 3.8 Flash and count toward the share;
easy questions use the standard model and don't count. Photos are always treated as hard; in a
conversation, the hardest of the last 3 student messages decides. Animations always use the best model, as
before. `AI_SMART_ROUTING=off` turns it off.

The threshold is set so at least 95% of hard problems reach the best model. Sending a hard problem to the
cheaper model hurts the student, while an easy one on the best model only costs money.

## Consequences
- Cheaper for MonPhy, and Pro/Max students get Gemini 3.8 for more hard problems.
- Labels follow the author's rules in `backend/ml/router/LABELING.md` (version 2, 2026-12-06): 1–3 calculation
  steps easy, 4+ hard, A/B/C/D tests always hard (a fixed rule, not the model).
- In testing no hard problem went to the standard model, but about 2 in 3 easy 1–3 step problems still go to
  the best model (safe side: costs money, not quality).
- The model must be retrained when the labelled data grows (`npm run train:router`). A test fails if its
  accuracy drops below 78% or hard-problem recall below 95%.
