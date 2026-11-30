import { useTranslation } from 'react-i18next'
import type { Localized } from '../content/types'

/** Pick the text for the current language. */
export function useLocalized() {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  return (text: Localized) => text[lang]
}
