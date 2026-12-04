# 0005. React + TypeScript + Vite + Tailwind

- **Status:** Accepted
- **Date:** 2026-11-30

## Decision
| Tool | Reason |
|---|---|
| **React 19** | Most widely used UI library; large ecosystem (router, i18n, markdown, testing) |
| **TypeScript (strict)** | Catches mistakes before the app runs; data shapes (formulas, posters) are checked by the compiler |
| **Vite** | Very fast development server and builds; PWA plugin |
| **Tailwind CSS 4** | Design tokens (colours, sizes) in one place; made dark mode a token change instead of a rewrite |
| **Vitest + Testing Library** | Tests the app the way a student uses it (by visible text and buttons) |
| **oxlint + Prettier** | Fast linting and one consistent code style |

## Options considered
Vue or Svelte would also work. React was chosen for its ecosystem and because the libraries needed
(react-i18next, react-markdown, KaTeX integration) are mature.

## Consequences
- ✅ Strong typing made large content changes safe (e.g. replacing the whole formula library).
- ❌ React apps ship more JavaScript than some alternatives; mitigated by caching (PWA).
