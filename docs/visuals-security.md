# Law Visuals: how AI-generated code is kept safe

MonPhy shows diagrams and runs animations that **Gemini writes**. That is untrusted code, so it
goes through several independent locks. Do not remove any of them.

## Diagrams (SVG)
1. **DOMPurify** with the SVG profile (`frontend/src/visuals/sanitizeSvg.ts`) removes `<script>`,
   `<foreignObject>`, `<image>`, `<a>`, SMIL `<animate>/<set>`, every `on*` handler, `javascript:` and
   `data:text/html` URLs, external `href`, and CSS `url()`/`@import` that point outside the SVG.
2. The cleaned SVG is shown **only through `<img src="data:image/svg+xml…">`** (`SvgView.tsx`).
   Browsers never run scripts or load external resources inside an `<img>`, so even a trick the
   sanitizer missed cannot do anything. **Never render AI SVG inline (`dangerouslySetInnerHTML`).**

## Animations (HTML/JS)
1. `buildAnimationDoc` (`animationDoc.ts`) removes `meta refresh`, `base`, `link`, `iframe`, `object`,
   `embed`, `form`, external `src`, `href`, `ping`, and CSS `@import`, then puts a strict
   **Content-Security-Policy first in `<head>`**: `default-src 'none'`, `connect-src 'none'`,
   images/fonts only from `data:`/`blob:`, no frames, forms or workers.
2. It runs in `<iframe sandbox="allow-scripts" srcdoc=…>` with **no `allow-same-origin`** (and no
   popups, forms, modals or top navigation), `referrerpolicy="no-referrer"`, `allow=""`.
   The code lives in a unique opaque origin: it cannot read MonPhy's localStorage, IndexedDB,
   cookies, the Gemini key or the page.
3. The page and the animation talk **only via `postMessage`**. The parent accepts messages only when
   `event.source` is that iframe's window, and validates every slider value (`params.ts`).

Tested in real Chrome with a deliberately malicious animation: reading the parent page, reading
storage (including the key), cookies, `window.open`, `top.location`, `fetch`, an image beacon and a
WebSocket were all blocked, and **0 requests reached the network**. Unit tests cover 18 SVG attack
patterns (`sanitizeSvg.test.ts`), the document builder and the iframe attributes.

## Known limit
A sandboxed script can still use the CPU. A buggy AI animation with an infinite loop can slow down or
freeze the browser tab (Chrome does not always run sandboxed iframes in a separate process). It still
cannot read or send anything; reloading the page fixes it. A possible later improvement is running AI
animations from a separate domain so the browser always gives them their own process.
