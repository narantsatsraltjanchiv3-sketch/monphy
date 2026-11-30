/**
 * Builds the HTML document an animation runs in. It is ALWAYS shown inside
 *   <iframe sandbox="allow-scripts" srcdoc=…>   (no allow-same-origin)
 * so the code runs in a unique "null" origin: it cannot read MonPhy's storage, cookies, the Gemini
 * key or the page. On top of that we:
 *   - put a Content-Security-Policy first in <head> that blocks every network request
 *     (fetch/XHR/WebSocket, external scripts, images, fonts, frames, forms),
 *   - strip tags that could navigate or load things (meta refresh, base, link, iframe, object, form…),
 *   - add a tiny bridge so the parent can Play/Pause/Reset and move sliders via postMessage.
 */
import { VisualError } from './errors'

export const MAX_ANIMATION_CHARS = 150_000

export const ANIMATION_CSP = [
  "default-src 'none'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  'img-src data: blob:',
  'font-src data:',
  'media-src data: blob:',
  "connect-src 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

/** Messages: iframe → parent use source 'monphy-anim'; parent → iframe use source 'monphy-host'. */
const bridge = (lang: 'mn' | 'en') => `(function(){
  var P = window.parent;
  window.MONPHY_LANG = ${JSON.stringify(lang)};
  function post(m){ try { m.source = 'monphy-anim'; P.postMessage(m, '*'); } catch (e) {} }
  window.addEventListener('error', function(e){ post({ type: 'error', message: String((e && e.message) || 'error').slice(0, 200) }); });
  window.alert = window.confirm = window.prompt = function(){};
  window.open = function(){ return null; };
  window.addEventListener('message', function(e){
    if (e.source !== P) return;
    var d = e.data || {}, M = window.MONPHY;
    if (d.source !== 'monphy-host' || !M) return;
    try {
      if (d.cmd === 'play' && M.play) M.play();
      else if (d.cmd === 'pause' && M.pause) M.pause();
      else if (d.cmd === 'reset' && M.reset) M.reset();
      else if (d.cmd === 'set' && M.set) M.set(String(d.name), Number(d.value));
    } catch (err) { post({ type: 'error', message: String(err).slice(0, 200) }); }
  });
  window.addEventListener('load', function(){
    setTimeout(function(){
      var M = window.MONPHY, L = window.MONPHY_LANG, params = [];
      if (M && Array.isArray(M.params)) params = M.params.slice(0, 6).map(function(p){
        return { name: String(p.name), label: String(p['label_' + L] || p.label || p.name), min: Number(p.min), max: Number(p.max),
                 step: Number(p.step) || 0, value: Number(p.value), unit: p.unit ? String(p.unit) : '' };
      });
      post({ type: 'ready', controls: !!M, params: params });
    }, 60);
  });
})();`

const REMOVE =
  'meta[http-equiv], base, link, iframe, frame, frameset, object, embed, form, portal, applet, noscript, script[src]'

/** Turn Gemini's HTML (or bare SVG) into the safe, self-contained document for the sandboxed iframe. */
export function buildAnimationDoc(content: string, lang: 'mn' | 'en'): string {
  if (content.length > MAX_ANIMATION_CHARS) throw new VisualError('too-big')
  const html = /^\s*<svg[\s>]/i.test(content) ? `<body>${content}</body>` : content
  const doc = new DOMParser().parseFromString(html, 'text/html')

  doc.querySelectorAll(REMOVE).forEach((el) => el.remove())
  doc.querySelectorAll('[src]').forEach((el) => {
    if (!/^\s*(data:|blob:)/i.test(el.getAttribute('src') ?? '')) el.removeAttribute('src')
  })
  doc.querySelectorAll('a[href], area[href]').forEach((el) => el.removeAttribute('href'))
  doc.querySelectorAll('[srcset], [ping], [action], [formaction]').forEach((el) => {
    for (const a of ['srcset', 'ping', 'action', 'formaction']) el.removeAttribute(a)
  })
  doc.querySelectorAll('style').forEach((s) => {
    s.textContent = (s.textContent ?? '').replace(/@import[^;]*;?/gi, '')
  })

  const head = doc.head
  const first = head.firstChild
  const add = (el: Element) => head.insertBefore(el, first)
  const meta = (attrs: Record<string, string>) => {
    const m = doc.createElement('meta')
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v)
    return m
  }
  // Order matters: charset, then CSP before anything else can load
  add(meta({ charset: 'utf-8' }))
  add(meta({ 'http-equiv': 'Content-Security-Policy', content: ANIMATION_CSP }))
  add(meta({ name: 'viewport', content: 'width=device-width, initial-scale=1' }))
  const style = doc.createElement('style')
  style.textContent =
    'html,body{margin:0;height:100%;overflow:hidden;background:#fff;font-family:system-ui,sans-serif}'
  add(style)
  const script = doc.createElement('script')
  script.textContent = bridge(lang)
  add(script)

  return `<!doctype html>\n${doc.documentElement.outerHTML}`
}
