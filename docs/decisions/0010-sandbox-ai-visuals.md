# 0010. AI-generated diagrams and animations are sandboxed

- **Status:** Accepted
- **Date:** 2026-11-30

## Context
The AI Teacher can draw diagrams (SVG) and write small animations (HTML/JavaScript) to explain physics
laws. That is **code written by an AI**, which must be treated as untrusted: it could try to read the
student's key or send data somewhere.

## Decision
Several independent locks (details in `docs/visuals-security.md`):
- **Diagrams:** cleaned with DOMPurify (SVG profile), then shown **only as an `<img>`**, where browsers never
  run scripts or load external files.
- **Animations:** run in an `<iframe sandbox="allow-scripts">` **without** `allow-same-origin`, with a strict
  **Content-Security-Policy** (no network at all) placed first in the document. The page and the
  animation talk only through `postMessage`, and every message is checked.

## Evidence
A deliberately malicious animation was run in real Chrome. Reading the page, storage, the key, cookies,
opening windows, navigating, `fetch`, image beacons and WebSockets were **all blocked**, and **0 requests
reached the network**. Unit tests cover 18 SVG attack patterns.

## Consequences
- ✅ The AI can make interactive visuals safely.
- ❌ A buggy animation can still use a lot of CPU (for example an endless loop); reloading fixes it.
  Running animations from a separate domain would fully isolate them (possible later improvement).
