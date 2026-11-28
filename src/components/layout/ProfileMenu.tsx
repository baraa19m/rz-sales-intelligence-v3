import { LogOut, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useRole } from '../../contexts/RoleContext'
import { IconButton } from '../common/IconButton'
import { ConfirmationDialog } from '../overlays/ConfirmationDialog'

export function ProfileMenu() {
  const { t } = useTranslation()
  const { role, signOut } = useRole()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <IconButton
        label={t('profile.menu')}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className="rounded-full bg-surface-2"
      >
        <User size={20} />
      </IconButton>
      {open && (
        <div
          role="menu"
          className="absolute end-0 top-full z-30 mt-1 w-56 rounded-card border border-line bg-surface p-2 shadow-dropdown"
        >
          <p className="px-2 py-1 text-caption text-fg-secondary">{role && t(`roles.${role}`)}</p>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              setConfirm(true)
            }}
            className="flex h-10 w-full items-center gap-2 rounded-control px-2 text-body text-fg hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-focus"
          >
            <LogOut size={16} aria-hidden className="rtl:rotate-180" />
            {t('actions.signOut')}
          </button>
        </div>
      )}
      <ConfirmationDialog
        open={confirm}
        title={t('profile.logoutTitle')}
        body={t('profile.logoutBody')}
        confirmLabel={t('actions.signOut')}
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false)
          signOut()
          navigate('/login')
        }}
      />
    </div>
  )
}
