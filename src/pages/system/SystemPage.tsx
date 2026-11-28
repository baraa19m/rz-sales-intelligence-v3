import { Ban, Clock, SearchX, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useRole } from '../../contexts/RoleContext'
import { HOME_PAGE } from '../../config/permissions'
import { pagePath } from '../../config/navigation'
import { LanguageSwitcher, ThemeSwitcher } from '../../components/layout/Switchers'

type Kind = 'forbidden' | 'notFound' | 'expired'
const ICONS: Record<Kind, LucideIcon> = { forbidden: Ban, notFound: SearchX, expired: Clock }
const LINK_CLASS =
  'inline-flex h-10 items-center justify-center rounded-control bg-primary px-4 text-body font-bold text-primary-fg hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

/** 403, 404 and Session Expired share one layout: icon, title, one line, one primary button. */
export function SystemPage({ kind }: { kind: Kind }) {
  const { t } = useTranslation('system')
  const { role } = useRole()
  const Icon = ICONS[kind]
  const expired = kind === 'expired'
  return (
    <div className={expired ? 'flex min-h-screen flex-col bg-bg' : 'flex min-h-[60vh] flex-col'}>
      {expired && (
        <div className="flex justify-end gap-1 p-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      )}
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md rounded-card border border-line bg-surface p-8 text-center">
          <Icon size={32} aria-hidden className="mx-auto mb-4 text-fg-red" />
          <h1 className="text-section text-fg">{t(`${kind}.title`)}</h1>
          <p className="mb-6 mt-2 text-body text-fg-secondary">{t(`${kind}.text`)}</p>
          <Link to={expired ? '/login' : role ? pagePath(HOME_PAGE[role]) : '/login'} className={LINK_CLASS}>
            {expired ? t('signIn') : t('goHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}
