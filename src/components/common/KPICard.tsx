import { useTranslation } from 'react-i18next'
import { SkeletonLoader } from '../feedback/states'

type Props = { label: string; value?: string; unit?: string; status?: 'ready' | 'loading' | 'error' }

/** KPI tile. With no data the value is a dash and the hint says "Awaiting data integration". */
export function KPICard({ label, value, unit, status = 'ready' }: Props) {
  const { t } = useTranslation()
  const hasValue = value !== undefined
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="text-label text-fg-secondary">{label}</p>
      {status === 'loading' ? (
        <SkeletonLoader lines={1} className="mt-3" />
      ) : (
        <>
          <p className="mt-1 text-kpi tabular-nums text-fg" aria-label={hasValue ? undefined : t('empty.awaiting')}>
            {hasValue ? value : '—'}
          </p>
          <p className="text-caption text-fg-muted">
            {unit && (
              <span>
                {unit}
                {!hasValue && ' · '}
              </span>
            )}
            {!hasValue && t('empty.awaiting')}
          </p>
        </>
      )}
    </div>
  )
}

const GRID = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const

/** Responsive KPI row: 1 column on mobile, 2 on tablet, 3 or 4 on laptop and up. */
export function KpiGrid({
  items,
  cols = 4,
  status = 'ready',
}: {
  items: { label: string; unit?: string; value?: string }[]
  cols?: 3 | 4
  status?: 'ready' | 'loading' | 'error'
}) {
  return (
    <div className={`mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 ${GRID[cols]}`}>
      {items.map((i) => (
        <KPICard key={i.label} label={i.label} unit={i.unit} value={i.value} status={status} />
      ))}
    </div>
  )
}
