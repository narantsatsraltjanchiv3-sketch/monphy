import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronIcon } from './icons'

type CardProps = {
  to: string
  icon: ReactNode
  title: string
  subtitle?: string
}

/** Large tappable card that links to a section. */
export function Card({ to, icon, title, subtitle }: CardProps) {
  return (
    <Link
      to={to}
      className="group flex min-h-36 flex-col justify-between rounded-3xl border border-line bg-card p-5 transition hover:border-neutral-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-accent shadow-[0_0_0_1px_var(--color-line)]">
        {icon}
      </span>
      <span className="mt-6 flex items-end justify-between gap-3">
        <span>
          <span className="block text-xl leading-tight font-semibold">{title}</span>
          {subtitle && <span className="mt-1 block text-muted">{subtitle}</span>}
        </span>
        <ChevronIcon className="shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-accent" />
      </span>
    </Link>
  )
}
