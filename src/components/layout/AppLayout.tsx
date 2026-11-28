import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

/** Same shell on every page except Login: sidebar, top bar and a centered content area. */
export function AppLayout() {
  const { t } = useTranslation()
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  return (
    <div className="min-h-screen bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:rounded-control focus:bg-surface focus:px-3 focus:py-2 focus:text-body focus:text-link"
      >
        {t('actions.skipToContent')}
      </a>
      <Sidebar
        collapsed={collapsed}
        drawerOpen={drawerOpen}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />
      <div className={`sm:ps-sidebar-collapsed ${collapsed ? '' : 'lg:ps-sidebar'}`}>
        <Header onOpenDrawer={() => setDrawerOpen(true)} />
        <main id="main" className="mx-auto w-full max-w-content p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
