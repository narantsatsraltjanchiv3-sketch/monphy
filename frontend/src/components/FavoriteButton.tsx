import { useTranslation } from 'react-i18next'
import { useFavorites } from '../lib/favorites'

export function FavoriteButton({ id, size = 'md' }: { id: string; size?: 'md' | 'lg' }) {
  const { t } = useTranslation()
  const { isFavorite, toggle } = useFavorites()
  const on = isFavorite(id)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
      aria-pressed={on}
      aria-label={t(on ? 'formulas.removeFavorite' : 'formulas.addFavorite')}
      title={t(on ? 'formulas.removeFavorite' : 'formulas.addFavorite')}
      className={`flex shrink-0 items-center justify-center rounded-full transition focus-visible:outline-2 focus-visible:outline-accent ${
        size === 'lg' ? 'h-12 w-12 text-2xl' : 'h-11 w-11 text-xl'
      } ${on ? 'text-accent' : 'text-neutral-400 hover:text-ink'} hover:bg-card`}
    >
      <span aria-hidden>{on ? '★' : '☆'}</span>
    </button>
  )
}
