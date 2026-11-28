import { useTranslation } from 'react-i18next'
import { PermissionGuard } from '../access/PermissionGuard'
import { Button } from './Button'
import { Tooltip } from './Tooltip'

export const FEEDBACK_OPTIONS = [
  'contacted',
  'orderPlaced',
  'notInterested',
  'businessClosed',
  'boughtCompetitor',
  'notSuitable',
] as const

/** UI only. Visible to roles that may send feedback; disabled until there is data to attach it to. */
export function FeedbackControls() {
  const { t } = useTranslation()
  return (
    <PermissionGuard action="sendFeedback">
      <Tooltip text={t('disabled.needsData')}>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('feedback.title')}>
          {FEEDBACK_OPTIONS.map((o) => (
            <Button key={o} variant="secondary" size="small" disabled>
              {t(`feedback.${o}`)}
            </Button>
          ))}
        </div>
      </Tooltip>
    </PermissionGuard>
  )
}
