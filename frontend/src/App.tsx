import katex from 'katex'
import { useTranslation } from 'react-i18next'
import { Route, Routes } from 'react-router-dom'

function Placeholder() {
  const { t, i18n } = useTranslation()
  const formula = katex.renderToString('F = ma', { throwOnError: false })
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-semibold text-accent">{t('app.name')}</h1>
      <p className="text-lg">{t('app.tagline')}</p>
      <div className="text-2xl" dangerouslySetInnerHTML={{ __html: formula }} />
      <div className="flex gap-2">
        {(['mn', 'en'] as const).map((lng) => (
          <button
            key={lng}
            onClick={() => void i18n.changeLanguage(lng)}
            className={`rounded-full border px-4 py-2 ${i18n.resolvedLanguage === lng ? 'border-accent text-accent' : 'border-neutral-300'}`}
          >
            {t(`lang.${lng}`)}
          </button>
        ))}
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<Placeholder />} />
    </Routes>
  )
}
