# 0001. Each student uses their own Gemini API key

- **Status:** Accepted. The Gemini age rule still has to be confirmed (see Risks).
- **Date:** 2026-11-30

> **Update 2026-12-05:** MonPhy AI (our own paid key with a free daily limit) is now the default; see
> [0016](0016-monphy-ai-plans.md). Using your own key, as described here, remains an option.

## Context
MonPhy's AI Teacher needs a large language model. Running AI for every student on one paid account would
cost money for every question, and the cost grows with each new user. A free student project cannot
carry that. A Gemini *app* subscription (Google AI Pro / Ultra) cannot be used by other apps; only the
**Gemini API** can.

## Decision
Each student creates a free Gemini API key in Google AI Studio and pastes it into MonPhy once. All AI
requests go **directly from the student's device to Google** with that key.

## Options considered
| Option | Why not chosen |
|---|---|
| One MonPhy key on a server, paid by us | AI cost grows with every user; needs billing, abuse limits and a server that sees every chat |
| A free open-source model on our own server | Needs a GPU server (expensive), weaker Mongolian support |
| No AI at all | Loses the most useful feature: explaining problems step by step |

## Consequences
- ✅ AI costs MonPhy **nothing**, no matter how many students use it.
- ✅ Privacy: MonPhy never sees the student's chats.
- ✅ Each student has Google's own free-tier limits, so one heavy user cannot block others.
- ❌ Students must do a one-time setup (create and paste a key). The app shows step-by-step help.
- ❌ Free-tier limits and models are set by Google and can change; the app retries with other models when
  one is busy (HTTP 503) and shows clear error messages.

## Risks
Google's Gemini API terms (in the versions checked during planning) say users must be **18 or older**
and the API must not be used in apps aimed at under-18s. MonPhy's students are mostly under 18. Before a
public launch the current terms must be checked. If the rule still applies, options are: a parent or
teacher owns the key, or the school uses one paid key with its own limits. The app already shows a
parent note and a safety page (`/safety`) that explains this honestly. All non-AI features (posters,
formulas, tools, dictionary) work without a key.
