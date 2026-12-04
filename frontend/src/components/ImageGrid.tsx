import { Link } from 'react-router-dom'
import type { ImageItem } from '../content/types'
import { useLocalized } from '../lib/useLocalized'

/** Responsive, lazy-loaded image tiles. */
export function ImageGrid({
  items,
  linkFor,
}: {
  items: ImageItem[]
  linkFor: (item: ImageItem) => string
}) {
  const l = useLocalized()
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.id}>
          <Link
            to={linkFor(item)}
            className="group block overflow-hidden rounded-2xl border border-line bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <img
              src={item.src}
              srcSet={item.srcSet}
              sizes="(min-width: 640px) 240px, 50vw"
              width={item.width}
              height={item.height}
              alt=""
              loading={i < 4 ? 'eager' : 'lazy'}
              decoding="async"
              className={`aspect-[4/3] w-full bg-white transition group-hover:scale-[1.02] ${
                // Posters and other non-4:3 images are shown whole instead of cropped
                Math.abs(item.width / item.height - 4 / 3) > 0.15
                  ? 'object-contain p-1'
                  : 'object-cover'
              }`}
            />
            <span className="block p-3 text-sm leading-snug font-semibold">{l(item.title)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
