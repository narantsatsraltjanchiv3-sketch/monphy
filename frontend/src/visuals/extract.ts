import { VisualError } from './errors'

const fence = (langs: string) =>
  new RegExp('```(?:' + langs + ')?[ \\t]*\\r?\\n([\\s\\S]*?)```', 'i')

/** Pull an SVG out of a Gemini answer (```svg fence, or a bare <svg>…</svg>). */
export function extractSvg(text: string): string {
  const fenced = fence('svg|xml|html').exec(text)?.[1]
  const source = fenced ?? text
  const start = source.search(/<svg[\s>]/i)
  const end = source.toLowerCase().lastIndexOf('</svg>')
  if (start === -1 || end === -1 || end < start) throw new VisualError('no-svg')
  return source.slice(start, end + 6)
}

/** Pull an HTML document (or a bare SVG animation) out of a Gemini answer. */
export function extractHtml(text: string): string {
  const fenced = fence('html|svg').exec(text)?.[1]
  const source = (fenced ?? text).trim()
  if (/<(!doctype|html|body|canvas|script|svg)[\s>]/i.test(source)) return source
  throw new VisualError('no-html')
}
