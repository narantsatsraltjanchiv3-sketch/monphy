import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BackLink } from '../../components/BackLink'
import { SearchBox } from '../../components/SearchBox'
import { Tex } from '../../components/Tex'
import { type DictTopic, TERMS } from '../../content/dictionary'
import { searchTerms } from '../../tools/dictionarySearch'

const TOPICS: DictTopic[] = [
  'general',
  'mechanics',
  'thermo',
  'electricity',
  'magnetism',
  'waves',
  'optics',
  'modern',
  'astro',
]

export function DictionaryScreen() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const other = lang === 'en' ? 'mn' : 'en'
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<DictTopic | 'all'>('all')

  const results = useMemo(() => {
    const list = searchTerms(query, topic)
    // Without a search, sort A→Я / A→Z in the student's language
    return query.trim()
      ? list
      : [...list].sort((a, b) => a[lang].localeCompare(b[lang], lang === 'mn' ? 'mn' : 'en'))
  }, [query, topic, lang])

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/tools" label={t('tools.title')} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('tools.dictionary.title')}</h1>
        <p className="mt-1 text-muted">{t('tools.dictionary.count', { count: TERMS.length })}</p>
      </div>
      <SearchBox
        value={query}
        onChange={setQuery}
        label={t('tools.dictionary.search')}
        placeholder={t('tools.dictionary.placeholder')}
      />

      <div
        role="group"
        aria-label={t('tools.dictionary.topics')}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
      >
        {(['all', ...TOPICS] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={topic === k}
            onClick={() => setTopic(k)}
            className={`min-h-9 shrink-0 rounded-full border px-3 text-sm font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-accent ${
              topic === k
                ? 'border-ink bg-ink text-surface'
                : 'border-line bg-surface text-ink hover:border-neutral-400'
            }`}
          >
            {t(`tools.dictionary.topic.${k}`)}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {t('tools.dictionary.count', { count: results.length })}
      </p>

      {results.length ? (
        <ul className="flex flex-col gap-3">
          {results.map((x) => (
            <li key={x.id} className="rounded-3xl border border-line bg-surface p-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 lang={lang} className="text-lg font-semibold">
                  {x[lang]}
                </h2>
                <span lang={other} className="font-medium text-accent">
                  {x[other]}
                </span>
                {x.symbol && (
                  <span className="ml-auto text-muted">
                    <Tex latex={x.symbol} />
                  </span>
                )}
              </div>
              <p lang={lang} className="mt-2">
                {x.def[lang]}
              </p>
              <p lang={other} className="mt-1 text-sm text-muted">
                {x.def[other]}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl bg-card p-6 text-center text-muted">
          {t('tools.dictionary.noResults')}
        </p>
      )}
    </div>
  )
}
