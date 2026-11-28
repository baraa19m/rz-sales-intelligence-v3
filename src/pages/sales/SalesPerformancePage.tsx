import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChartCard } from '../../components/charts/ChartCard'
import { ExportButton } from '../../components/common/ExportButton'
import { KpiGrid } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { SegmentedControl } from '../../components/common/SegmentedControl'
import { TabPanel, Tabs, useUrlTab } from '../../components/common/Tabs'
import { FilterBar } from '../../components/filters/FilterBar'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { PAGE_FILTERS } from '../../config/filters'

const BREAKDOWNS = ['region', 'sector', 'channel', 'product', 'brand'] as const
const KPIS = [
  { key: 'totalSales', unit: 'currency' },
  { key: 'totalInvoices', unit: 'count' },
  { key: 'averageBasket', unit: 'currency' },
  { key: 'returnRate', unit: 'percent' },
] as const

export function SalesPerformancePage() {
  const { t } = useTranslation('sales')
  const { t: tc } = useTranslation()
  const [granularity, setGranularity] = useState('monthly')
  const [breakdown, setBreakdown] = useUrlTab(BREAKDOWNS, 'breakdown')

  const repColumns = makeColumns(t, 'reps.columns', ['rep', 'region', 'customers', 'sales', 'target', 'growth'], {
    numeric: ['customers', 'sales', 'target', 'growth'],
  })
  const salesColumns = makeColumns(t, 'table.columns', ['item', 'sales', 'invoices', 'share', 'growth'], {
    numeric: ['sales', 'invoices', 'share', 'growth'],
  })

  return (
    <>
      <PageHeader title={tc('nav:sales')} description={t('description')} actions={<ExportButton />} />
      <FilterBar filters={PAGE_FILTERS.sales} />
      <KpiGrid items={KPIS.map((k) => ({ label: t(`kpis.${k.key}`), unit: t(`units.${k.unit}`) }))} />

      <div className="grid grid-cols-12 gap-4">
        <ChartCard
          className="col-span-12"
          title={t('trend.title')}
          xLabel={t('trend.x')}
          yLabel={t('trend.y')}
          action={
            <SegmentedControl
              label={t('trend.toggle')}
              value={granularity}
              onChange={setGranularity}
              options={[
                { id: 'monthly', label: t('trend.monthly') },
                { id: 'daily', label: t('trend.daily') },
              ]}
            />
          }
        />

        <div className="col-span-12">
          <Tabs
            param="breakdown"
            label={t('breakdown.label')}
            value={breakdown}
            onChange={setBreakdown}
            tabs={BREAKDOWNS.map((id) => ({ id, label: t(`breakdown.${id}`) }))}
          />
          <TabPanel param="breakdown" id={breakdown}>
            <ChartCard
              title={`${t('breakdown.title')}: ${t(`breakdown.${breakdown}`)}`}
              xLabel={t(`breakdown.${breakdown}`)}
              yLabel={t('breakdown.y')}
            />
          </TabPanel>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <DataTable title={t('reps.title')} columns={repColumns} />
        </div>
        <ChartCard
          className="col-span-12 lg:col-span-6"
          title={t('comparison.title')}
          xLabel={t('comparison.x')}
          yLabel={t('comparison.y')}
        />

        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('topBottom.title')}
          xLabel={t('topBottom.x')}
          yLabel={t('topBottom.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('decomposition.title')}
          xLabel={t('decomposition.x')}
          yLabel={t('decomposition.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('geo.title')}
          xLabel={t('geo.x')}
          yLabel={t('geo.y')}
        />

        <div className="col-span-12">
          <DataTable title={t('table.title')} columns={salesColumns} />
        </div>
      </div>
    </>
  )
}
