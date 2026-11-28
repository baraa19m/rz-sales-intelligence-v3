import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../common/Button'
import { Tooltip } from '../common/Tooltip'
import { Modal } from './Modal'

/** Modal with Cancel and a Save that stays disabled until data integration exists. */
export function FormModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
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
          <Tooltip text={t('disabled.needsData')}>
            <Button disabled>{t('actions.save')}</Button>
          </Tooltip>
        </>
      }
    >
      <div className="flex flex-col gap-4">{children}</div>
    </Modal>
  )
}
