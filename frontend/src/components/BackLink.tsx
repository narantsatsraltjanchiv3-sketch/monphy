import { Link } from 'react-router-dom'
import { ChevronIcon } from './icons'

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-xl px-2 font-medium text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
    >
      <ChevronIcon className="rotate-180" width={20} height={20} />
      {label}
    </Link>
  )
}
