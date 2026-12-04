import { useId } from 'react'
import { useTranslation } from 'react-i18next'

type Props = { value: string; onChange: (v: string) => void; label: string; placeholder?: string }

export function SearchBox({ value, onChange, label, placeholder }: Props) {
  const { t } = useTranslation()
  const id = useId()
  return (
    <div role="search" className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        enterKeyHint="search"
        className="min-h-12 w-full rounded-2xl border border-line bg-surface pr-24 pl-11 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute top-1/2 right-2 min-h-9 -translate-y-1/2 rounded-xl px-3 text-sm font-medium text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t('images.clearSearch')}
        </button>
      )}
    </div>
  )
}
