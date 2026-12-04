import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { FormulaList } from '../../components/FormulaList'
import { SearchBox } from '../../components/SearchBox'
import { getFormulas, getFormulaTopic, searchFormulas } from '../../content/formulaRepo'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

export function FormulaTopicScreen() {
  const { t } = useTranslation()
  const l = useLocalized()
  const { topicId = '' } = useParams()
  const [query, setQuery] = useState('')
  const topic = useAsync(`ftopic:${topicId}`, () => getFormulaTopic(topicId))
  const list = useAsync(`flist:${topicId}:${query}`, () =>
    query.trim() ? searchFormulas(query, topicId) : getFormulas(topicId),
  )

  if (!topic.loading && !topic.data) return <Navigate to="/formulas" replace />

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/formulas" label={t('formulas.title')} />
      <h1 className="text-3xl font-bold tracking-tight">{topic.data ? l(topic.data.name) : ''}</h1>
      {topic.data?.description && <p className="-mt-2 text-muted">{l(topic.data.description)}</p>}
      <SearchBox
        value={query}
        onChange={setQuery}
        label={t('formulas.searchLabel')}
        placeholder={t('formulas.searchPlaceholder')}
      />
      {list.data?.length ? (
        <FormulaList items={list.data} />
      ) : (
        !list.loading && (
          <p className="rounded-2xl bg-card p-6 text-center text-muted">
            {t('formulas.noResults')}
          </p>
        )
      )}
    </div>
  )
}
