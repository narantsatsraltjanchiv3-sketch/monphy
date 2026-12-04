# 0015. Testing strategy

- **Status:** Accepted
- **Date:** 2026-11-30

## Decision
| Level | Tool | What it checks |
|---|---|---|
| Unit tests | Vitest | Calculator parser, unit conversion, key encryption, Gemini client, SVG sanitiser, validation |
| Screen tests | Testing Library | Screens used like a student uses them: find text and buttons, click, check the result, in Mongolian |
| Content tests | Vitest + KaTeX | Every formula renders in both languages; every dictionary term, tip and poster has both languages |
| Backend tests | Vitest | Handlers, token checks, input validation (36 tests) |
| Real-browser checks | Playwright + Chrome | Layout at phone width, light and dark mode, offline mode, the sandbox attack test |
| Static checks | TypeScript strict, oxlint, Prettier | Type errors, common bugs, consistent style |

Every step of the build plan ended with all tests passing and a real-browser check.

## Result (2026-12-03)
**749 frontend tests** and **36 backend tests** pass; lint, types and formatting are clean.

## Planned
Postman/Newman API tests (Prompt 11) and automatic runs on every push with GitHub Actions (Prompt 12).
