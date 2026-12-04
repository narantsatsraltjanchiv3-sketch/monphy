import type { ComponentType, SVGProps } from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FormulaIcon, HomeIcon, ImageIcon, SettingsIcon, TeacherIcon } from './icons'

const ITEMS: { to: string; key: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { to: '/home', key: 'home', Icon: HomeIcon },
  { to: '/images', key: 'images', Icon: ImageIcon },
  { to: '/formulas', key: 'formulas', Icon: FormulaIcon },
  { to: '/teacher', key: 'teacher', Icon: TeacherIcon },
  { to: '/settings', key: 'settings', Icon: SettingsIcon },
]

export function BottomNav() {
  const { t } = useTranslation()
  return (
    <nav
      aria-label={t('nav.label')}
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto grid max-w-3xl grid-cols-5">
        {ITEMS.map(({ to, key, Icon }) => (
          <li key={key}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${isActive ? 'text-accent' : 'text-muted hover:text-ink'}`
              }
            >
              <Icon />
              <span className="max-w-full truncate px-1">{t(`nav.${key}`)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
