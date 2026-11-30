import { Link } from 'react-router-dom'
import type { Formula } from '../content/types'
import { useLocalized } from '../lib/useLocalized'
import { FavoriteButton } from './FavoriteButton'
import { Tex } from './Tex'

export function FormulaList({ items }: { items: Formula[] }) {
  const l = useLocalized()
  return (
    <ul className="flex flex-col gap-2">
      {items.map((f) => (
        <li
          key={f.id}
          className="flex items-center gap-1 rounded-2xl border border-line bg-white pr-1 transition hover:border-neutral-300"
        >
          <Link
            to={`/formulas/${f.topicId}/${f.id}`}
            className="min-w-0 flex-1 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="block font-semibold">{l(f.name)}</span>
            <span className="mt-1 block overflow-x-auto overflow-y-hidden text-lg text-ink/90">
              <Tex latex={f.latex} />
            </span>
          </Link>
          <FavoriteButton id={f.id} />
        </li>
      ))}
    </ul>
  )
}
