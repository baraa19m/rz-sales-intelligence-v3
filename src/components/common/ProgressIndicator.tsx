import { useTranslation } from 'react-i18next'

/** No fake progress: without a real value the track stays empty and the value is a dash. */
export function ProgressIndicator({ label, value }: { label: string; value?: number }) {
  const { t } = useTranslation()
  return (
    <div>
      <div className="mb-1 flex justify-between text-body text-fg-secondary">
        <span>{label}</span>
        <span className="tabular-nums">{value === undefined ? '—' : value}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={value === undefined ? t('empty.awaiting') : undefined}
        className="h-2 overflow-hidden rounded-badge bg-surface-2"
      >
        <div className="h-full bg-chart-1" style={{ width: value === undefined ? 0 : `${value}%` }} />
      </div>
    </div>
  )
}
