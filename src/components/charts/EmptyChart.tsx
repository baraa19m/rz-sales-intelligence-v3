import { BarChart3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

/** Real axis labels, dashed border, centered icon and the standard message. No invented values. */
export function EmptyChart({ title, xLabel, yLabel }: { title: string; xLabel?: string; yLabel?: string }) {
  const { t } = useTranslation()
  return (
    <div
      role="img"
      aria-label={t('chart.description', { title })}
      className="relative flex h-full min-h-48 flex-col items-center justify-center rounded-card border border-dashed border-line-strong p-4 text-center"
    >
      {yLabel && <span className="absolute start-3 top-2 text-caption text-fg-muted">{yLabel}</span>}
      <BarChart3 size={24} aria-hidden className="mb-2 text-fg-muted" />
      <p className="text-body text-fg-secondary">{t('empty.awaiting')}</p>
      {xLabel && <span className="absolute bottom-2 end-3 text-caption text-fg-muted">{xLabel}</span>}
    </div>
  )
}
