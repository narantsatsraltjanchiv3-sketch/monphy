import { useTranslation } from 'react-i18next'
import logoUrl from '../assets/logo.svg'

export function Logo({ size = 40, className = '' }: { size?: number; className?: string }) {
  const { t } = useTranslation()
  return (
    <img src={logoUrl} width={size} height={size} alt={t('app.logoAlt')} className={className} />
  )
}
