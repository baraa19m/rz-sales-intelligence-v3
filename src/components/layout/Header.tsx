import { Menu } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../config/navigation'
import { IconButton } from '../common/IconButton'
import { ProfileMenu } from './ProfileMenu'
import { LanguageSwitcher, ThemeSwitcher } from './Switchers'

export function Header({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const current = NAV_ITEMS.find((n) => pathname === n.path || pathname.startsWith(`${n.path}/`))
  const title = current ? t(current.labelKey) : t('appName')

  return (
    <header className="sticky top-0 z-20 flex h-topbar items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">
      <IconButton label={t('actions.openMenu')} onClick={onOpenDrawer} className="sm:hidden">
        <Menu size={20} />
      </IconButton>
      <p className="hidden truncate text-section text-fg sm:block">{title}</p>
      <div className="ms-auto flex items-center gap-1 sm:gap-2">
        <LanguageSwitcher />
        <ThemeSwitcher />
        <ProfileMenu />
      </div>
    </header>
  )
}
