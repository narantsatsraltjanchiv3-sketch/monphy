import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import mn from './mn.json'

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { mn: { translation: mn }, en: { translation: en } },
    fallbackLng: 'mn',
    supportedLngs: ['mn', 'en'],
    interpolation: { escapeValue: false },
    detection: { order: ['localStorage'], caches: ['localStorage'] },
  })

export default i18n
