import { useTranslation } from 'react-i18next'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { FormulaIcon, ImageIcon, TeacherIcon } from '../components/icons'

export function HomeScreen() {
  const { t } = useTranslation()
  const geminiConnected = false // Prompt 5 connects this

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{t('home.greeting')}</h1>
      <p className="mt-1 text-lg text-muted">{t('home.question')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card
          to="/images"
          icon={<ImageIcon />}
          title={t('home.images.title')}
          subtitle={t('home.images.subtitle')}
        />
        <Card
          to="/formulas"
          icon={<FormulaIcon />}
          title={t('home.formulas.title')}
          subtitle={t('home.formulas.subtitle')}
        />
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        <Button
          variant="primary"
          icon={<TeacherIcon />}
          disabled={!geminiConnected}
          aria-describedby="teacher-hint"
        >
          {t('home.teacher')}
        </Button>
        {!geminiConnected && (
          <p id="teacher-hint" className="text-sm text-muted">
            {t('home.teacherHint')}
          </p>
        )}
      </div>
    </div>
  )
}
