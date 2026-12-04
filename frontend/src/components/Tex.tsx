import katex from 'katex'
import { Fragment, useMemo, type ReactNode } from 'react'

/** Renders LaTeX with KaTeX. Bad LaTeX shows as red text instead of crashing. */
export function Tex({
  latex,
  display = false,
  className = '',
}: {
  latex: string
  display?: boolean
  className?: string
}) {
  const html = useMemo(
    () =>
      katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        output: 'htmlAndMathml',
      }),
    [latex, display],
  )
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Text with inline math between $…$, e.g. "Use $v = s/t$ for speed."
 * A Mongolian suffix right after the math (e.g. "$c$-ээс") stays on the same line as the math.
 */
export function MathText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g)
  const out: ReactNode[] = []
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]
    const isMath = part.startsWith('$') && part.endsWith('$') && part.length > 2
    if (!isMath) {
      if (part) out.push(<Fragment key={i}>{part}</Fragment>)
      continue
    }
    const next = parts[i + 1] ?? ''
    const suffix = /^-?[^\s$,.;:)]+/.exec(next)?.[0] ?? ''
    if (suffix) parts[i + 1] = next.slice(suffix.length)
    // Keep a Mongolian suffix glued to its math ("$c$-ээс"); otherwise let long math wrap after = or +
    out.push(
      suffix ? (
        <span key={i} className="whitespace-nowrap">
          <Tex latex={part.slice(1, -1)} />
          {suffix}
        </span>
      ) : (
        <Tex key={i} latex={part.slice(1, -1)} />
      ),
    )
  }
  return <>{out}</>
}
