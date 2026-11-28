import { useTranslation } from 'react-i18next'
import { Button } from '../common/Button'
import { Modal } from './Modal'

type Props = {
  open: boolean
  title: string
  body: string
  destructive?: boolean
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmationDialog({
  open,
  title,
  body,
  destructive = false,
  confirmLabel,
  onConfirm,
  onClose,
}: Props) {
  const { t } = useTranslation()
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('actions.cancel')}
          </Button>
          <Button variant={destructive ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-body text-fg-secondary">{body}</p>
    </Modal>
  )
}
