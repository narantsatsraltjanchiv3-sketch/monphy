import { useTranslation } from 'react-i18next'
import { BackLink } from '../../components/BackLink'
import { Card } from '../../components/Card'
import { BookIcon, ConvertIcon, ToolsIcon } from '../../components/icons'

export function ToolsScreen() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/home" label={t('nav.home')} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('tools.title')}</h1>
        <p className="mt-1 text-muted">{t('tools.subtitle')}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card
          to="/tools/converter"
          icon={<ConvertIcon />}
          title={t('tools.converter.title')}
          subtitle={t('tools.converter.subtitle')}
        />
        <Card
          to="/tools/calculator"
          icon={<ToolsIcon />}
          title={t('tools.calculator.title')}
          subtitle={t('tools.calculator.subtitle')}
        />
        <Card
          to="/tools/dictionary"
          icon={<BookIcon />}
          title={t('tools.dictionary.title')}
          subtitle={t('tools.dictionary.subtitle')}
        />
      </div>
    </div>
  )
}
