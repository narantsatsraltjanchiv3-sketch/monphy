/**
 * Clean an AI-generated SVG so it is safe to show.
 *
 * Layer 1 (here): DOMPurify with the SVG profile removes <script>, <foreignObject>, event handlers
 * (on*), javascript:/data: URLs, external links/images, and SMIL tricks that could set them.
 * Layer 2 (SvgView): the result is shown through <img src="data:image/svg+xml…">. Browsers never run
 * scripts or load external resources inside an <img>, so even a missed trick could not do anything.
 */
import DOMPurify from 'dompurify'
import { VisualError } from './errors'

export const MAX_SVG_CHARS = 200_000

const purifier = DOMPurify(window)

const DANGEROUS_URL = /^\s*(javascript|vbscript|data\s*:\s*text\/html)/i
const EXTERNAL_URL = /url\(\s*['"]?\s*(?!#)/i // url(...) that is not a local #reference

purifier.addHook('uponSanitizeAttribute', (_node, data) => {
  const name = data.attrName.toLowerCase()
  const value = data.attrValue ?? ''
  if (name.startsWith('on')) data.keepAttr = false
  else if (
    (name === 'href' || name === 'xlink:href' || name === 'src') &&
    !value.trim().startsWith('#')
  )
    data.keepAttr = false
  else if (DANGEROUS_URL.test(value)) data.keepAttr = false
  else if (name === 'style' && (EXTERNAL_URL.test(value) || /@import|expression\s*\(/i.test(value)))
    data.keepAttr = false
  else if (
    (name === 'attributename' || name === 'values' || name === 'to' || name === 'from') &&
    /^\s*(on|href|xlink:href)/i.test(value)
  )
    data.keepAttr = false
  else if (
    EXTERNAL_URL.test(value) &&
    /^(fill|stroke|filter|clip-path|mask|marker-(start|mid|end))$/.test(name)
  )
    data.keepAttr = false
})

purifier.addHook('uponSanitizeElement', (node, data) => {
  if (
    data.tagName === 'style' &&
    node.textContent &&
    (/@import/i.test(node.textContent) || EXTERNAL_URL.test(node.textContent))
  ) {
    node.textContent = node.textContent
      .replace(/@import[^;]*;?/gi, '')
      .replace(/url\(\s*['"]?\s*(?!#)[^)]*\)/gi, 'none')
  }
})

const FORBID_TAGS = [
  'script',
  'foreignObject',
  'foreignobject',
  'image',
  'iframe',
  'a',
  'animate',
  'set',
  'animateMotion',
  'animateTransform',
  'discard',
  'audio',
  'video',
  'canvas',
  'object',
  'embed',
]

export function sanitizeSvg(raw: string): string {
  if (raw.length > MAX_SVG_CHARS) throw new VisualError('too-big')
  const clean = purifier.sanitize(raw, {
    USE_PROFILES: { svg: true, svgFilters: true },
    FORBID_TAGS,
    RETURN_TRUSTED_TYPE: false,
  }) as string

  const doc = new DOMParser().parseFromString(clean, 'image/svg+xml')
  const svg = doc.documentElement
  if (
    !svg ||
    svg.nodeName.toLowerCase() !== 'svg' ||
    doc.getElementsByTagName('parsererror').length
  )
    throw new VisualError('invalid')
  if (!svg.querySelector('*')) throw new VisualError('invalid') // empty after cleaning

  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  // <img> needs an intrinsic size: fall back to the viewBox, or a default
  const vb = (svg.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number)
  if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 800 500')
  if (!svg.getAttribute('width') || /%/.test(svg.getAttribute('width')!))
    svg.setAttribute('width', String(vb.length === 4 && vb[2] > 0 ? vb[2] : 800))
  if (!svg.getAttribute('height') || /%/.test(svg.getAttribute('height')!))
    svg.setAttribute('height', String(vb.length === 4 && vb[3] > 0 ? vb[3] : 500))

  return new XMLSerializer().serializeToString(svg)
}

export const svgDataUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
