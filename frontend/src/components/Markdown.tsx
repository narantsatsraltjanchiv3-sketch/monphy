import type { ReactNode } from 'react'
import ReactMarkdown, { type Components, type Options } from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'

/** Step labels the AI Teacher writes in bold ("**Өгөгдсөн:**"). They are shown in red. */
const STEP_LABEL =
  /^(Өгөгдсөн|Олох|Томьёо|Томъёо|Бодолт|Хариу|Given|Find|Formula|Calculation|Solution|Answer)(\s*:)?/i

function Strong({ children }: { children?: ReactNode }) {
  const parts = Array.isArray(children) ? children : [children]
  const first = parts[0]
  if (typeof first === 'string') {
    const m = STEP_LABEL.exec(first)
    // a whole label ("**Хариу**") or a label with a colon ("**Хариу:** C) 12,5%")
    if (m && (m[2] || (parts.length === 1 && first.trim() === m[1]))) {
      return (
        <strong>
          <span className="text-accent">{m[0]}</span>
          {first.slice(m[0].length)}
          {parts.slice(1)}
        </strong>
      )
    }
  }
  return <strong>{children}</strong>
}

/** A paragraph or list item that starts with a plain "Хариу: …" (the AI forgot the bold). */
function withLabel(children: ReactNode): ReactNode {
  const parts = Array.isArray(children) ? children : [children]
  const first = parts[0]
  if (typeof first !== 'string') return children
  const m = STEP_LABEL.exec(first)
  if (!m || !m[2]) return children
  return [
    <strong key="label" className="text-accent">
      {m[0]}
    </strong>,
    first.slice(m[0].length),
    ...parts.slice(1),
  ]
}

/**
 * Renders AI answers: Markdown + LaTeX math ($…$, $$…$$).
 * Raw HTML in the answer is NOT rendered (react-markdown default), so the AI can't inject markup.
 */
/** Defined once (not inside render) so streaming text updates don't rebuild every paragraph. */
const COMPONENTS: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow">
      {children}
    </a>
  ),
  img: () => null, // never load images from AI text
  strong: ({ children }) => <Strong>{children}</Strong>,
  p: ({ children }) => <p>{withLabel(children)}</p>,
  li: ({ children }) => <li>{withLabel(children)}</li>,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
}
const REMARK = [remarkGfm, remarkMath]
const REHYPE: Options['rehypePlugins'] = [[rehypeKatex, { throwOnError: false, strict: 'ignore' }]]

export function Markdown({ text }: { text: string }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={REMARK} rehypePlugins={REHYPE} components={COMPONENTS}>
        {text}
      </ReactMarkdown>
    </div>
  )
}
