import { ChevronRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { NAV_ITEMS } from '../../config/navigation'
import { usePermission } from '../../hooks/usePermission'
import { Logo } from '../common/Logo'

type Props = { collapsed: boolean; drawerOpen: boolean; onToggleCollapsed: () => void; onCloseDrawer: () => void }

export function Sidebar({ collapsed, drawerOpen, onToggleCollapsed, onCloseDrawer }: Props) {
  const { t } = useTranslation()
  const { canAccess } = usePermission()
  // Labels: always on the mobile drawer; hidden on tablet; on laptop+ hidden only when collapsed.
  const label = collapsed ? 'sm:hidden' : 'sm:hidden lg:inline'

  return (
    <>
      {drawerOpen && <div className="fixed inset-0 z-30 bg-scrim sm:hidden" onClick={onCloseDrawer} aria-hidden />}
      <aside
        className={`fixed inset-y-0 start-0 z-40 flex w-sidebar flex-col bg-brand-navy transition-transform duration-slow ease-in-out sm:w-sidebar-collapsed sm:translate-x-0 sm:rtl:translate-x-0 ${collapsed ? '' : 'lg:w-sidebar'} ${drawerOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'}`}
      >
        <div className="flex h-topbar items-center px-4">
          <span className="rounded-card bg-white p-1">
            <Logo height={24} />
          </span>
        </div>
        <nav aria-label={t('nav:main')} className="flex-1 space-y-1 px-2 py-2">
          {NAV_ITEMS.filter((item) => canAccess(item.page)).map(({ path, labelKey, icon: Icon }) => (
            <NavLink
              key={path}
              title={t(labelKey)}
              to={path}
              onClick={onCloseDrawer}
              className={({ isActive }) =>
                `relative flex h-11 items-center gap-3 rounded-control px-3 text-body transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-white ${
                  isActive ? 'bg-brand-tint font-bold text-white' : 'text-sidebar-text hover:bg-sidebar-hover'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span aria-hidden className="absolute inset-y-0 start-0 w-[3px] bg-brand-red" />}
                  <Icon size={20} aria-hidden className="shrink-0" />
                  <span className={label}>{t(labelKey)}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? t('actions.expandMenu') : t('actions.collapseMenu')}
          className="mx-2 mb-3 hidden h-11 items-center justify-center rounded-control text-sidebar-text hover:bg-sidebar-hover focus-visible:ring-2 focus-visible:ring-white lg:flex"
        >
          <ChevronRight size={20} className={collapsed ? 'rtl:rotate-180' : 'rotate-180 rtl:rotate-0'} />
        </button>
      </aside>
    </>
  )
}
