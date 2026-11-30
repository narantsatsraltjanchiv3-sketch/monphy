import { useTranslation } from 'react-i18next'
import { BackLink } from '../../components/BackLink'
import { FormulaList } from '../../components/FormulaList'
import { getFormulasByIds } from '../../content/formulaRepo'
import { useFavorites } from '../../lib/favorites'
import { useAsync } from '../../lib/useAsync'

export function FavoritesScreen() {
  const { t } = useTranslation()
  const { ids } = useFavorites()
  const list = useAsync(`fav:${ids.join(',')}`, () => getFormulasByIds(ids))

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/formulas" label={t('formulas.title')} />
      <h1 className="text-3xl font-bold tracking-tight">{t('formulas.favorites')}</h1>
      {list.data?.length ? (
        <FormulaList items={list.data} />
      ) : (
        !list.loading && (
          <p className="rounded-2xl bg-card p-6 text-center text-muted">
            {t('formulas.favoritesEmpty')}
          </p>
        )
      )}
    </div>
  )
}
