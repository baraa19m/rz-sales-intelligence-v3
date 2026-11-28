import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PermissionGuard } from '../access/PermissionGuard'
import { Button } from './Button'
import { Tooltip } from './Tooltip'

/** Export interface: hidden for roles without export permission, disabled until data exists. */
export function ExportButton() {
  const { t } = useTranslation()
  return (
    <PermissionGuard action="export">
      <Tooltip text={t('disabled.needsData')}>
        <Button variant="secondary" icon={<Download size={16} />} disabled>
          {t('actions.export')}
        </Button>
      </Tooltip>
    </PermissionGuard>
  )
}
