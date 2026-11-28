import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { IconButton } from '../common/IconButton'

type Props = {
  open: boolean
  onClose: () => void
  title: string
  side: 'center' | 'end'
  children: ReactNode
  footer?: ReactNode
}

/** Shared shell for Modal and Drawer: scrim, focus trap, Esc closes, close button at the end of the title bar. */
export function Overlay({ open, onClose, title, side, children, footer }: Props) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, open, onClose)
  if (!open) return null

  const panel =
    side === 'center' ? 'max-w-modal rounded-modal shadow-modal' : 'ms-auto h-full max-w-drawer shadow-modal'

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex bg-scrim ${side === 'center' ? 'items-center justify-center p-4' : ''}`}
      onMouseDown={onClose}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
        className={`flex w-full flex-col bg-surface text-fg ${panel}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <h2 className="text-section">{title}</h2>
          <IconButton label={t('actions.close')} onClick={onClose}>
            <X size={20} />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-line px-4 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
