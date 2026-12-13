import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { DailyCard } from '../components/DailyCard'
import { CareerIcon, FormulaIcon, ImageIcon, TeacherIcon, ToolsIcon } from '../components/icons'
import { useGemini } from '../gemini/useGemini'

export function HomeScreen() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { status } = useGemini()
  const geminiConnected = status === 'connected'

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
        <Card
          to="/tools"
          icon={<ToolsIcon />}
          title={t('home.tools.title')}
          subtitle={t('home.tools.subtitle')}
        />
        <Card
          to="/careers"
          icon={<CareerIcon />}
          title={t('home.careers.title')}
          subtitle={t('home.careers.subtitle')}
        />
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        <Button
          variant="primary"
          icon={<TeacherIcon />}
          disabled={!geminiConnected}
          aria-describedby={geminiConnected ? undefined : 'teacher-hint'}
          onClick={() => navigate('/teacher')}
        >
          {t('home.teacher')}
        </Button>
        {status === 'disconnected' && (
          <Link
            id="teacher-hint"
            to="/connect-gemini"
            className="rounded text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
          >
            {t('home.teacherHint')}
          </Link>
        )}
      </div>

      <div className="mt-8">
        <DailyCard />
      </div>
    </div>
  )
}
