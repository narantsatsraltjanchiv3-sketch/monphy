# 0013. Offline mode and dark mode

- **Status:** Accepted
- **Date:** 2026-12-02

## Offline mode
**Context:** unreliable internet, and students study on buses or in the countryside.

**Decision:** the service worker caches the app, fonts and all built-in content when the app is first
opened. In **Settings → Offline mode**, a student can save **all posters** (about 4.4 MB) with one button;
posters they open are also cached automatically. A banner tells the student when they are offline.

**Evidence:** production build tested in Chrome with the internet turned off: home, formulas,
dictionary, calculator and all saved posters opened.

**Limit:** the AI Teacher always needs internet.

## Dark mode
**Context:** students study at night; the original plan was "calm and white".

**Decision:** keep white as the default, add **Auto / Light / Dark** in Settings. All colours come from
design tokens, so dark mode is one set of token values. Text contrast was checked (at least 4.5 : 1,
the WCAG AA level). Posters and AI diagrams keep a white background so they stay readable.
