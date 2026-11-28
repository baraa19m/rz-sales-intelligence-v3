import { useTranslation } from 'react-i18next'
import { ChartCard } from '../../components/charts/ChartCard'
import { ExportButton } from '../../components/common/ExportButton'
import { Card } from '../../components/common/Card'
import { KPICard } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { StatusBadge } from '../../components/common/StatusBadge'
import { EmptyState } from '../../components/feedback/states'
import { FilterBar } from '../../components/filters/FilterBar'
import { DataTable, type ColumnSpec } from '../../components/tables/DataTable'
import { PAGE_FILTERS } from '../../config/filters'
import { useFilters } from '../../hooks/useFilters'
import { useFormat } from '../../hooks/useFormat'
import { useServiceQuery } from '../../hooks/useServiceQuery'
import { analyticsService } from '../../services/analyticsService'
import type { KpiKey } from '../../types'

type KpiUnit = 'currency' | 'count' | 'percent'
const KPIS: { key: KpiKey; unit: KpiUnit }[] = [
  { key: 'totalSales', unit: 'currency' },
  { key: 'activeCustomers', unit: 'count' },
  { key: 'atRiskCustomers', unit: 'count' },
  { key: 'growthOpportunities', unit: 'count' },
  { key: 'totalInvoices', unit: 'count' },
  { key: 'averageBasket', unit: 'currency' },
  { key: 'returnRate', unit: 'percent' },
]
const HEALTH = [
  { key: 'active', tone: 'success' },
  { key: 'declining', tone: 'warning' },
  { key: 'atRisk', tone: 'danger' },
  { key: 'lost', tone: 'danger' },
] as const

type ChangeRow = { item: string; current: number; previous: number; change: number }

export function ExecutiveOverviewPage() {
  const { t } = useTranslation('executive')
  const { t: tc } = useTranslation()
  const f = useFormat()
  const { filters } = useFilters()
  const query = useServiceQuery(() => analyticsService.getExecutiveOverview(filters), JSON.stringify(filters))
  const status = query.status === 'loading' ? 'loading' : query.status === 'error' ? 'error' : 'ready'
  const retry = query.status === 'error' ? query.retry : undefined

  const format = (unit: KpiUnit, value: number) =>
    unit === 'currency' ? f.currency(value) : unit === 'percent' ? f.percent(value) : f.number(value)
  const kpiValue = (key: KpiKey, unit: KpiUnit) =>
    query.status === 'ready' && query.data.kpis[key] !== undefined
      ? format(unit, query.data.kpis[key] as number)
      : undefined

  const columns: ColumnSpec<ChangeRow>[] = [
    { id: 'item', header: t('changes.columns.item') },
    { id: 'current', header: t('changes.columns.current'), numeric: true },
    { id: 'previous', header: t('changes.columns.previous'), numeric: true },
    { id: 'change', header: t('changes.columns.change'), numeric: true },
  ]

  return (
    <>
      <PageHeader title={tc('nav:executive')} description={t('description')} actions={<ExportButton />} />
      <FilterBar filters={PAGE_FILTERS.executive} />

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPIS.map(({ key, unit }) => (
          <KPICard
            key={key}
            label={t(`kpis.${key}`)}
            unit={t(`units.${unit}`)}
            value={kpiValue(key, unit)}
            status={status}
          />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <ChartCard
          className="col-span-12 lg:col-span-8"
          title={t('trend.title')}
          xLabel={t('trend.x')}
          yLabel={t('trend.y')}
          status={status}
          onRetry={retry}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('yoy.title')}
          xLabel={t('yoy.x')}
          yLabel={t('yoy.y')}
          status={status}
          onRetry={retry}
        />

        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('sector.title')}
          xLabel={t('sector.x')}
          yLabel={t('sector.y')}
          status={status}
          onRetry={retry}
        />
        <Card title={t('health.title')} large className="col-span-12 lg:col-span-4">
          <ul className="flex h-64 flex-col justify-center gap-3">
            {HEALTH.map(({ key, tone }) => (
              <li key={key} className="flex items-center justify-between">
                <StatusBadge tone={tone} outlined={key === 'lost'}>
                  {t(`health.${key}`)}
                </StatusBadge>
                <span className="text-section tabular-nums text-fg-secondary">—</span>
              </li>
            ))}
            <li className="text-caption text-fg-muted">{tc('empty.awaiting')}</li>
          </ul>
        </Card>
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('concentration.title')}
          xLabel={t('concentration.x')}
          yLabel={t('concentration.y')}
          status={status}
          onRetry={retry}
        />

        <div className="col-span-12 lg:col-span-7">
          <DataTable<ChangeRow>
            title={t('changes.title')}
            columns={columns}
            data={[]}
            status={status}
            onRetry={retry}
          />
        </div>
        <Card title={t('priority.title')} className="col-span-12 lg:col-span-5">
          <EmptyState />
        </Card>

        <Card title={t('alerts.title')} className="col-span-12">
          <EmptyState />
        </Card>
      </div>
    </>
  )
}
