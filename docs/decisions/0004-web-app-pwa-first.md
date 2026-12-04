# 0004. Build a web app (PWA) first, wrap for mobile later

- **Status:** Accepted
- **Date:** 2026-11-30

## Context
Students use phones (Android and iPhone) and school computers. Building two native apps plus a website
would triple the work for one developer.

## Decision
Build **one mobile-first web app** that can be **installed** like an app (Progressive Web App: manifest,
service worker, offline cache). Later, the same code can be wrapped with **Capacitor** for the Play Store
and App Store (planned in Prompt 12).

## Options considered
| Option | Why not chosen |
|---|---|
| Native Android (Kotlin) + iOS (Swift) | Two code bases, much more work, app-store review for every update |
| React Native / Flutter | Still separate from the website; KaTeX and sandboxed iframes are web technologies |

## Consequences
- ✅ One code base for phone, tablet and computer.
- ✅ Updates reach students immediately, without app-store review.
- ✅ Works offline after the first visit.
- ❌ Some native features (secure keychain, native Google sign-in) come only after the Capacitor step.
