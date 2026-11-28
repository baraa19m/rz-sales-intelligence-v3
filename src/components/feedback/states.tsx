import { AlertTriangle, Inbox } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../common/Button'

export function EmptyState({ title, reason, hint }: { title?: string; reason?: string; hint?: string }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-4 py-8 text-center">
      <Inbox size={24} aria-hidden className="mb-2 text-fg-muted" />
      <p className="text-card-title text-fg">{title ?? t('empty.noData')}</p>
      {reason && <p className="text-body text-fg-secondary">{reason}</p>}
      <p className="text-caption text-fg-muted">{hint ?? t('empty.awaiting')}</p>
    </div>
  )
}

export function SkeletonLoader({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`} role="status" aria-busy="true">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="h-4 animate-pulse rounded-badge bg-surface-2" style={{ width: `${100 - i * 12}%` }} />
      ))}
    </div>
  )
}

export function LoadingState() {
  return (
    <div className="p-4">
      <SkeletonLoader lines={4} />
    </div>
  )
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const { t } = useTranslation()
  return (
    <div role="alert" className="flex flex-col items-center justify-center gap-3 px-4 py-8 text-center">
      <AlertTriangle size={24} aria-hidden className="text-danger-fg" />
      <p className="text-body text-fg">{t('error.generic')}</p>
      {onRetry && (
        <Button variant="secondary" size="small" onClick={onRetry}>
          {t('actions.retry')}
        </Button>
      )}
    </div>
  )
}
