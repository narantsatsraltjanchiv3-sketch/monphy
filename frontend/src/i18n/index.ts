import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import mn from './mn.json'

export const LANGUAGES = ['mn', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { mn: { translation: mn }, en: { translation: en } },
    fallbackLng: 'mn', // Mongolian is the default
    supportedLngs: [...LANGUAGES],
    interpolation: { escapeValue: false },
    // Only the student's saved choice counts; otherwise Mongolian
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'monphy.lang',
    },
  })

const syncHtmlLang = (lng: string) => document.documentElement.setAttribute('lang', lng)
syncHtmlLang(i18n.resolvedLanguage ?? 'mn')
i18n.on('languageChanged', syncHtmlLang)

export default i18n
